import { createContext, useState, useCallback, type ReactNode } from 'react';
import type { Habit, MoodEmoji, Status } from '@/types';

// ── Mock helpers (swap with real Supabase calls when schema exists) ──────────

const mockHabits: Habit[] = [
  { id: '1', name: 'No phone before 9am', completed: false, status: 'on track' },
  { id: '2', name: 'Evening wind-down', completed: false, status: 'building' },
  { id: '3', name: 'Morning stretch', completed: true, status: 'just starting' },
  { id: '4', name: 'Read 10 pages', completed: false, status: 'building' },
  { id: '5', name: 'Stay hydrated', completed: true, status: 'on track' },
];

function mockFetchHabits(): Promise<Habit[]> {
  return new Promise((resolve) => setTimeout(() => resolve(mockHabits), 600));
}

function mockFetchMood(): Promise<MoodEmoji | null> {
  return new Promise((resolve) => setTimeout(() => resolve(null), 300));
}

function mockCompleteHabit(_id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Simulate ~10% failure rate for testing optimistic rollback
    setTimeout(() => (Math.random() > 0.1 ? resolve() : reject(new Error('Network error'))), 400);
  });
}

function mockSetMood(_emoji: MoodEmoji): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (Math.random() > 0.1 ? resolve() : reject(new Error('Network error'))), 400);
  });
}

// ── Context shape ──────────────────────────────────────────────────────────

export interface MomentumContextValue {
  habits: Habit[];
  mood: MoodEmoji | null;
  loading: boolean;
  error: string | null;
  completeHabit: (id: string) => Promise<void>;
  setMood: (emoji: MoodEmoji) => void;
  fetchHabits: () => Promise<void>;
  fetchMood: () => Promise<void>;
}

export const MomentumContext = createContext<MomentumContextValue | null>(null);

// ── Provider ───────────────────────────────────────────────────────────────

export function MomentumProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [mood, setMoodState] = useState<MoodEmoji | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await mockFetchHabits();
      setHabits(data);
    } catch {
      setError('Could not load habits.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMood = useCallback(async () => {
    try {
      const data = await mockFetchMood();
      setMoodState(data);
    } catch {
      // Mood fetch is best-effort; don't surface error for this
    }
  }, []);

  // Optimistic habit completion
  const completeHabit = useCallback(async (id: string) => {
    const previous = habits.find((h) => h.id === id);
    if (!previous) return;

    const updated = { ...previous, completed: !previous.completed };
    const recomputeStatus = (h: Habit): Status => {
      if (h.completed) return 'on track';
      return h.status === 'on track' ? 'building' : h.status;
    };
    updated.status = recomputeStatus(updated);

    setHabits((prev) => prev.map((h) => (h.id === id ? updated : h)));
    setError(null);

    try {
      await mockCompleteHabit(id);
    } catch {
      // Revert on failure
      setHabits((prev) => prev.map((h) => (h.id === id ? previous : h)));
      setError('Something went wrong. Try again.');
    }
  }, [habits]);

  // Optimistic mood
  const setMood = useCallback((emoji: MoodEmoji) => {
    const previousMood = mood;
    setMoodState(emoji);
    setError(null);

    // Fire-and-forget with rollback
    mockSetMood(emoji).catch(() => {
      setMoodState(previousMood);
      setError('Could not save mood.');
    });
  }, [mood]);

  return (
    <MomentumContext.Provider
      value={{ habits, mood, loading, error, completeHabit, setMood, fetchHabits, fetchMood }}
    >
      {children}
    </MomentumContext.Provider>
  );
}
