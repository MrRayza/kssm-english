import type { Progress } from './storage';

export type Tab = 'home' | 'lessons' | 'vocab' | 'quiz' | 'skills' | 'progress';

export interface ScreenProps {
  form: number;
  setForm: (form: number) => void;
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  go: (tab: Tab) => void;
  quizUnit?: string;
  setQuizUnit: (unitId: string | undefined) => void;
}
