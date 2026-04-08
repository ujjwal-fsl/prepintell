// User & Profile Types
export interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  target_exam_id: string | null;
  created_at: string;
  updated_at: string;
}

// Subject Types
export interface Subject {
  id: string;
  name: string;
  icon: string;
  order: number;
  created_at: string;
}

// Chapter Types
export interface Chapter {
  id: string;
  subject_id: string;
  name: string;
  order_index: number;
  created_at: string;
}

export interface ChapterProgress {
  id: string;
  chapter_id: string;
  user_id: string;
  theory_done: boolean;
  pyq_done: boolean;
  updated_at: string;
}

export interface ChapterWithProgress extends Chapter {
  progress?: ChapterProgress | null;
  revision_count?: number;
  last_revised_at?: string | null;
  revised_today?: boolean;
}

// Revision Types
export interface RevisionLog {
  id: string;
  chapter_id: string;
  user_id: string;
  notes: string;
  revised_at: string;
  created_at: string;
}

// Todo Types
export type TodoType = 'normal' | 'revise' | 'test';

export interface Todo {
  id: string;
  user_id: string;
  text: string;
  type: TodoType;
  completed: boolean;
  score?: number | null;
  max_score?: number | null;
  created_at: string;
  completed_at?: string | null;
}

// Test Types
export interface Test {
  id: string;
  user_id: string;
  name: string;
  score: number;
  max_score: number;
  subject: string;
  date: string;
  created_at: string;
}

// Exam Types
export interface Exam {
  id: string;
  user_id: string;
  name: string;
  date: string;
  created_at: string;
}

// Computed Types
export interface SubjectProgressData extends Subject {
  progress: number;
  total_chapters: number;
  completed_chapters: number;
}

export interface FocusItem {
  type: 'weak' | 'task' | 'revision';
  text: string;
  priority: 'high' | 'medium' | 'low';
  chapterId?: string;
}

// Form Types
export interface TodoFormData {
  text: string;
  type: TodoType;
}

export interface TestFormData {
  name: string;
  score: number;
  max_score: number;
  subject: string;
}

export interface ExamFormData {
  name: string;
  date: string;
}

export interface ProfileFormData {
  name: string;
  email: string;
  target_exam_id: string;
}
