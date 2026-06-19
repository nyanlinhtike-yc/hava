export interface UserProfile {
  id: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: string;
}

export type Status = 'just starting' | 'building' | 'on track';

export interface Habit {
  id: string;
  name: string;
  completed: boolean;
  status: Status;
}

export type MoodEmoji = '😔' | '😐' | '🙂' | '😄' | '🔥';

export interface MomentumState {
  habits: Habit[];
  mood: MoodEmoji | null;
  loading: boolean;
  error: string | null;
}

// ── Community ──────────────────────────────────────────────────────────────

export type HabitCategory = 'Focus' | 'Sleep' | 'Movement' | 'Mindfulness' | 'Nutrition';

export type PostReaction = 'heart' | 'flame';

export interface Post {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl?: string;
  text: string;
  category: HabitCategory;
  momentum: number; // 0–1 float
  createdAt: string; // ISO 8601
  heartCount: number;
  flameCount: number;
  userReaction: PostReaction | null;
}

export interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

// ── Analytics ──────────────────────────────────────────────────────────────

export interface Metrics {
  completionRate: number; // 0–100 percentage
  activeDays: number;     // count of days with ≥1 completion this week
  topCategory: HabitCategory;
  currentMomentum: number; // 0–100 integer
}

export interface WeeklyDay {
  day: string;  // "Mon", "Tue", etc.
  count: number;
}

export interface Insight {
  text: string;
}

export interface AnalyticsState {
  metrics: Metrics | null;
  weeklyData: WeeklyDay[];
  insight: string | null;
  loading: boolean;
  error: string | null;
}
