import { useState, type FormEvent } from 'react';
import { useFeed } from '@/hooks/useFeed';
import type { HabitCategory } from '@/types';

const CATEGORIES: HabitCategory[] = ['Focus', 'Sleep', 'Movement', 'Mindfulness', 'Nutrition'];
const MAX_LENGTH = 280;

export default function NewPostForm() {
  const { addPost, error } = useFeed();
  const [text, setText] = useState('');
  const [category, setCategory] = useState<HabitCategory>('Focus');
  const [submitting, setSubmitting] = useState(false);

  function handleTextChange(value: string) {
    setText(value.slice(0, MAX_LENGTH));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || submitting) return;

    setSubmitting(true);
    try {
      await addPost(text.trim(), category);
      setText('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Textarea */}
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Share an honest moment..."
          rows={3}
          maxLength={MAX_LENGTH}
          className="
            w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5
            text-sm text-gray-900 placeholder:text-gray-400
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:border-transparent
          "
        />
        {/* Character counter */}
        <span
          className={`
            absolute bottom-2 right-3 text-xs tabular-nums
            ${text.length > MAX_LENGTH * 0.9 ? 'text-red-500' : 'text-gray-400'}
          `}
        >
          {text.length}/{MAX_LENGTH}
        </span>
      </div>

      {/* Bottom row: category + submit */}
      <div className="flex items-center justify-between gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as HabitCategory)}
          className="
            text-sm rounded-lg border border-gray-200 bg-white px-2.5 py-2
            text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
          "
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={!text.trim() || submitting}
          className="
            px-4 py-2 rounded-lg text-sm font-semibold text-white
            bg-primary-bg hover:bg-primary-bg/90
            transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
          "
        >
          {submitting ? 'Posting...' : 'Post'}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
    </form>
  );
}
