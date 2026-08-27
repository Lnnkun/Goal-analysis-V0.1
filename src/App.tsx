import React, { useState, useEffect } from 'react';
import { Course, Assignment, AssignmentSubmission, GradeFeedback, FinalCourseReview } from './types';
import { planCourse, generateNextAssignment, gradeAssignment, completeCourse } from './services/api';
import { loadActiveCourse, saveActiveCourse, loadArchivedCourses, archiveCourse, deleteArchivedCourse } from './services/storage';
import { ambientSound } from './services/audio';
import { Navbar } from './components/Navbar';
import { Step1GoalInput } from './components/Step1GoalInput';
import { Step2SyllabusView } from './components/Step2SyllabusView';
import { Step3AssignmentCard } from './components/Step3AssignmentCard';
import { Step4SubmissionForm } from './components/Step4SubmissionForm';
import { Step5GradingView } from './components/Step5GradingView';
import { Step7CourseCompletion } from './components/Step7CourseCompletion';
import { CourseArchiveModal } from './components/CourseArchiveModal';
import { CourseProgressTracker } from './components/CourseProgressTracker';
import { AlertCircle, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [archivedCourses, setArchivedCourses] = useState<Course[]>([]);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isGrading, setIsGrading] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedCourse = loadActiveCourse();
    if (savedCourse) {
      setActiveCourse(savedCourse);
    }
    setArchivedCourses(loadArchivedCourses());
  }, []);

  // Save active course changes
  useEffect(() => {
    saveActiveCourse(activeCourse);
  }, [activeCourse]);

  // Handle Zen Audio
  const handleToggleZenMode = () => {
    const active = ambientSound.toggle();
    setIsZenMode(active);
  };

  // Step 1 -> Step 2 & 3: Submit Goal, AI Teacher plans syllabus & creates first assignment
  const handleCreateCourse = async (goal: string, duration: string, background: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const plan = await planCourse(goal, duration, background);

      const stages = plan.stages.map((stg, idx) => ({
        id: `stage-${idx + 1}`,
        index: idx,
        title: stg.title,
        goal: stg.goal,
        focusArea: stg.focusArea,
        estimatedDuration: stg.estimatedDuration,
        tasksOverview: stg.tasksOverview || [],
        isCompleted: false,
      }));

      const firstAssignment: Assignment = {
        id: `assign-1-1`,
        stageId: stages[0].id,
        stageIndex: 0,
        stageTitle: stages[0].title,
        title: plan.firstAssignment.title,
        objective: plan.firstAssignment.objective,
        context: plan.firstAssignment.context,
        minRequirements: plan.firstAssignment.minRequirements || [],
        estimatedHours: plan.firstAssignment.estimatedHours || 2,
        deadlineDays: plan.firstAssignment.deadlineDays || 3,
        teacherTips: plan.firstAssignment.teacherTips || [],
        status: 'pending',
      };

      const newCourse: Course = {
        id: `course-${Date.now()}`,
        title: plan.courseTitle || '个人研讨课',
        originalGoal: goal,
        targetDuration: duration,
        backgroundLevel: background,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'in_progress',
        stages,
        currentStageIndex: 0,
        currentAssignment: firstAssignment,
        assignmentHistory: [],
      };

      setActiveCourse(newCourse);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'AI 导师备课规划时出现问题，请稍后重试。');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 4 -> Step 5 & 6: Submit Homework -> AI Teacher Grades it
  const handleSubmitAssignment = async (submission: AssignmentSubmission) => {
    if (!activeCourse || !activeCourse.currentAssignment) return;
    setIsGrading(true);
    setErrorMessage(null);

    try {
      const feedback: GradeFeedback = await gradeAssignment({
        assignment: activeCourse.currentAssignment,
        submission,
        courseGoal: activeCourse.originalGoal,
      });

      const updatedAssignment: Assignment = {
        ...activeCourse.currentAssignment,
        status: 'graded',
        submission,
        gradeFeedback: feedback,
      };

      const updatedCourse: Course = {
        ...activeCourse,
        currentAssignment: updatedAssignment,
        updatedAt: new Date().toISOString(),
      };

      setActiveCourse(updatedCourse);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || '批改作业失败，请稍后重试。');
    } finally {
      setIsGrading(false);
    }
  };

  // Resubmit / Refine active assignment
  const handleResubmitAssignment = () => {
    if (!activeCourse || !activeCourse.currentAssignment) return;
    const updatedAssignment: Assignment = {
      ...activeCourse.currentAssignment,
      status: 'pending',
      submission: undefined,
      gradeFeedback: undefined,
    };
    setActiveCourse({
      ...activeCourse,
      currentAssignment: updatedAssignment,
      updatedAt: new Date().toISOString(),
    });
  };

  // Step 7: Advance to next assignment / next stage / complete course
  const handleAdvanceStep = async () => {
    if (!activeCourse || !activeCourse.currentAssignment) return;
    setIsAdvancing(true);
    setErrorMessage(null);

    try {
      const currentAssign = activeCourse.currentAssignment;
      const history = [...activeCourse.assignmentHistory, currentAssign];
      const currentStageIndex = activeCourse.currentStageIndex;
      const totalStages = activeCourse.stages.length;

      // Check if this was the last stage or we should complete the course
      const nextStageIndex = currentStageIndex + 1;

      if (nextStageIndex >= totalStages) {
        // Course Completed! Call completeCourse API
        const courseToComplete: Course = {
          ...activeCourse,
          currentStageIndex,
          assignmentHistory: history,
          stages: activeCourse.stages.map((s) => ({ ...s, isCompleted: true })),
        };

        const finalReview: FinalCourseReview = await completeCourse(courseToComplete);

        const finishedCourse: Course = {
          ...courseToComplete,
          status: 'completed',
          currentAssignment: undefined,
          finalReview,
          updatedAt: new Date().toISOString(),
        };

        setActiveCourse(finishedCourse);
        archiveCourse(finishedCourse);
        setArchivedCourses(loadArchivedCourses());
      } else {
        // Generate assignment for next stage
        const nextStage = activeCourse.stages[nextStageIndex];
        const prevSummary = `已完成阶段 ${currentStageIndex + 1} 作业 [${currentAssign.title}]，评定得分：${
          currentAssign.gradeFeedback?.score || 85
        } 分，评语：${currentAssign.gradeFeedback?.overallComment || '达标'}`;

        const nextAssignData = await generateNextAssignment({
          courseTitle: activeCourse.title,
          originalGoal: activeCourse.originalGoal,
          stageTitle: nextStage.title,
          stageGoal: nextStage.goal,
          stageIndex: nextStageIndex,
          assignmentIndex: 1,
          previousSummary: prevSummary,
        });

        const newAssignment: Assignment = {
          id: `assign-${nextStageIndex + 1}-1`,
          stageId: nextStage.id,
          stageIndex: nextStageIndex,
          stageTitle: nextStage.title,
          title: nextAssignData.title,
          objective: nextAssignData.objective,
          context: nextAssignData.context,
          minRequirements: nextAssignData.minRequirements || [],
          estimatedHours: nextAssignData.estimatedHours || 2,
          deadlineDays: nextAssignData.deadlineDays || 3,
          teacherTips: nextAssignData.teacherTips || [],
          status: 'pending',
        };

        const updatedStages = activeCourse.stages.map((s, idx) => ({
          ...s,
          isCompleted: idx < nextStageIndex,
        }));

        const updatedCourse: Course = {
          ...activeCourse,
          stages: updatedStages,
          currentStageIndex: nextStageIndex,
          currentAssignment: newAssignment,
          assignmentHistory: history,
          updatedAt: new Date().toISOString(),
        };

        setActiveCourse(updatedCourse);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || '阶段推进失败，请重试。');
    } finally {
      setIsAdvancing(false);
    }
  };

  // Reset to Step 1
  const handleStartNewCourse = () => {
    setActiveCourse(null);
  };

  const handleNewCourseWithConfirm = () => {
    if (activeCourse && activeCourse.status === 'in_progress') {
      if (window.confirm('当前正在修读一门目标研讨课。确定要新选另一门目标吗？（当前进度可在结业档案中查看或重新选课）')) {
        archiveCourse(activeCourse);
        setArchivedCourses(loadArchivedCourses());
        setActiveCourse(null);
      }
    } else {
      setActiveCourse(null);
    }
  };

  const handleDeleteCourse = (courseId: string) => {
    deleteArchivedCourse(courseId);
    setArchivedCourses(loadArchivedCourses());
    if (activeCourse?.id === courseId) {
      setActiveCourse(null);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isZenMode ? 'bg-[#F7F5F0]' : 'bg-[#FAF9F6]'
      } text-[#2D2D2D]`}
    >
      {/* Navigation Bar */}
      <Navbar
        activeCourse={activeCourse}
        archivedCount={archivedCourses.length}
        onOpenArchive={() => setIsArchiveOpen(true)}
        onNewCourse={handleNewCourseWithConfirm}
        isZenMode={isZenMode}
        onToggleZenMode={handleToggleZenMode}
      />

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-20">
        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-sm bg-[#FAF9F6] border border-rose-300 text-rose-900 text-xs font-mono flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-rose-700 mt-0.5 shrink-0" />
            <div className="flex-1">
              <div className="font-bold uppercase tracking-wider mb-0.5">Notice</div>
              <div>{errorMessage}</div>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-[10px] uppercase font-bold text-rose-800 hover:text-rose-950 ml-2"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Zen Mode Banner */}
        {isZenMode && (
          <div className="mb-6 px-4 py-3 rounded-sm bg-[#F9F6F2] border border-[#E5E5E1] text-[#2D2D2D] text-xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Coffee className="w-4 h-4 text-[#A67C52]" />
              <span className="font-serif italic">
                <strong>专注白噪音伴学已开启：</strong>正在播放轻柔的咖啡馆背景声，助你排除杂念、静心攻坚。
              </span>
            </div>
            <button
              onClick={handleToggleZenMode}
              className="text-[#A67C52] text-[10px] uppercase tracking-wider font-mono font-medium hover:underline"
            >
              Pause Sound
            </button>
          </div>
        )}

        {/* Dynamic Views according to 7 steps */}
        <AnimatePresence mode="wait">
          {!activeCourse ? (
            /* Step 1: 目标输入 (学生选课) */
            <Step1GoalInput
              key="step-1"
              onSubmitGoal={handleCreateCourse}
              isLoading={isLoading}
            />
          ) : activeCourse.status === 'completed' && activeCourse.finalReview ? (
            /* Step 7: 阶段推进与闭环 (结课荣誉与证书) */
            <Step7CourseCompletion
              key="step-7"
              course={activeCourse}
              review={activeCourse.finalReview}
              onStartNewCourse={handleStartNewCourse}
            />
          ) : (
            /* Steps 2-6: 课程主控台 (拆解大纲 -> 布置作业 -> 提交通道 -> 智能批改 -> 复盘吸收) */
            <motion.div
              key="course-workspace"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Academic Progress & Completion Meter */}
              <CourseProgressTracker course={activeCourse} />

              {/* Step 2: 目标拆解 (老师备课大纲) */}
              <Step2SyllabusView
                courseTitle={activeCourse.title}
                originalGoal={activeCourse.originalGoal}
                stages={activeCourse.stages}
                currentStageIndex={activeCourse.currentStageIndex}
              />

              {/* Step 3: 任务布置 (老师布置作业) */}
              <AnimatePresence mode="wait">
                {activeCourse.currentAssignment && (
                  <Step3AssignmentCard
                    key={`step3-${activeCourse.currentAssignment.id}`}
                    assignment={activeCourse.currentAssignment}
                  />
                )}
              </AnimatePresence>

              {/* Step 4 OR Steps 5-6: 抽屉式交互区域 (做作业提交通道 与 智能批改报告复盘) */}
              <AnimatePresence mode="wait">
                {activeCourse.currentAssignment &&
                  activeCourse.currentAssignment.status === 'pending' && (
                    /* Step 4: 任务提交 (学生做作业) */
                    <Step4SubmissionForm
                      key={`step4-${activeCourse.currentAssignment.id}`}
                      assignment={activeCourse.currentAssignment}
                      onSubmit={handleSubmitAssignment}
                      isLoading={isGrading}
                    />
                  )}

                {activeCourse.currentAssignment &&
                  activeCourse.currentAssignment.status === 'graded' &&
                  activeCourse.currentAssignment.gradeFeedback && (
                    /* Steps 5 & 6: 智能批改与复盘吸收 */
                    <Step5GradingView
                      key={`step5-${activeCourse.currentAssignment.id}`}
                      assignment={activeCourse.currentAssignment}
                      feedback={activeCourse.currentAssignment.gradeFeedback}
                      isLastAssignment={
                        activeCourse.currentStageIndex >= activeCourse.stages.length - 1
                      }
                      onAdvance={handleAdvanceStep}
                      onResubmit={handleResubmitAssignment}
                      isAdvancing={isAdvancing}
                    />
                  )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Artistic Flair Footer */}
        <footer className="mt-14 pt-6 border-t border-[#E5E5E1] flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#8C8C8C] uppercase tracking-[0.2em] font-mono gap-2">
          <span>GoalStudio Minimalist Academic Framework v1.0.4</span>
          <span>Student Status: Immersed in Focus</span>
        </footer>
      </main>

      {/* Archive History Modal */}
      <CourseArchiveModal
        isOpen={isArchiveOpen}
        onClose={() => setIsArchiveOpen(false)}
        archivedCourses={archivedCourses}
        onSelectCourse={(course) => setActiveCourse(course)}
        onDeleteCourse={handleDeleteCourse}
      />
    </div>
  );
}
