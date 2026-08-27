import React, { useState } from 'react';
import { Assignment, AssignmentSubmission } from '../types';
import { Send, Sparkles, Link as LinkIcon, Check, FileText, MessageSquare, Loader2, PenTool } from 'lucide-react';
import { motion } from 'motion/react';

interface Step4SubmissionFormProps {
  assignment: Assignment;
  onSubmit: (submission: AssignmentSubmission) => Promise<void>;
  isLoading: boolean;
}

export const Step4SubmissionForm: React.FC<Step4SubmissionFormProps> = ({
  assignment,
  onSubmit,
  isLoading,
}) => {
  const [content, setContent] = useState('');
  const [reflection, setReflection] = useState('');
  const [referenceLink, setReferenceLink] = useState('');
  const [checkedRequirements, setCheckedRequirements] = useState<string[]>([]);

  const handleToggleRequirement = (req: string) => {
    if (checkedRequirements.includes(req)) {
      setCheckedRequirements(checkedRequirements.filter((r) => r !== req));
    } else {
      setCheckedRequirements([...checkedRequirements, req]);
    }
  };

  const handleAutoFillDemo = () => {
    setContent(
      `【执行成果总结】：\n已按照本次作业要求完成了阶段攻坚。主要产出包括：\n1. 核心架构与主流程梳理完毕，完成了核心功能原型；\n2. 沉淀了一份结构化笔记与实操记录，整理了关键要点与边界案例；\n3. 进行了基础测试与自我验收，对照最低指标均已达成。`
    );
    setReflection(
      `【思考心得与反思】：\n在执行过程中发现前期容易在细节上过度纠结，后来按照导师提出的破局提示，优先跑通主干流程，效率大幅提升。下一步需要进一步在复杂场景下做深度验证。`
    );
    setReferenceLink('https://github.com/example/my-learning-deliverable');
    setCheckedRequirements(assignment.minRequirements);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isLoading) return;

    onSubmit({
      submittedAt: new Date().toISOString(),
      content: content.trim(),
      reflection: reflection.trim(),
      referenceLink: referenceLink.trim(),
      checkedRequirements,
    });
  };

  return (
    <motion.div
      key={`submission-drawer-${assignment.id}`}
      initial={{ opacity: 0, y: 28, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-sm border border-[#E5E5E1] p-6 sm:p-8 shadow-xs mb-6 relative overflow-hidden"
    >
      {/* Top Drawer Handle / Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#2D2D2D]" />

      {/* Form Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#E5E5E1] mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono px-2 py-0.5 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] border border-[#E5E5E1] flex items-center gap-1">
              <PenTool className="w-3 h-3 text-[#A67C52]" />
              <span>Step 04 · Submission Drawer</span>
            </span>
          </div>
          <h3 className="font-serif-heading italic text-2xl font-semibold text-[#1A1A1A]">
            提交作业成果与学术复盘
          </h3>
        </div>

        {/* Demo Auto-fill Button */}
        <button
          type="button"
          onClick={handleAutoFillDemo}
          disabled={isLoading}
          className="self-start sm:self-auto px-3.5 py-1.5 rounded-xs border border-[#E5E5E1] bg-[#FAF9F6] hover:bg-[#F1F0EC] text-[#2D2D2D] text-[11px] uppercase tracking-wider font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
          title="填入演示成果以供快速测试"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
          <span>填入示例成果快速测试</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Content Deliverables */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label
              htmlFor="submission-content"
              className="text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#A67C52]" />
              <span>Deliverable Content · 执行成果 / 核心输出 *</span>
            </label>
            <span className="text-[10px] font-mono text-[#8C8C8C]">{content.length} chars</span>
          </div>
          <textarea
            id="submission-content"
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type your execution results, code snippets, notes, or deliverable outputs here..."
            className="w-full p-4 bg-[#FAF9F6] border border-[#E5E5E1] text-sm text-[#2D2D2D] font-mono rounded-xs focus:outline-none focus:border-[#2D2D2D] transition-all placeholder:italic resize-y"
            disabled={isLoading}
            required
          />
        </div>

        {/* 2. Reflection & Takeaways */}
        <div>
          <label
            htmlFor="submission-reflection"
            className="block text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider mb-2 flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Reflections & Takeaways · 思考心得与踩坑反思（选填）</span>
          </label>
          <textarea
            id="submission-reflection"
            rows={3}
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="执行过程中遇到了什么挑战？有哪些新的启发或尚未解决的疑点？"
            className="w-full p-3.5 bg-[#FAF9F6] border border-[#E5E5E1] text-sm text-[#2D2D2D] rounded-xs focus:outline-none focus:border-[#2D2D2D] transition-all placeholder:italic resize-y"
            disabled={isLoading}
          />
        </div>

        {/* 3. Reference Link */}
        <div>
          <label
            htmlFor="submission-link"
            className="block text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider mb-2 flex items-center gap-1.5"
          >
            <LinkIcon className="w-3.5 h-3.5 text-[#A67C52]" />
            <span>Artifact URL · 成果外链 / 证明文档（选填）</span>
          </label>
          <input
            id="submission-link"
            type="url"
            value={referenceLink}
            onChange={(e) => setReferenceLink(e.target.value)}
            placeholder="https://github.com/..., https://notion.so/..., 演示地址等"
            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E5E5E1] text-sm text-[#2D2D2D] font-mono rounded-xs focus:outline-none focus:border-[#2D2D2D] transition-all placeholder:italic"
            disabled={isLoading}
          />
        </div>

        {/* 4. Self-Audit Checklist */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E5E1]">
          <div className="text-[10px] uppercase font-bold text-[#8C8C8C] tracking-wider mb-2.5">
            Self-Audit Checklist · 提交前自查（对照导师最低验收指标）:
          </div>
          <div className="space-y-2">
            {assignment.minRequirements.map((req, idx) => {
              const isChecked = checkedRequirements.includes(req);
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleToggleRequirement(req)}
                  className={`w-full flex items-start gap-2.5 p-2.5 rounded-xs text-left text-xs transition-colors border ${
                    isChecked
                      ? 'bg-white text-[#1A1A1A] font-medium border-[#2D2D2D] shadow-2xs'
                      : 'border-transparent text-[#4A4A4A] hover:bg-[#F1F0EC]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-xs mt-0.5 flex items-center justify-center border transition-colors shrink-0 ${
                      isChecked
                        ? 'bg-[#2D2D2D] border-[#2D2D2D] text-white'
                        : 'border-[#D1D1CE] bg-white'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3" />}
                  </div>
                  <span className="leading-relaxed">{req}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-4 border-t border-[#F1F0EC]">
          <button
            id="btn-submit-assignment"
            type="submit"
            disabled={!content.trim() || isLoading}
            className="w-full py-4 bg-[#2D2D2D] text-white text-xs uppercase tracking-[0.3em] font-medium rounded-xs hover:bg-[#404040] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>AI 导师正在客观批改中...</span>
              </>
            ) : (
              <>
                <span>Submit to AI Mentor · 提交批改</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
};
