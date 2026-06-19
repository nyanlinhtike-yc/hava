import { useState, useEffect } from 'react';
import { useMomentum } from '@/hooks/useMomentum';
import { useDebounce } from '@/hooks/useDebounce';
import type { MoodEmoji } from '@/types';

const EMOJIS: MoodEmoji[] = ['😔', '😐', '🙂', '😄', '🔥'];

export default function MoodCheck() {
  const { mood, error, setMood } = useMomentum();
  const [localMood, setLocalMood] = useState<MoodEmoji | null>(mood);
  const debouncedMood = useDebounce(localMood, 500);

  // Sync external mood state if it changes (e.g. on initial load)
  useEffect(() => {
    setLocalMood(mood);
  }, [mood]);

  // Fire the debounced API call
  useEffect(() => {
    if (debouncedMood && debouncedMood !== mood) {
      setMood(debouncedMood);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedMood]);

  function handleTap(emoji: MoodEmoji) {
    setLocalMood(emoji); // immediate UI feedback
  }

  return (
    <section aria-label="How are you feeling?" className="space-y-3">
      <p className="text-sm font-medium tracking-wide text-gray-500 uppercase">
        How are you feeling?
      </p>

      <div className="flex items-center justify-between" role="radiogroup" aria-label="Mood">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            role="radio"
            aria-checked={localMood === emoji}
            aria-label={emoji}
            onClick={() => handleTap(emoji)}
            className={`
              text-3xl p-2 rounded-full transition-all duration-150
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
              ${localMood === emoji
                ? 'scale-125 saturate-100 opacity-100'
                : 'saturate-0 opacity-50 hover:opacity-75 hover:saturate-50'
              }
            `}
          >
            {emoji}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500 animate-pulse">
          {error}
        </p>
      )}
    </section>
  );
}
