import { useEffect, useState, useCallback, type CSSProperties } from 'react';
import { List } from 'react-window';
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
  const [containerHeight, setContainerHeight] = useState(window.innerHeight - 380);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    function handleResize() {
      setContainerHeight(window.innerHeight - 380);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const rowComponent = useCallback(
    ({ index, style }: { index: number; style: CSSProperties }) => {
      const post = filtered[index];
      return (
        <div style={style}>
          <PostCard post={post} />
        </div>
      );
    },
    [filtered],
  );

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

  const listHeight = Math.max(200, containerHeight);

  return (
    <section aria-label="Posts" style={{ height: listHeight }}>
      <List
        style={{ height: listHeight }}
        rowCount={filtered.length}
        rowHeight={130}
        rowComponent={rowComponent}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rowProps={undefined as any}
        overscanCount={3}
        className="[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full"
      />
    </section>
  );
}
