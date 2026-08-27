import React from 'react';
import { CourseStage } from '../types';
import { CheckCircle2, Layers } from 'lucide-react';

interface Step2SyllabusViewProps {
  courseTitle: string;
  originalGoal: string;
  stages: CourseStage[];
  currentStageIndex: number;
  onSelectStage?: (index: number) => void;
}

export const Step2SyllabusView: React.FC<Step2SyllabusViewProps> = ({
  courseTitle,
  originalGoal,
  stages,
  currentStageIndex,
}) => {
  const completedCount = stages.filter((s, idx) => idx < currentStageIndex || s.isCompleted).length;
  const progressPercent = Math.round((completedCount / stages.length) * 100);

  return (
    <div className="bg-white rounded-sm border border-[#E5E5E1] p-6 sm:p-8 shadow-xs mb-6">
      {/* Course Banner - Artistic Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E1]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8C8C] block mb-1.5 font-mono">
            Curriculum Breakdown · 阶段大纲
          </span>
          <h1 className="font-serif-heading italic text-2xl sm:text-3xl text-[#1A1A1A] font-semibold">
            {courseTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#4A4A4A] mt-2 max-w-2xl font-serif italic leading-relaxed">
            “{originalGoal}”
          </p>
        </div>

        <div className="flex items-center gap-6 self-start md:self-auto border-t md:border-t-0 pt-3 md:pt-0 border-[#F1F0EC]">
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8C8C] block">
              Curriculum Progress
            </span>
            <div className="text-xl font-mono font-medium text-[#1A1A1A]">
              {progressPercent}% <span className="text-xs font-sans text-[#8C8C8C] font-normal">({completedCount}/{stages.length})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stages Horizontal/Card Flow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {stages.map((stage, idx) => {
          const isCurrent = idx === currentStageIndex;
          const isDone = idx < currentStageIndex || stage.isCompleted;

          return (
            <div
              key={stage.id || idx}
              className={`p-5 rounded-sm border transition-all relative ${
                isCurrent
                  ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                  : isDone
                  ? 'bg-[#F9F6F2] text-[#2D2D2D] border-[#E5E5E1]'
                  : 'bg-[#FAF9F6] text-[#4A4A4A] border-[#E5E5E1] opacity-60'
              }`}
            >
              {/* Stage Top Meta */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${
                      isCurrent
                        ? 'bg-white text-[#2D2D2D] font-bold'
                        : isDone
                        ? 'bg-[#2D2D2D] text-white'
                        : 'border border-[#D1D1CE] text-[#8C8C8C]'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className={`text-[10px] uppercase font-mono tracking-wider ${
                      isCurrent ? 'text-[#D1D1CE]' : 'text-[#8C8C8C]'
                    }`}
                  >
                    Phase {idx + 1} · {stage.estimatedDuration}
                  </span>
                </div>

                {isDone ? (
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#A67C52] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed</span>
                  </span>
                ) : isCurrent ? (
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-[#A67C52] text-white rounded-xs font-mono">
                    Active
                  </span>
                ) : (
                  <span className="text-[10px] uppercase tracking-wider text-[#8C8C8C]">
                    Pending
                  </span>
                )}
              </div>

              {/* Title & Goal */}
              <h3
                className={`font-serif text-base font-semibold mb-1.5 ${
                  isCurrent ? 'text-white' : 'text-[#1A1A1A]'
                }`}
              >
                {stage.title}
              </h3>
              <p
                className={`text-xs line-clamp-2 leading-relaxed mb-4 ${
                  isCurrent ? 'text-[#D1D1CE]' : 'text-[#4A4A4A]'
                }`}
              >
                {stage.goal}
              </p>

              {/* Tasks bullet preview */}
              {stage.tasksOverview && stage.tasksOverview.length > 0 && (
                <div
                  className={`pt-3 border-t text-[11px] space-y-1.5 ${
                    isCurrent
                      ? 'border-[#404040] text-[#D1D1CE]'
                      : 'border-[#E5E5E1] text-[#4A4A4A]'
                  }`}
                >
                  <div className="font-mono text-[9px] uppercase tracking-wider opacity-80 flex items-center gap-1.5 text-[#A67C52]">
                    <Layers className="w-3 h-3" />
                    <span>Key Objectives:</span>
                  </div>
                  <ul className="space-y-1">
                    {stage.tasksOverview.slice(0, 2).map((task, tIdx) => (
                      <li key={tIdx} className="truncate flex items-start gap-1.5">
                        <span className={isCurrent ? 'text-[#A67C52]' : 'text-[#8C8C8C]'}>•</span>
                        <span className="truncate">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
