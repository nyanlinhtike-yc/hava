import type { Post } from '@/types';
import ReactionButton from './ReactionButton';

// ── Seeded emoji avatar fallback (Discord-style) ───────────────────────────

const FALLBACK_EMOJIS = ['🦊', '🐼', '🐨', '🐸', '🦉', '🐝'];

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

function avatarEmoji(name: string): string {
  return FALLBACK_EMOJIS[hashName(name) % FALLBACK_EMOJIS.length];
}

// ── Momentum mini-bar ──────────────────────────────────────────────────────

function MomentumBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1.5" title="Momentum">
      <div className="h-1.5 w-12 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-accent-action transition-all duration-500"
          style={{ width: `${Math.round(value * 100)}%` }}
        />
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const timeAgo = formatTimeAgo(post.createdAt);

  return (
    <div className="flex gap-3 py-3">
      {/* Avatar */}
      <div className="flex-shrink-0">
        {post.avatarUrl ? (
          <img
            src={post.avatarUrl}
            alt={post.displayName}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <span
            className="w-10 h-10 rounded-full bg-primary-bg/10 flex items-center justify-center text-lg"
            aria-hidden
          >
            {avatarEmoji(post.displayName)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-1.5">
        {/* Header row */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-900 truncate">
            {post.displayName}
          </span>
          <MomentumBar value={post.momentum} />
          <span className="text-xs text-gray-400 tabular-nums">{timeAgo}</span>
        </div>

        {/* Text */}
        <p className="text-sm text-gray-700 leading-relaxed line-clamp-3 break-words">
          {post.text}
        </p>

        {/* Footer: category + reactions */}
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
            {post.category}
          </span>

          <div className="flex items-center gap-1.5">
            <ReactionButton
              postId={post.id}
              type="heart"
              count={post.heartCount}
              active={post.userReaction === 'heart'}
            />
            <ReactionButton
              postId={post.id}
              type="flame"
              count={post.flameCount}
              active={post.userReaction === 'flame'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────

function formatTimeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}
