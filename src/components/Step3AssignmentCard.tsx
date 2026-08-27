import React from 'react';
import { Assignment } from '../types';
import { Target, Clock, Calendar, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface Step3AssignmentCardProps {
  assignment: Assignment;
}

export const Step3AssignmentCard: React.FC<Step3AssignmentCardProps> = ({ assignment }) => {
  return (
    <motion.div
      key={`assign-card-${assignment.id}`}
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.99 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-sm border border-[#E5E5E1] p-6 sm:p-8 shadow-xs mb-6 relative overflow-hidden"
    >
      {/* Decorative top drawer bar accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2D2D2D] via-[#A67C52] to-[#2D2D2D] opacity-40" />

      {/* Top Badge & Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#F1F0EC]">
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] uppercase tracking-[0.2em] font-mono px-2.5 py-1 rounded-xs bg-[#2D2D2D] text-white flex items-center gap-1.5">
            <BookOpen className="w-3 h-3 text-[#A67C52]" />
            <span>Assignment #{assignment.stageIndex + 1}</span>
          </span>
          <span className="text-[11px] uppercase tracking-wider text-[#8C8C8C] font-mono">
            {assignment.stageTitle}
          </span>
        </div>

        {/* Timeline & Estimate */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-[#4A4A4A]">
            <Clock className="w-3.5 h-3.5 text-[#8C8C8C]" />
            <span className="text-[11px]">Est. ~{assignment.estimatedHours || 2}h</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#A67C52] font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#A67C52]" />
            <span className="text-[11px] uppercase">Deadline: {assignment.deadlineDays || 3} Days</span>
          </span>
        </div>
      </div>

      {/* Assignment Title & Objective */}
      <h2 className="font-serif italic text-2xl sm:text-3xl text-[#1A1A1A] font-semibold mb-3">
        {assignment.title}
      </h2>

      {/* Focus / Objective Quote Box */}
      <div className="p-4 sm:p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1] mb-6">
        <div className="flex items-start gap-2.5">
          <Target className="w-4 h-4 text-[#A67C52] mt-0.5 shrink-0" />
          <div className="text-xs sm:text-sm text-[#2D2D2D] leading-relaxed">
            <span className="font-semibold text-[#1A1A1A]">训练目的与学术脉络：</span>
            {assignment.objective}
          </div>
        </div>
        {assignment.context && (
          <p className="text-xs text-[#8C8C8C] mt-2.5 pl-6 font-serif italic leading-relaxed">
            “{assignment.context}”
          </p>
        )}
      </div>

      {/* Minimum Requirements (Mandate) */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-[10px] uppercase font-bold text-[#8C8C8C] tracking-[0.18em]">
            Mentor Minimum Requirements · 最低作业要求 / 验收标准
          </label>
          <span className="text-[10px] uppercase tracking-wider text-[#A67C52] font-mono font-medium">
            Strict Evaluation
          </span>
        </div>

        <div className="space-y-2">
          {assignment.minRequirements.map((req, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1] hover:border-[#2D2D2D]/40 transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-[#2D2D2D] text-white flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-[#2D2D2D] font-medium leading-relaxed">
                {req}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Teacher Tips - Artistic Quote block */}
      {assignment.teacherTips && assignment.teacherTips.length > 0 && (
        <div className="p-5 rounded-sm bg-[#F9F6F2] border border-[#E5E5E1]">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-[#A67C52] mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mentor Guidance · 导师破局技巧与精进参考</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#4A4A4A] leading-relaxed">
            {assignment.teacherTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#A67C52] font-bold">•</span>
                <span className="font-serif italic text-[13px] text-[#2D2D2D]">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
};
