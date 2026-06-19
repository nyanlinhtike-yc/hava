import { useEffect, useState, type FormEvent } from 'react';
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
  const { habits, loading, error, fetchHabits, fetchMood, addHabit } = useMomentum();
  const [newHabit, setNewHabit] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchHabits();
    fetchMood();
  }, [fetchHabits, fetchMood]);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!newHabit.trim() || submitting) return;
    setSubmitting(true);
    await addHabit(newHabit);
    setNewHabit('');
    setSubmitting(false);
  }

  const renderAddForm = () => (
    <form onSubmit={handleAdd} className="mt-6 flex gap-2">
      <input
        type="text"
        value={newHabit}
        onChange={(e) => setNewHabit(e.target.value)}
        placeholder="Add a new habit..."
        className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:border-transparent"
        maxLength={50}
      />
      <button
        type="submit"
        disabled={!newHabit.trim() || submitting}
        className="rounded-lg bg-primary-bg px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-primary-bg/90 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
      >
        {submitting ? '...' : 'Add'}
      </button>
    </form>
  );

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

  return (
    <section aria-label="Habits">
      {habits.length === 0 ? (
        <EmptyState />
      ) : (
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
      )}
      
      {renderAddForm()}
    </section>
  );
}
