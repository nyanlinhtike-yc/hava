import type { Metrics, WeeklyDay, Insight } from '@/types';

// ── Mock helpers ───────────────────────────────────────────────────────────

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function randomWeeklyData(): WeeklyDay[] {
  return DAYS.map((day) => ({ day, count: Math.floor(Math.random() * 6) }));
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ── RPC Functions ─────────────────────────────────────────────────────────
//
// These signatures mirror planned Supabase PostgreSQL RPC functions.
// When the DB schema exists, replace each body with:
//   return await supabase.rpc('<fn_name>', { user_id: userId });
//
// No call-site changes needed — types stay identical.

export async function rpcGetMetrics(_userId: string): Promise<Metrics> {
  // Simulate Supabase RPC: get_metrics(user_id)
  await delay(400);

  // ~10% simulated error rate for testing
  if (Math.random() < 0.1) {
    throw new Error('Could not load metrics.');
  }

  const completionRate = Math.round(Math.random() * 40 + 50); // 50–90
  const activeDays = Math.floor(Math.random() * 4) + 3;       // 3–7
  const categories = ['Focus', 'Sleep', 'Movement', 'Mindfulness', 'Nutrition'] as const;
  const topCategory = categories[Math.floor(Math.random() * categories.length)];
  const currentMomentum = Math.round((completionRate * activeDays) / 7);

  return { completionRate, activeDays, topCategory, currentMomentum };
}

export async function rpcGetWeeklyChart(_userId: string): Promise<WeeklyDay[]> {
  // Simulate Supabase RPC: get_weekly_chart(user_id)
  await delay(350);

  if (Math.random() < 0.1) {
    throw new Error('Could not load chart data.');
  }

  return randomWeeklyData();
}

export async function rpcGetInsight(
  _userId: string,
  metrics: Metrics,
  weeklyData: WeeklyDay[],
): Promise<Insight> {
  // Simulate Supabase RPC: get_insight(user_id, metrics, weekly_data)
  await delay(300);

  if (Math.random() < 0.1) {
    throw new Error('Could not generate insight.');
  }

  const text = generateInsight(metrics, weeklyData);
  return { text };
}

// ── Insight Engine ─────────────────────────────────────────────────────────
//
// Deterministic rules that map metric patterns to plain-language sentences.
// No AI, no randomness — same input always produces same output.

function generateInsight(metrics: Metrics, weeklyData: WeeklyDay[]): string {
  const { completionRate, activeDays, topCategory } = metrics;

  const bestDay = weeklyData.reduce(
    (best, d) => (d.count > best.count ? d : best),
    weeklyData[0],
  );

  // Rule 1: High consistency
  if (activeDays >= 6) {
    return `You showed up on ${activeDays} days this week. Consistency at this level builds real momentum — keep riding it.`;
  }

  // Rule 2: Low consistency
  if (activeDays <= 2) {
    return `You logged habits on ${activeDays === 0 ? 'no' : activeDays} day${activeDays === 1 ? '' : 's'} this week. Every pattern has valleys — they're part of the shape.`;
  }

  // Rule 3: Best day stands out
  if (bestDay && bestDay.count >= 4) {
    return `${bestDay.day} was your strongest day this week with ${bestDay.count} completions. Notice what made that day different — it might be repeatable.`;
  }

  // Rule 4: Category focus insight
  const categoryMessages: Record<string, string> = {
    Focus: `Your strongest category was Focus. Protecting attention is the foundation most other habits rest on.`,
    Sleep: `Sleep was your top category. Rest is productive — it's the base layer for everything else.`,
    Movement: `Movement led your week. Physical activation often pulls other habits along with it.`,
    Mindfulness: `Mindfulness was your most consistent category. Noticing is the first step in changing.`,
    Nutrition: `Nutrition topped your categories. Fueling well makes every other habit easier to sustain.`,
  };

  if (topCategory in categoryMessages) {
    return categoryMessages[topCategory];
  }

  // Rule 5: Default fallback
  if (completionRate >= 50) {
    return `You're building steady momentum at ${completionRate}% completion. No finish line — just forward.`;
  }

  return `This week was lighter than others at ${completionRate}% — that's part of the pattern too. The trend matters more than any single point.`;
}
