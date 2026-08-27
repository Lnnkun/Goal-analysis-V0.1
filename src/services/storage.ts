import { Course } from '../types';

const ACTIVE_COURSE_KEY = 'goalstudio_active_course_v1';
const ARCHIVE_COURSES_KEY = 'goalstudio_archived_courses_v1';

export function loadActiveCourse(): Course | null {
  try {
    const raw = localStorage.getItem(ACTIVE_COURSE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load active course from localStorage', e);
    return null;
  }
}

export function saveActiveCourse(course: Course | null): void {
  try {
    if (!course) {
      localStorage.removeItem(ACTIVE_COURSE_KEY);
    } else {
      localStorage.setItem(ACTIVE_COURSE_KEY, JSON.stringify(course));
    }
  } catch (e) {
    console.error('Failed to save active course to localStorage', e);
  }
}

export function loadArchivedCourses(): Course[] {
  try {
    const raw = localStorage.getItem(ARCHIVE_COURSES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load archived courses', e);
    return [];
  }
}

export function archiveCourse(course: Course): void {
  try {
    const archives = loadArchivedCourses();
    const updated = [course, ...archives.filter((c) => c.id !== course.id)];
    localStorage.setItem(ARCHIVE_COURSES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to archive course', e);
  }
}

export function deleteArchivedCourse(courseId: string): void {
  try {
    const archives = loadArchivedCourses();
    const updated = archives.filter((c) => c.id !== courseId);
    localStorage.setItem(ARCHIVE_COURSES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to delete archived course', e);
  }
}
