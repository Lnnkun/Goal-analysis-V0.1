import React from 'react';
import { Course } from '../types';
import { Award, X, Trash2, ChevronRight, Calendar, BookOpen } from 'lucide-react';

interface CourseArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  archivedCourses: Course[];
  onSelectCourse: (course: Course) => void;
  onDeleteCourse: (courseId: string) => void;
}

export const CourseArchiveModal: React.FC<CourseArchiveModalProps> = ({
  isOpen,
  onClose,
  archivedCourses,
  onSelectCourse,
  onDeleteCourse,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-sm border border-[#E5E5E1] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E5E5E1] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xs border border-[#2D2D2D] bg-[#2D2D2D] text-white flex items-center justify-center">
              <Award className="w-4 h-4 text-[#A67C52]" />
            </div>
            <div>
              <h3 className="font-serif-heading italic text-lg font-semibold text-[#1A1A1A]">
                结业课程档案室
              </h3>
              <p className="text-[10px] uppercase font-mono tracking-wider text-[#8C8C8C]">
                Archived Portfolios ({archivedCourses.length} Courses Completed)
              </p>
            </div>
          </div>
          <button
            id="btn-close-archive-modal"
            onClick={onClose}
            className="p-1.5 text-[#8C8C8C] hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-3.5 flex-1 bg-[#FAF9F6]">
          {archivedCourses.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <BookOpen className="w-10 h-10 text-[#D1D1CE] mx-auto" />
              <p className="text-sm text-[#8C8C8C] font-medium font-serif italic">
                暂无结业课程档案
              </p>
              <p className="text-xs text-[#8C8C8C] max-w-xs mx-auto">
                当你完成一门课程的所有阶段作业闭环后，学术修业证书与全套批改记录将自动归档于此。
              </p>
            </div>
          ) : (
            archivedCourses.map((course) => (
              <div
                key={course.id}
                className="p-5 rounded-sm border border-[#E5E5E1] bg-white hover:border-[#2D2D2D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-2xs"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-xs bg-[#2D2D2D] text-white">
                      {course.finalReview?.honorsTitle || '已结业'}
                    </span>
                    <span className="text-[10px] font-mono text-[#8C8C8C] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#A67C52]" />
                      {new Date(course.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="font-serif italic text-base font-semibold text-[#1A1A1A] group-hover:text-[#A67C52] transition-colors">
                    {course.title}
                  </h4>
                  <p className="text-xs text-[#8C8C8C] line-clamp-1 italic font-serif">
                    “{course.originalGoal}”
                  </p>
                  <div className="text-[10px] font-mono text-[#8C8C8C] pt-1">
                    完成 {course.assignmentHistory.length} 份实战作业 · GPA{' '}
                    <span className="font-semibold text-[#1A1A1A]">
                      {course.finalReview?.averageScore || 90} 分
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    onClick={() => {
                      onSelectCourse(course);
                      onClose();
                    }}
                    className="px-3.5 py-1.5 rounded-xs bg-[#2D2D2D] text-white text-[11px] uppercase tracking-wider font-mono hover:bg-[#404040] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>查看证书</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteCourse(course.id)}
                    className="p-1.5 rounded-xs text-[#8C8C8C] hover:text-rose-600 transition-colors"
                    title="删除档案"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E5E5E1] bg-white flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-[#8C8C8C]">
          <span>Academic Records</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xs text-xs font-medium border border-[#E5E5E1] bg-[#FAF9F6] text-[#2D2D2D] hover:bg-[#F1F0EC] transition-colors cursor-pointer"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
