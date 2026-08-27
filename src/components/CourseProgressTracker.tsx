import React from 'react';
import { Course } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Trophy, Compass, CheckCircle2, Circle, Clock } from 'lucide-react';

interface CourseProgressTrackerProps {
  course: Course;
}

export const CourseProgressTracker: React.FC<CourseProgressTrackerProps> = ({ course }) => {
  const totalStages = course.stages.length;
  const currentStageIndex = course.currentStageIndex;
  const completedAssignmentsCount = course.assignmentHistory.length;
  const currentAssignmentIsGraded = course.currentAssignment?.status === 'graded';

  // Calculate overall percentage:
  // Base progress from completed stages + partial progress for current active assignment
  let progressPct = 0;
  if (totalStages > 0) {
    const completedStagesCount = course.stages.filter((s) => s.isCompleted).length;
    const currentStageWeight = 1 / totalStages;
    let currentStageFraction = 0;
    if (currentAssignmentIsGraded) {
      currentStageFraction = 0.9;
    } else if (course.currentAssignment?.submission) {
      currentStageFraction = 0.5;
    } else {
      currentStageFraction = 0.2;
    }
    progressPct = Math.min(
      100,
      Math.round(((completedStagesCount + currentStageFraction) / totalStages) * 100)
    );
  }

  // Calculate Average GPA/Score so far
  const scores = course.assignmentHistory
    .map((a) => a.gradeFeedback?.score)
    .filter((s): s is number => typeof s === 'number');
  if (course.currentAssignment?.gradeFeedback?.score) {
    scores.push(course.currentAssignment.gradeFeedback.score);
  }
  const averageScore =
    scores.length > 0
      ? Math.round(scores.reduce((acc, curr) => acc + curr, 0) / scores.length)
      : null;

  // Prepare data for Recharts breakdown
  const chartData = course.stages.map((stg, idx) => {
    let status = 'upcoming';
    let value = 0;
    let score = null;

    if (idx < currentStageIndex || stg.isCompleted) {
      status = 'completed';
      value = 100;
      // find assignment score
      const hist = course.assignmentHistory[idx];
      score = hist?.gradeFeedback?.score || 90;
    } else if (idx === currentStageIndex) {
      status = 'in_progress';
      value = currentAssignmentIsGraded ? 90 : 45;
      if (course.currentAssignment?.gradeFeedback?.score) {
        score = course.currentAssignment.gradeFeedback.score;
      }
    } else {
      status = 'upcoming';
      value = 10;
    }

    return {
      name: `阶段 ${idx + 1}`,
      shortTitle: stg.title.split('：')[1] || stg.title,
      progress: value,
      score,
      status,
      index: idx + 1,
    };
  });

  // Recharts custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#2D2D2D] text-white p-3 rounded-xs border border-[#404040] shadow-md text-xs font-mono">
          <div className="font-bold text-[#A67C52] mb-1">
            {data.name} · {data.shortTitle}
          </div>
          <div className="text-[11px] text-[#D1D1CE]">
            状态：
            <span className="text-white font-medium">
              {data.status === 'completed'
                ? '已圆满结案'
                : data.status === 'in_progress'
                ? '当前研讨中'
                : '待解锁研讨'}
            </span>
          </div>
          {data.score !== null && (
            <div className="text-[11px] text-[#A67C52] mt-0.5">
              导师评定分：<span className="font-bold">{data.score} 分</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div
      id="course-academic-progress-card"
      className="bg-white rounded-sm border border-[#E5E5E1] p-5 sm:p-6 shadow-2xs space-y-5"
    >
      {/* Header with Title & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E5E1] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] border border-[#E5E5E1] text-[10px] uppercase font-mono tracking-widest font-semibold">
            <Trophy className="w-3 h-3 text-[#A67C52]" />
            <span>Curriculum Progress · 学术研讨总揽</span>
          </div>
          <h3 className="font-serif-heading italic text-lg sm:text-xl font-semibold text-[#1A1A1A]">
            修业全景与进度刻度
          </h3>
        </div>

        {/* Key Indicators */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="px-3 py-1.5 bg-[#FAF9F6] rounded-xs border border-[#E5E5E1] text-center">
            <span className="text-[9px] uppercase text-[#8C8C8C] block">Completion</span>
            <span className="text-sm sm:text-base font-bold text-[#1A1A1A]">{progressPct}%</span>
          </div>
          <div className="px-3 py-1.5 bg-[#FAF9F6] rounded-xs border border-[#E5E5E1] text-center">
            <span className="text-[9px] uppercase text-[#8C8C8C] block">Current Stage</span>
            <span className="text-sm sm:text-base font-bold text-[#A67C52]">
              {currentStageIndex + 1} / {totalStages}
            </span>
          </div>
          {averageScore !== null && (
            <div className="px-3 py-1.5 bg-[#FAF9F6] rounded-xs border border-[#E5E5E1] text-center">
              <span className="text-[9px] uppercase text-[#8C8C8C] block">Avg GPA</span>
              <span className="text-sm sm:text-base font-bold text-[#1A1A1A]">
                {averageScore} 分
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Overall Progress Meter */}
      <div className="space-y-2">
        <div className="flex justify-between text-[11px] font-mono text-[#8C8C8C]">
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>总体闭环达成率</span>
          </span>
          <span className="font-bold text-[#2D2D2D]">
            {progressPct}% (已提交 {completedAssignmentsCount} 份作业)
          </span>
        </div>

        {/* Minimalist Multi-segment Bar */}
        <div className="h-3 w-full bg-[#F1F0EC] rounded-xs overflow-hidden border border-[#E5E5E1] flex">
          <div
            className="h-full bg-[#2D2D2D] transition-all duration-700 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Recharts Stage-by-Stage Mastery BarChart */}
      <div className="pt-2">
        <div className="text-[10px] uppercase font-mono tracking-wider text-[#8C8C8C] mb-2 flex items-center justify-between">
          <span>Phased Milestones · 分阶段研讨达成度</span>
          <span className="text-[10px] text-[#A67C52] font-serif italic">
            悬停查看各阶段评审指标
          </span>
        </div>

        <div className="h-28 sm:h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="horizontal"
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#8C8C8C', fontFamily: 'monospace' }}
                axisLine={{ stroke: '#E5E5E1' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: '#8C8C8C', fontFamily: 'monospace' }}
                axisLine={{ stroke: '#E5E5E1' }}
                tickLine={false}
                ticks={[0, 50, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="progress" radius={[2, 2, 0, 0]} maxBarSize={36}>
                {chartData.map((entry, index) => {
                  let fillColor = '#E5E5E1';
                  if (entry.status === 'completed') {
                    fillColor = '#2D2D2D'; // Deep charcoal for completed
                  } else if (entry.status === 'in_progress') {
                    fillColor = '#A67C52'; // Ochre gold for active
                  }
                  return <Cell key={`cell-${index}`} fill={fillColor} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stage Status Footnotes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px] font-mono">
        {course.stages.map((stg, idx) => {
          const isDone = idx < currentStageIndex || stg.isCompleted;
          const isCurrent = idx === currentStageIndex;
          return (
            <div
              key={stg.id || idx}
              className={`p-2 rounded-xs border flex items-center gap-2 transition-all ${
                isDone
                  ? 'bg-[#FAF9F6] border-[#E5E5E1] text-[#2D2D2D]'
                  : isCurrent
                  ? 'bg-white border-[#A67C52] text-[#A67C52] shadow-2xs font-semibold'
                  : 'bg-[#F9F6F2]/40 border-transparent text-[#8C8C8C]'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D2D2D] shrink-0" />
              ) : isCurrent ? (
                <Clock className="w-3.5 h-3.5 text-[#A67C52] shrink-0 animate-pulse" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-[#D1D1CE] shrink-0" />
              )}
              <span className="truncate">
                {idx + 1}. {stg.title.split('：')[1] || stg.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
