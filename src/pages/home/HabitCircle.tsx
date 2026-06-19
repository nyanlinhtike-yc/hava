import { useState } from 'react';
import { useMomentum } from '@/hooks/useMomentum';

interface HabitCircleProps {
  id: string;
  name: string;
  completed: boolean;
}

export default function HabitCircle({ id, name, completed }: HabitCircleProps) {
  const { completeHabit, error } = useMomentum();
  const [animating, setAnimating] = useState(false);
  const [shake, setShake] = useState(false);

  async function handleTap() {
    setAnimating(true);
    try {
      await completeHabit(id);
    } catch {
      // completeHabit handles the revert internally; add visual feedback
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setAnimating(false);
    }
  }

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 4;

  return (
    <button
      type="button"
      onClick={handleTap}
      disabled={animating}
      title={`${completed ? 'Completed' : 'Tap to complete'}: ${name}`}
      className={`
        relative inline-flex items-center justify-center
        transition-transform duration-150 active:scale-90
        focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded-full
        ${shake ? 'animate-shake' : ''}
      `}
    >
      <svg width={radius * 2 + strokeWidth * 2} height={radius * 2 + strokeWidth * 2}>
        <title>{name}</title>

        {/* Background circle */}
        <circle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-primary-bg/20"
        />

        {/* Filled arc — uses CSS transition for smooth fill */}
        <circle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={completed ? 0 : circumference}
          className={`
            transition-[stroke-dashoffset] duration-500 ease-out
            ${completed ? 'text-accent-action' : 'text-primary-bg/50'}
          `}
          transform={`rotate(-90 ${radius + strokeWidth} ${radius + strokeWidth})`}
        />

        {/* Inner fill when completed */}
        {completed && (
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius - strokeWidth}
            className="fill-accent-action/20 transition-opacity duration-300"
          />
        )}
      </svg>

      {/* Subtle error indicator on the circle */}
      {error && shake && (
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full animate-pulse" />
      )}
    </button>
  );
}
