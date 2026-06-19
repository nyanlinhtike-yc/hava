import { useEffect } from 'react';
import { useMomentum } from '@/hooks/useMomentum';
import HabitCircle from './HabitCircle';
import StatusLabel from './StatusLabel';

// ── Skeleton loader ────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 py-3 animate-pulse">
      <div className="w-[72px] h-[72px] rounded-full bg-gray-200" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-gray-200" />
        <div className="h-3 w-1/3 rounded bg-gray-200" />
      </div>
    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="py-12 text-center space-y-3">
      <p className="text-4xl">🌱</p>
      <p className="text-gray-500 text-sm">
        Your habits will appear here.
        <br />
        Start small — every step builds momentum.
      </p>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function HabitList() {
  const { habits, loading, error, fetchHabits, fetchMood } = useMomentum();

  useEffect(() => {
    fetchHabits();
    fetchMood();
  }, [fetchHabits, fetchMood]);

  if (loading) {
    return (
      <section aria-label="Habits" className="space-y-1">
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </section>
    );
  }

  if (error && habits.length === 0) {
    return (
      <section aria-label="Habits" className="py-8 text-center">
        <p role="alert" className="text-red-500 text-sm">
          {error}
        </p>
      </section>
    );
  }

  if (habits.length === 0) {
    return (
      <section aria-label="Habits">
        <EmptyState />
      </section>
    );
  }

  return (
    <section aria-label="Habits">
      <ul className="divide-y divide-gray-100">
        {habits.map((habit) => (
          <li key={habit.id} className="flex items-center gap-4 py-4">
            <HabitCircle id={habit.id} name={habit.name} completed={habit.completed} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{habit.name}</p>
              <StatusLabel status={habit.status} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
