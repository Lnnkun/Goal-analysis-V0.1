import { Course, CourseStage, Assignment, AssignmentSubmission, GradeFeedback, FinalCourseReview } from '../types';

export interface PlanCourseResponse {
  courseTitle: string;
  courseOverview: string;
  stages: Array<{
    id?: string;
    title: string;
    goal: string;
    focusArea: string;
    estimatedDuration: string;
    tasksOverview: string[];
  }>;
  firstAssignment: {
    title: string;
    objective: string;
    context: string;
    minRequirements: string[];
    estimatedHours: number;
    deadlineDays: number;
    teacherTips: string[];
  };
}

export async function planCourse(
  goal: string,
  duration = '4周',
  background = '零基础'
): Promise<PlanCourseResponse> {
  const res = await fetch('/api/plan-course', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ goal, duration, background }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `请求失败 (${res.status})`);
  }

  return res.json();
}

export async function generateNextAssignment(params: {
  courseTitle: string;
  originalGoal: string;
  stageTitle: string;
  stageGoal: string;
  stageIndex: number;
  assignmentIndex: number;
  previousSummary?: string;
}): Promise<{
  title: string;
  objective: string;
  context: string;
  minRequirements: string[];
  estimatedHours: number;
  deadlineDays: number;
  teacherTips: string[];
}> {
  const res = await fetch('/api/generate-assignment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `生成作业失败 (${res.status})`);
  }

  return res.json();
}

export async function gradeAssignment(params: {
  assignment: Assignment;
  submission: AssignmentSubmission;
  courseGoal?: string;
}): Promise<GradeFeedback> {
  const res = await fetch('/api/grade-assignment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      gradedAt: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `批改作业失败 (${res.status})`);
  }

  const data = await res.json();
  return {
    ...data,
    gradedAt: new Date().toISOString(),
  };
}

export async function completeCourse(course: Course): Promise<FinalCourseReview> {
  const res = await fetch('/api/complete-course', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ course }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `生成结业评定失败 (${res.status})`);
  }

  const data = await res.json();
  const totalAssignments = (course.assignmentHistory || []).length;
  const scores = (course.assignmentHistory || [])
    .map((a) => a.gradeFeedback?.score || 0)
    .filter((s) => s > 0);
  const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 90;

  return {
    ...data,
    completedAt: new Date().toISOString(),
    totalAssignmentsCompleted: totalAssignments,
    averageScore: avg,
  };
}
