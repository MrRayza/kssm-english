const KEY = 'kssm-english-progress-v1';

export interface QuizAttempt {
  form: number;
  unitId?: string;
  score: number;
  total: number;
  date: string;
}

export interface Progress {
  xp: number;
  completedLessons: string[];
  masteredVocab: string[];
  reviewVocab: string[];
  quizAttempts: QuizAttempt[];
  drafts: Record<string, string>;
  checkedChecklist: Record<string, string[]>;
  activeDays: string[];
}

export const emptyProgress = (): Progress => ({
  xp: 0,
  completedLessons: [],
  masteredVocab: [],
  reviewVocab: [],
  quizAttempts: [],
  drafts: {},
  checkedChecklist: {},
  activeDays: [],
});

export const todayKey = (): string => new Date().toISOString().slice(0, 10);

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...emptyProgress(), ...parsed };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage may be unavailable in private mode; continue without persistence.
  }
}

export function withActiveDay(progress: Progress): Progress {
  const day = todayKey();
  return progress.activeDays.includes(day) ? progress : { ...progress, activeDays: [...progress.activeDays, day] };
}

export function recordQuiz(progress: Progress, attempt: QuizAttempt): Progress {
  const earned = attempt.score * 5 + (attempt.score === attempt.total && attempt.total > 0 ? 10 : 0);
  return withActiveDay({
    ...progress,
    xp: progress.xp + earned,
    quizAttempts: [attempt, ...progress.quizAttempts].slice(0, 60),
  });
}

export function toggleLessonComplete(progress: Progress, unitId: string): Progress {
  const done = progress.completedLessons.includes(unitId);
  return withActiveDay({
    ...progress,
    completedLessons: done
      ? progress.completedLessons.filter((id) => id !== unitId)
      : [...progress.completedLessons, unitId],
    xp: Math.max(0, progress.xp + (done ? -5 : 10)),
  });
}

export function markVocab(progress: Progress, wordId: string, mastered: boolean): Progress {
  return withActiveDay({
    ...progress,
    masteredVocab: mastered
      ? Array.from(new Set([...progress.masteredVocab, wordId]))
      : progress.masteredVocab.filter((id) => id !== wordId),
    reviewVocab: mastered
      ? progress.reviewVocab.filter((id) => id !== wordId)
      : Array.from(new Set([...progress.reviewVocab, wordId])),
    xp: progress.xp + (mastered && !progress.masteredVocab.includes(wordId) ? 2 : 0),
  });
}

export function saveDraft(progress: Progress, guideId: string, text: string): Progress {
  return withActiveDay({ ...progress, drafts: { ...progress.drafts, [guideId]: text } });
}

export function toggleChecklist(progress: Progress, guideId: string, item: string): Progress {
  const current = progress.checkedChecklist[guideId] ?? [];
  const next = current.includes(item) ? current.filter((x) => x !== item) : [...current, item];
  return { ...progress, checkedChecklist: { ...progress.checkedChecklist, [guideId]: next } };
}

export function resetProgress(): Progress {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  return emptyProgress();
}

export function streakCount(activeDays: string[]): number {
  const set = new Set(activeDays);
  if (set.size === 0) return 0;
  const cursor = new Date();
  // If today has no activity yet, count from yesterday so the streak doesn't reset prematurely.
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
