import React, { useEffect } from 'react';
import { Course, FinalCourseReview } from '../types';
import { Award, GraduationCap, CheckCircle2, ArrowRight, BookOpen, Compass, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';

interface Step7CourseCompletionProps {
  course: Course;
  review: FinalCourseReview;
  onStartNewCourse: () => void;
}

export const Step7CourseCompletion: React.FC<Step7CourseCompletionProps> = ({
  course,
  review,
  onStartNewCourse,
}) => {
  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#2D2D2D', '#A67C52', '#D1D1CE', '#8C8C8C'],
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto py-6 px-4 space-y-8"
    >
      {/* Top Congratulation Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] border border-[#E5E5E1] text-[10px] uppercase tracking-[0.2em] font-medium font-mono">
          <Trophy className="w-3.5 h-3.5 text-[#A67C52]" />
          <span>Step 07 · Curriculum Completion & Loop Fulfilled</span>
        </div>
        <h1 className="font-serif-heading italic text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1A1A1A] tracking-tight">
          祝贺你！圆满达成全阶段研讨闭环
        </h1>
        <p className="text-[#8C8C8C] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          你已按导师最低验收标准完成了《{course.title}》的全部实战作业，并通过了学术指导委员会的考核。
        </p>
      </div>

      {/* Formal Academic Graduation Certificate */}
      <div className="bg-[#2D2D2D] text-[#FAF9F6] rounded-sm p-8 sm:p-12 border-2 border-[#E5E5E1] shadow-md relative overflow-hidden">
        {/* Decorative Watermark */}
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <GraduationCap className="w-72 h-72 text-white" />
        </div>

        {/* Certificate Header */}
        <div className="text-center border-b border-[#404040] pb-8 mb-8">
          <div className="w-12 h-12 rounded-xs border border-[#A67C52]/40 bg-[#A67C52]/10 mx-auto flex items-center justify-center mb-3">
            <Award className="w-6 h-6 text-[#A67C52]" />
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#A67C52] font-mono mb-1.5 font-bold">
            Certificate of Academic Achievement · 学术修业证书
          </div>
          <h2 className="font-serif-heading italic text-2xl sm:text-3xl font-semibold text-white tracking-wide">
            极简目标学堂 · 荣誉结业证书
          </h2>
          <p className="text-[#D1D1CE] text-xs mt-2 font-serif italic">
            兹证明学生在自主修习过程中，恪守严谨学风，圆满完成各项研讨任务。
          </p>
        </div>

        {/* Certificate Content Body */}
        <div className="space-y-6 text-center max-w-2xl mx-auto">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#8C8C8C] block mb-1">
              Course Title
            </span>
            <div className="font-serif italic text-2xl sm:text-3xl font-semibold text-white">
              《{course.title}》
            </div>
            <div className="text-xs text-[#D1D1CE] mt-1.5 max-w-md mx-auto font-serif italic">
              “{course.originalGoal}”
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#404040] my-6 font-mono">
            <div className="p-3 bg-white/5 rounded-xs">
              <div className="text-[10px] uppercase text-[#8C8C8C]">Completed Phases</div>
              <div className="text-base sm:text-lg font-bold text-white mt-1">
                {course.stages.length} / {course.stages.length}
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-xs">
              <div className="text-[10px] uppercase text-[#8C8C8C]">Deliverables</div>
              <div className="text-base sm:text-lg font-bold text-white mt-1">
                {review.totalAssignmentsCompleted || course.assignmentHistory.length} 份
              </div>
            </div>
            <div className="p-3 bg-white/5 rounded-xs">
              <div className="text-[10px] uppercase text-[#8C8C8C]">Cumulative GPA</div>
              <div className="text-base sm:text-lg font-bold text-[#A67C52] mt-1">
                {review.averageScore || 90} 分
              </div>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#8C8C8C] block mb-2">
              Academic Distinction
            </span>
            <div className="inline-block px-5 py-1.5 rounded-xs bg-[#A67C52]/20 text-[#FAF9F6] border border-[#A67C52]/40 text-xs uppercase tracking-widest font-mono font-semibold">
              ✦ {review.honorsTitle || '深研笃行之星'} ✦
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#D1D1CE] leading-relaxed italic bg-white/5 p-5 rounded-xs border border-white/5 text-left font-serif">
            “{review.summary}”
          </div>
        </div>

        {/* Certificate Footer */}
        <div className="mt-10 pt-6 border-t border-[#404040] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C8C8C] gap-4 font-mono">
          <div>Conferred: {new Date(review.completedAt).toLocaleDateString()}</div>
          <div className="flex items-center gap-2">
            <span>Evaluator:</span>
            <span className="font-serif italic text-white font-medium">AI Academic Review Board</span>
          </div>
        </div>
      </div>

      {/* Key Takeaways & Future Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Strengths */}
        <div className="bg-white rounded-sm border border-[#E5E5E1] p-6 shadow-xs">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#8C8C8C] tracking-[0.2em] mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Core Competencies · 核心沉淀与卓越品质</span>
          </div>
          <ul className="space-y-2.5 text-xs text-[#2D2D2D] leading-relaxed">
            {review.strengthsSummary?.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#A67C52] font-bold">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Future Roadmap */}
        <div className="bg-white rounded-sm border border-[#E5E5E1] p-6 shadow-xs">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#8C8C8C] tracking-[0.2em] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Future Roadmap · 下一步进阶发展路线</span>
          </div>
          <ul className="space-y-2.5 text-xs text-[#2D2D2D] leading-relaxed">
            {review.futureRoadmap?.map((road, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#A67C52] font-bold">•</span>
                <span>{road}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Assignment History Review List */}
      <div className="bg-white rounded-sm border border-[#E5E5E1] p-6 shadow-xs">
        <h3 className="font-serif-heading italic text-lg font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#A67C52]" />
          <span>全课程作业与导师批改档案回顾</span>
        </h3>
        <div className="space-y-2.5">
          {course.assignmentHistory.map((assign, idx) => (
            <div
              key={assign.id || idx}
              className="p-4 rounded-xs bg-[#FAF9F6] border border-[#E5E5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-xs bg-[#F1F0EC] text-[#2D2D2D] border border-[#E5E5E1]">
                    Assignment #{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[#1A1A1A]">{assign.title}</span>
                </div>
                <p className="text-xs text-[#8C8C8C] mt-1 line-clamp-1 italic font-serif">
                  {assign.gradeFeedback?.overallComment || assign.objective}
                </p>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto shrink-0 font-mono">
                <span className="text-xs font-bold text-[#1A1A1A]">
                  {assign.gradeFeedback?.score || 90} 分
                </span>
                <span className="text-xs px-2 py-0.5 rounded-xs bg-[#2D2D2D] text-white font-bold">
                  {assign.gradeFeedback?.letterGrade || 'A'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Return to Step 1 */}
      <div className="text-center py-6">
        <button
          id="btn-start-next-course"
          type="button"
          onClick={onStartNewCourse}
          className="px-8 py-4 bg-[#2D2D2D] text-white rounded-xs text-xs uppercase tracking-[0.3em] font-medium hover:bg-[#404040] transition-colors shadow-xs inline-flex items-center gap-2 cursor-pointer"
        >
          <span>归档结课 · 确立下一个学术大目标</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-[11px] text-[#8C8C8C] mt-2 italic">
          本课程已永久归入【结业档案室】，随时可重新查阅或选课。
        </p>
      </div>
    </motion.div>
  );
};
