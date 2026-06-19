import { createContext, useState, useCallback, type ReactNode } from 'react';
import type { Habit, MoodEmoji, Status } from '@/types';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

export interface MomentumContextValue {
  habits: Habit[];
  mood: MoodEmoji | null;
  loading: boolean;
  error: string | null;
  completeHabit: (id: string) => Promise<void>;
  setMood: (emoji: MoodEmoji) => void;
  fetchHabits: () => Promise<void>;
  fetchMood: () => Promise<void>;
  addHabit: (name: string) => Promise<void>;
}

export const MomentumContext = createContext<MomentumContextValue | null>(null);

export function MomentumProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [mood, setMoodState] = useState<MoodEmoji | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const { data: dbHabits, error: habitsError } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

      if (habitsError) throw habitsError;

      const today = new Date();
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 6);
      const startDateStr = sevenDaysAgo.toISOString().split('T')[0];
      const todayStr = today.toISOString().split('T')[0];

      const { data: dbLogs, error: logsError } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', user.id)
        .gte('log_date', startDateStr);

      if (logsError) throw logsError;

      const mappedHabits: Habit[] = (dbHabits || []).map((h: any) => {
        const logsForHabit = (dbLogs || []).filter((l: any) => l.habit_id === h.id && l.completed);
        const completionsCount = logsForHabit.length;
        
        let status: Status = 'just starting';
        if (completionsCount >= 5) {
          status = 'on track';
        } else if (completionsCount >= 2) {
          status = 'building';
        }

        const isCompletedToday = logsForHabit.some((l: any) => l.log_date === todayStr);

        return {
          id: h.id,
          name: h.name,
          completed: isCompletedToday,
          status,
        };
      });

      setHabits(mappedHabits);
    } catch (err: any) {
      console.error(err);
      setError('Could not load habits.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const fetchMood = useCallback(async () => {
    if (!user) return;
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('mood_logs')
        .select('emoji')
        .eq('user_id', user.id)
        .eq('log_date', todayStr)
        .maybeSingle();

      if (!error && data) {
        setMoodState(data.emoji as MoodEmoji);
      }
    } catch {
      // Best effort
    }
  }, [user]);

  const completeHabit = useCallback(async (id: string) => {
    if (!user) return;
    const previous = habits.find((h) => h.id === id);
    if (!previous) return;

    const newCompleted = !previous.completed;
    const updated = { ...previous, completed: newCompleted };
    
    // Optimistically update status (simple approximation for immediate feedback)
    if (!newCompleted) {
      updated.status = previous.status === 'on track' ? 'building' : previous.status;
    } else {
      updated.status = previous.status === 'just starting' ? 'building' : 'on track';
    }

    setHabits((prev) => prev.map((h) => (h.id === id ? updated : h)));
    setError(null);

    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const { error: upsertError } = await supabase
        .from('habit_logs')
        .upsert({
          user_id: user.id,
          habit_id: id,
          log_date: todayStr,
          completed: newCompleted
        }, { onConflict: 'habit_id, log_date' });

      if (upsertError) throw upsertError;
    } catch (err) {
      setHabits((prev) => prev.map((h) => (h.id === id ? previous : h)));
      setError('Something went wrong. Try again.');
    }
  }, [habits, user]);

  const setMood = useCallback((emoji: MoodEmoji) => {
    if (!user) return;
    const previousMood = mood;
    setMoodState(emoji);
    setError(null);

    const todayStr = new Date().toISOString().split('T')[0];
    
    (async () => {
      try {
        const { error } = await supabase
          .from('mood_logs')
          .upsert({
            user_id: user.id,
            log_date: todayStr,
            emoji
          }, { onConflict: 'user_id, log_date' });
        if (error) throw error;
      } catch {
        setMoodState(previousMood);
        setError('Could not save mood.');
      }
    })();
  }, [mood, user]);

  const addHabit = useCallback(async (name: string) => {
    if (!user || !name.trim()) return;
    setError(null);
    try {
      const { data, error: insertError } = await supabase
        .from('habits')
        .insert({ user_id: user.id, name: name.trim() })
        .select()
        .single();
      if (insertError) throw insertError;
      
      const newHabit: Habit = {
        id: data.id,
        name: data.name,
        completed: false,
        status: 'just starting'
      };
      setHabits((prev) => [...prev, newHabit]);
    } catch (err: any) {
      console.error(err);
      setError('Could not add habit.');
    }
  }, [user]);

  return (
    <MomentumContext.Provider
      value={{ habits, mood, loading, error, completeHabit, setMood, fetchHabits, fetchMood, addHabit }}
    >
      {children}
    </MomentumContext.Provider>
  );
}
