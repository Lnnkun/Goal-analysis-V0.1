import React, { useState } from 'react';
import { GradeFeedback, Assignment } from '../types';
import { Award, AlertTriangle, ArrowRight, ThumbsUp, RefreshCw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface Step5GradingViewProps {
  assignment: Assignment;
  feedback: GradeFeedback;
  isLastAssignment: boolean;
  onAdvance: () => void;
  onResubmit: () => void;
  isAdvancing: boolean;
}

export const Step5GradingView: React.FC<Step5GradingViewProps> = ({
  assignment,
  feedback,
  isLastAssignment,
  onAdvance,
  onResubmit,
  isAdvancing,
}) => {
  const [hasReflected, setHasReflected] = useState(false);

  return (
    <motion.div
      key={`grading-drawer-${assignment.id}`}
      initial={{ opacity: 0, y: 28, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-sm border border-[#E5E5E1] p-6 sm:p-8 shadow-xs mb-6 space-y-6 relative overflow-hidden"
    >
      {/* Top Drawer Accent Seal */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#A67C52]" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E1]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono px-2 py-0.5 rounded-xs bg-[#2D2D2D] text-white">
              Step 05 · AI Grading
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono px-2 py-0.5 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] border border-[#E5E5E1]">
              Step 06 · Reflection Loop
            </span>
          </div>
          <h2 className="font-serif-heading italic text-2xl font-semibold text-[#1A1A1A]">
            学术批改报告 · 导师反馈卡
          </h2>
          <p className="text-xs text-[#8C8C8C] mt-1 font-mono">
            Assignment Evaluation: {assignment.title}
          </p>
        </div>

        {/* Score Display */}
        <div className="flex items-center gap-4 bg-[#F9F6F2] border border-[#E5E5E1] px-5 py-3 rounded-sm self-start sm:self-auto">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A67C52] block">
              Assessment Score
            </span>
            <div className="text-2xl font-mono font-medium text-[#1A1A1A]">
              {feedback.score} <span className="text-xs font-sans text-[#8C8C8C]">/ 100</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xs border border-[#2D2D2D] bg-[#2D2D2D] text-white flex items-center justify-center font-serif text-lg font-bold">
            {feedback.letterGrade}
          </div>
        </div>
      </div>

      {/* Teacher Overall Commentary */}
      <div className="p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1]">
        <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#8C8C8C] tracking-[0.2em] mb-2.5">
          <Award className="w-3.5 h-3.5 text-[#A67C52]" />
          <span>Mentor Comprehensive Evaluation · 导师总体评阅</span>
        </div>
        <p className="text-[#2D2D2D] text-sm leading-relaxed whitespace-pre-line font-serif italic text-base">
          “{feedback.overallComment}”
        </p>
      </div>

      {/* Strengths and Weaknesses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1]">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#2D2D2D] tracking-wider mb-3">
            <ThumbsUp className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Notable Strengths · 突出亮点</span>
          </div>
          <ul className="space-y-2 text-xs text-[#4A4A4A] leading-relaxed">
            {feedback.strengths.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#A67C52] font-bold">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses / Growth Areas */}
        <div className="p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1]">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#2D2D2D] tracking-wider mb-3">
            <AlertTriangle className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Growth Areas · 待提升要点</span>
          </div>
          <ul className="space-y-2 text-xs text-[#4A4A4A] leading-relaxed">
            {feedback.weaknesses.map((weak, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#A67C52] font-bold">•</span>
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Takeaway Banner */}
      <div className="p-6 rounded-sm bg-[#2D2D2D] text-white shadow-xs">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-mono text-[#D1D1CE] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
          <span>Core Takeaway & Principle · 核心复盘金句</span>
        </div>
        <blockquote className="font-serif text-lg sm:text-xl italic font-normal text-white leading-relaxed">
          “{feedback.keyTakeaway}”
        </blockquote>
        {feedback.nextStepAdvice && (
          <div className="mt-4 pt-3 border-t border-[#404040] text-xs text-[#D1D1CE] flex items-start gap-2 font-sans">
            <span className="font-semibold text-white shrink-0">下一步行动指引：</span>
            <span>{feedback.nextStepAdvice}</span>
          </div>
        )}
      </div>

      {/* Student Reflection Acknowledgement */}
      <div className="p-4 rounded-sm border border-[#E5E5E1] bg-[#FAF9F6] flex items-center justify-between gap-4">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            id="checkbox-reflect-ack"
            type="checkbox"
            checked={hasReflected}
            onChange={(e) => setHasReflected(e.target.checked)}
            className="w-4 h-4 rounded-xs text-[#2D2D2D] focus:ring-[#2D2D2D] border-[#D1D1CE] cursor-pointer"
          />
          <span className="text-xs text-[#2D2D2D] font-medium">
            我已仔细研读 AI 导师的批改反馈，完成自我复盘并吸收要点。
          </span>
        </label>
      </div>

      {/* Advance / Resubmit Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5E5E1]">
        <button
          id="btn-resubmit"
          type="button"
          onClick={onResubmit}
          disabled={isAdvancing}
          className="w-full sm:w-auto px-5 py-3 rounded-xs border border-[#E5E5E1] bg-[#FAF9F6] text-[#2D2D2D] hover:bg-[#F1F0EC] text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#8C8C8C]" />
          <span>微调并重写本作业</span>
        </button>

        <button
          id="btn-advance-step"
          type="button"
          onClick={onAdvance}
          disabled={isAdvancing}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xs bg-[#2D2D2D] text-white hover:bg-[#404040] text-xs uppercase tracking-[0.25em] font-medium flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <span>
            {isLastAssignment ? '结业考核通过 · 查看结课档案与证书' : 'Step 07 · 闭环推进，解锁下一任务'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
