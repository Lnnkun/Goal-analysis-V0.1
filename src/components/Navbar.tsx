import React from 'react';
import { Award, PlusCircle, Coffee } from 'lucide-react';
import { Course } from '../types';

interface NavbarProps {
  activeCourse: Course | null;
  archivedCount: number;
  onOpenArchive: () => void;
  onNewCourse: () => void;
  isZenMode: boolean;
  onToggleZenMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCourse,
  archivedCount,
  onOpenArchive,
  onNewCourse,
  isZenMode,
  onToggleZenMode,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E5E1] transition-all">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand with Artistic Flair */}
        <div className="flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-sm border border-[#2D2D2D] bg-[#2D2D2D] text-[#FAF9F6] flex items-center justify-center font-serif text-sm font-semibold tracking-tighter">
            學
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-heading italic text-xl font-semibold tracking-tight text-[#1A1A1A]">
                极简目标学堂
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-xs bg-[#F1F0EC] text-[#8C8C8C] font-mono border border-[#E5E5E1]">
                Mentor Loop
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C8C8C] hidden sm:block">
              AI 导师互动闭环 · 选课 · 拆解 · 批改 · 复盘 · 结业
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Zen Cafe Mode Button */}
          <button
            id="btn-zen-mode"
            onClick={onToggleZenMode}
            title={isZenMode ? '退出专注白噪音' : '开启咖啡馆静心专注白噪音'}
            className={`px-3 py-1.5 rounded-sm text-xs font-medium flex items-center gap-1.5 transition-colors border ${
              isZenMode
                ? 'bg-[#F9F6F2] text-[#A67C52] border-[#A67C52]/40 shadow-xs'
                : 'bg-white text-[#4A4A4A] border-[#E5E5E1] hover:bg-[#F1F0EC]'
            }`}
          >
            <Coffee className="w-3.5 h-3.5" />
            <span className="text-[11px] uppercase tracking-wider hidden md:inline">
              {isZenMode ? '白噪音已开启' : '静心专注'}
            </span>
          </button>

          {/* Archived Portfolio */}
          <button
            id="btn-open-archive"
            onClick={onOpenArchive}
            className="px-3 py-1.5 rounded-sm text-xs font-medium flex items-center gap-1.5 bg-white text-[#2D2D2D] border border-[#E5E5E1] hover:bg-[#F1F0EC] transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-[#8C8C8C]" />
            <span className="text-[11px] uppercase tracking-wider">结业档案</span>
            {archivedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-xs bg-[#2D2D2D] text-white text-[9px] font-mono">
                {archivedCount}
              </span>
            )}
          </button>

          {/* New Goal / Reset */}
          {activeCourse && (
            <button
              id="btn-new-goal"
              onClick={onNewCourse}
              className="px-3.5 py-1.5 rounded-sm text-xs uppercase tracking-[0.15em] font-medium flex items-center gap-1.5 bg-[#2D2D2D] text-[#FAF9F6] hover:bg-[#404040] transition-colors shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">新选目标</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
