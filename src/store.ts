import { useEffect, useState } from 'react';

export type Progress = {
  xp: number;
  streak: number;
  lastActive: string | null; // YYYY-MM-DD, local time
  completed: string[]; // lesson ids
  rewards: string[]; // chair ids placed in the apartment
  misses: Record<string, number>; // exercise key -> times answered wrong
};

const KEY = 'fd-progress-v1';
const empty: Progress = { xp: 0, streak: 0, lastActive: null, completed: [], rewards: [], misses: {} };

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

let state: Progress = load();
const listeners = new Set<(p: Progress) => void>();

function save(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep progress in memory */
  }
  listeners.forEach((l) => l(next));
}

export function useProgress(): Progress {
  const [p, setP] = useState(state);
  useEffect(() => {
    listeners.add(setP);
    return () => {
      listeners.delete(setP);
    };
  }, []);
  return p;
}

function today(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return today(d);
}

/** Streak shown on screen: drops to 0 if the learner missed a whole day. */
export function liveStreak(p: Progress): number {
  if (!p.lastActive) return 0;
  return p.lastActive === today() || p.lastActive === yesterday() ? p.streak : 0;
}

export function finishLesson(opts: { lessonId?: string; xp: number; reward?: string | null; misses: string[] }) {
  const t = today();
  let streak = state.streak;
  if (state.lastActive !== t) streak = state.lastActive === yesterday() ? streak + 1 : 1;
  const misses = { ...state.misses };
  opts.misses.forEach((k) => (misses[k] = (misses[k] || 0) + 1));
  const completed =
    opts.lessonId && !state.completed.includes(opts.lessonId) ? [...state.completed, opts.lessonId] : state.completed;
  const rewards = opts.reward && !state.rewards.includes(opts.reward) ? [...state.rewards, opts.reward] : state.rewards;
  save({ ...state, xp: state.xp + opts.xp, streak, lastActive: t, completed, rewards, misses });
}

export function resetProgress() {
  save(empty);
}

/** A text code holding all progress, for moving it to another device or keeping it safe. */
export function exportProgress(): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(state))));
}

export function importProgress(code: string): boolean {
  try {
    const p = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (typeof p !== 'object' || !Array.isArray(p.completed)) return false;
    save({ ...empty, ...p });
    return true;
  } catch {
    return false;
  }
}
