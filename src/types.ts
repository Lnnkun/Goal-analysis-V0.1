export type CourseStatus = 'enrolling' | 'planning' | 'in_progress' | 'completed';

export interface AssignmentRubric {
  requirement: string;
  weightDescription: string;
}

export interface Assignment {
  id: string;
  stageId: string;
  stageIndex: number;
  stageTitle: string;
  title: string;
  objective: string;
  context: string;
  minRequirements: string[]; // 最低作业要求
  estimatedHours: number;
  deadlineDays: number; // 建议完成期限(天)
  deadlineDateStr?: string; // 格式化截止日期
  teacherTips: string[]; // 破局提示
  status: 'pending' | 'submitted' | 'graded';
  submission?: AssignmentSubmission;
  gradeFeedback?: GradeFeedback;
}

export interface AssignmentSubmission {
  submittedAt: string;
  content: string; // 执行结果与成果正文
  reflection: string; // 思考心得与踩坑
  referenceLink?: string; // 成果链接
  checkedRequirements: string[]; // 自查已达标项目
}

export interface GradeFeedback {
  gradedAt: string;
  score: number; // 0 - 100
  letterGrade: 'S' | 'A+' | 'A' | 'B' | 'C' | 'D';
  passed: boolean;
  overallComment: string; // 导师总体评语
  strengths: string[]; // 亮点与优势
  weaknesses: string[]; // 不足与改进建议
  keyTakeaway: string; // 核心复盘金句与要点
  nextStepAdvice: string; // 下一步行动建议
}

export interface CourseStage {
  id: string;
  index: number;
  title: string;
  goal: string;
  focusArea: string;
  estimatedDuration: string; // e.g. "第 1 周"
  tasksOverview: string[];
  isCompleted: boolean;
}

export interface Course {
  id: string;
  title: string;
  originalGoal: string;
  backgroundLevel?: string;
  targetDuration?: string;
  createdAt: string;
  updatedAt: string;
  status: CourseStatus;
  stages: CourseStage[];
  currentStageIndex: number;
  currentAssignment?: Assignment;
  assignmentHistory: Assignment[];
  finalReview?: FinalCourseReview;
}

export interface FinalCourseReview {
  completedAt: string;
  summary: string;
  totalAssignmentsCompleted: number;
  averageScore: number;
  honorsTitle: string; // 结业荣誉称号，例如 "敏捷执行者"
  strengthsSummary: string[];
  futureRoadmap: string[];
}
