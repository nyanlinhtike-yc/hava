import { useEffect } from 'react';
import { useFeed } from '@/hooks/useFeed';
import PostCard from './PostCard';
import type { HabitCategory } from '@/types';

// ── Skeleton ───────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <div className="flex gap-3 py-3 animate-pulse">
      <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-20 rounded bg-gray-200" />
          <div className="h-1.5 w-12 rounded bg-gray-200" />
          <div className="h-3 w-8 rounded bg-gray-200" />
        </div>
        <div className="h-3 w-full rounded bg-gray-200" />
        <div className="h-3 w-3/4 rounded bg-gray-200" />
        <div className="h-5 w-24 rounded bg-gray-200" />
      </div>
    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="py-16 text-center space-y-3">
      <p className="text-4xl">💬</p>
      <p className="text-gray-500 text-sm">
        No posts in this category yet.
        <br />
        Be the first to share — vulnerability builds momentum.
      </p>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

interface PostFeedProps {
  activeCategory: HabitCategory | 'All';
}

export default function PostFeed({ activeCategory }: PostFeedProps) {
  const { posts, loading, error, fetchPosts } = useFeed();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  if (loading) {
    return (
      <section aria-label="Posts loading" className="space-y-0">
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </section>
    );
  }

  if (error && posts.length === 0) {
    return (
      <section aria-label="Posts" className="py-8 text-center">
        <p role="alert" className="text-red-500 text-sm">{error}</p>
      </section>
    );
  }

  if (filtered.length === 0) {
    return (
      <section aria-label="Posts">
        <EmptyState />
      </section>
    );
  }

  return (
    <section aria-label="Posts">
      <div className="space-y-0 divide-y divide-gray-100">
        {filtered.map((post) => (
          <div key={post.id} className="py-2">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
}
