import React, { useState } from 'react';
import { Sparkles, Compass, Clock, BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Step1GoalInputProps {
  onSubmitGoal: (goal: string, duration: string, background: string) => Promise<void>;
  isLoading: boolean;
}

const PRESET_GOALS = [
  {
    title: '全栈架构实战',
    goal: '从零系统掌握 React 19 + TypeScript 与全栈 AI 交互，完成 1 个生产级上线项目。',
    duration: '4周',
    background: '有前端基础',
  },
  {
    title: '知识博主冷启动',
    goal: '建立深度读书笔记个人专栏，30天内完成 4 篇结构化拆书长文与高赞笔记模版。',
    duration: '4周',
    background: '零基础写作',
  },
  {
    title: 'AI Prompt 专家',
    goal: '系统学习高级 Prompt 架构与 Agent 工作流设计，制作 3 套自动化办公实战方案。',
    duration: '2周',
    background: 'AI 爱好者',
  },
  {
    title: '半马体能突破',
    goal: '遵循科学心率区间，制定每周 3 次跑步与力量训练计划，顺利完成 21.0975km 挑战。',
    duration: '8周',
    background: '有基础跑步习惯',
  },
];

export const Step1GoalInput: React.FC<Step1GoalInputProps> = ({ onSubmitGoal, isLoading }) => {
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState('4周');
  const [background, setBackground] = useState('零基础');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim() || isLoading) return;
    onSubmitGoal(goal.trim(), duration, background);
  };

  const handleApplyPreset = (preset: typeof PRESET_GOALS[0]) => {
    setGoal(preset.goal);
    setDuration(preset.duration);
    setBackground(preset.background);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-3xl mx-auto py-6 sm:py-10 px-4"
    >
      {/* Intro Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] text-[10px] uppercase tracking-[0.2em] font-medium mb-3 border border-[#E5E5E1]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A67C52]" />
          <span>Step 01 · Student Enrollment & Goal Definition</span>
        </div>
        <h1 className="font-serif-heading italic text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight mb-3">
          确立你的个人学术攻坚大目标
        </h1>
        <p className="text-sm text-[#8C8C8C] max-w-lg mx-auto leading-relaxed font-sans">
          像在大学选修研讨课一样确立长期目标。AI 导师将在此备课拆解大纲，设定逐级作业与量化验收标准。
        </p>
      </div>

      {/* Main Goal Form - Artistic Box */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-sm border border-[#E5E5E1] p-6 sm:p-8 shadow-xs"
      >
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label
              htmlFor="goal-input"
              className="text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider"
            >
              Goal Definition · 长期目标陈述
            </label>
            <span className="text-[10px] font-mono text-[#8C8C8C]">{goal.length} 字</span>
          </div>
          <textarea
            id="goal-input"
            rows={4}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="例如：在接下来的 30 天内，从零学习现代 Python 数据分析，并独立完成一份真实的行业分析可视化报告..."
            className="w-full px-4 py-3 text-[#2D2D2D] placeholder:text-[#A1A19F] placeholder:italic bg-[#FAF9F6] border border-[#E5E5E1] rounded-xs focus:outline-none focus:border-[#2D2D2D] transition-all text-sm leading-relaxed resize-y font-sans"
            disabled={isLoading}
          />
          <p className="text-[11px] text-[#8C8C8C] mt-2 italic">
            涵盖编程架构、自媒体运营、技能速成、学术考据或健康习惯，皆可转化为闭环研讨课。
          </p>
        </div>

        {/* Configurations: Duration & Background */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pt-5 border-t border-[#F1F0EC]">
          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider mb-2.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A67C52]" />
              <span>Timeframe · 期望周期</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['2周', '4周', '8周', '12周'].map((d) => (
                <button
                  type="button"
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-2 text-xs font-mono rounded-xs border transition-all ${
                    duration === d
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D]'
                      : 'bg-[#FAF9F6] text-[#4A4A4A] border-[#E5E5E1] hover:bg-[#F1F0EC]'
                  }`}
                  disabled={isLoading}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider mb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#A67C52]" />
              <span>Background · 当前起点基础</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['零基础', '有经验', '进阶精进'].map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => setBackground(b)}
                  className={`py-2 text-xs font-medium rounded-xs border transition-all ${
                    background === b
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D]'
                      : 'bg-[#FAF9F6] text-[#4A4A4A] border-[#E5E5E1] hover:bg-[#F1F0EC]'
                  }`}
                  disabled={isLoading}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submit Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-[11px] text-[#8C8C8C] italic">
            提交后将触发 Step 2【老师备课】：AI 导师将进行课程大纲拆解并布置首期作业
          </p>
          <button
            id="btn-submit-goal"
            type="submit"
            disabled={!goal.trim() || isLoading}
            className="w-full sm:w-auto px-7 py-3.5 bg-[#2D2D2D] text-white text-xs uppercase tracking-[0.25em] font-medium rounded-xs hover:bg-[#404040] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>导师备课拆解中...</span>
              </>
            ) : (
              <>
                <span>确立目标 · 开启导师备课</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Preset Inspiration Pills */}
      <div className="mt-10">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
          <span className="text-[10px] uppercase font-bold text-[#8C8C8C] tracking-[0.2em]">
            Curriculum Presets · 灵感模版快速选课
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PRESET_GOALS.map((preset, idx) => (
            <button
              key={idx}
              id={`preset-goal-${idx}`}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              disabled={isLoading}
              className="text-left p-4 rounded-sm bg-white border border-[#E5E5E1] hover:border-[#2D2D2D] transition-all group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-serif italic font-semibold text-sm text-[#1A1A1A] group-hover:text-[#A67C52] transition-colors">
                  {preset.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] border border-[#E5E5E1]">
                  {preset.duration} · {preset.background}
                </span>
              </div>
              <p className="text-xs text-[#4A4A4A] line-clamp-2 leading-relaxed">
                {preset.goal}
              </p>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
