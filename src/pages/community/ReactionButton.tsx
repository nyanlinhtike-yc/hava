import { useFeed } from '@/hooks/useFeed';
import type { PostReaction } from '@/types';

interface ReactionButtonProps {
  postId: string;
  type: PostReaction;
  count: number;
  active: boolean;
}

const EMOJI: Record<PostReaction, string> = {
  heart: '❤️',
  flame: '🔥',
};

const LABEL: Record<PostReaction, string> = {
  heart: 'Heart',
  flame: 'Flame',
};

export default function ReactionButton({ postId, type, count, active }: ReactionButtonProps) {
  const { toggleReaction } = useFeed();

  function handleTap() {
    toggleReaction(postId, type);
  }

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label={`${LABEL[type]} reaction, ${count} ${count === 1 ? 'person' : 'people'}`}
      className={`
        inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm
        transition-all duration-150 active:scale-110
        focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
        ${active
          ? 'bg-primary-bg/10 text-primary-bg font-medium'
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
        }
      `}
    >
      <span className="text-base leading-none">{EMOJI[type]}</span>
      <span className="text-xs tabular-nums">{count}</span>
    </button>
  );
}
