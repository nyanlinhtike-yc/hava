import { useState, useCallback } from 'react';
import type { Post, HabitCategory, PostReaction } from '@/types';

// ── Mock data ──────────────────────────────────────────────────────────────

const MOCK_USER_ID = 'user-001';

const mockPosts: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    displayName: 'quiet.tree',
    text: 'Scrolled for 2 hours after waking up. Again. But today I put the phone in another room before bed. Small win.',
    category: 'Focus',
    momentum: 0.6,
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    heartCount: 7,
    flameCount: 3,
    userReaction: null,
  },
  {
    id: 'p2',
    userId: 'u2',
    displayName: 'early.owl',
    text: 'First morning in 3 weeks without checking email before brushing teeth. Feels weirdly quiet.',
    category: 'Focus',
    momentum: 0.8,
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    heartCount: 12,
    flameCount: 5,
    userReaction: 'heart',
  },
  {
    id: 'p3',
    userId: 'u3',
    displayName: 'storm.chaser',
    text: 'Slept 7 hours for the first time in months. Not bragging — I just want anyone reading this to know it is possible.',
    category: 'Sleep',
    momentum: 0.5,
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    heartCount: 9,
    flameCount: 2,
    userReaction: 'flame',
  },
  {
    id: 'p4',
    userId: 'u4',
    displayName: 'small.steps',
    text: 'Did 5 minutes of stretching instead of scrolling. Five. That is the whole post.',
    category: 'Movement',
    momentum: 0.4,
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    heartCount: 15,
    flameCount: 8,
    userReaction: null,
  },
  {
    id: 'p5',
    userId: 'u5',
    displayName: 'deep.breath',
    text: 'Meditated for 3 minutes today. My brain screamed the whole time but I stayed. That counts.',
    category: 'Mindfulness',
    momentum: 0.3,
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    heartCount: 11,
    flameCount: 4,
    userReaction: null,
  },
  {
    id: 'p6',
    userId: 'u1',
    displayName: 'quiet.tree',
    text: 'Forgot to eat lunch because I was doom-scrolling. Packed a snack box for tomorrow so it does not happen again.',
    category: 'Nutrition',
    momentum: 0.55,
    createdAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    heartCount: 6,
    flameCount: 1,
    userReaction: 'heart',
  },
  {
    id: 'p7',
    userId: 'u6',
    displayName: 'night.fall',
    text: 'No screens after 10pm — night 1. I wanted to check my phone 14 times. I counted.',
    category: 'Sleep',
    momentum: 0.2,
    createdAt: new Date(Date.now() - 1000 * 60 * 500).toISOString(),
    heartCount: 8,
    flameCount: 6,
    userReaction: null,
  },
];

function mockInsertPost(_post: Post): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (Math.random() > 0.1 ? resolve() : reject(new Error('Network error'))), 300);
  });
}

function mockToggleReaction(
  _postId: string,
  _type: PostReaction,
  _active: boolean,
): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (Math.random() > 0.1 ? resolve() : reject(new Error('Network error'))), 200);
  });
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay
      await new Promise((r) => setTimeout(r, 500));
      setPosts(
        [...mockPosts].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
      );
    } catch {
      setError('Could not load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  const addPost = useCallback(async (text: string, category: HabitCategory) => {
    const optimistic: Post = {
      id: `temp-${Date.now()}`,
      userId: MOCK_USER_ID,
      displayName: 'you',
      text,
      category,
      momentum: 0.5,
      createdAt: new Date().toISOString(),
      heartCount: 0,
      flameCount: 0,
      userReaction: null,
    };

    setPosts((prev) => [optimistic, ...prev]);
    setError(null);

    try {
      await mockInsertPost(optimistic);
    } catch {
      setPosts((prev) => prev.filter((p) => p.id !== optimistic.id));
      setError('Could not create post. Try again.');
    }
  }, []);

  const toggleReaction = useCallback(async (postId: string, type: PostReaction) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const isActive = p.userReaction === type;
        return {
          ...p,
          userReaction: isActive ? null : type,
          heartCount:
            type === 'heart'
              ? p.heartCount + (isActive ? -1 : 1)
              : p.heartCount - (p.userReaction === 'heart' ? 1 : 0),
          flameCount:
            type === 'flame'
              ? p.flameCount + (isActive ? -1 : 1)
              : p.flameCount - (p.userReaction === 'flame' ? 1 : 0),
        };
      }),
    );
    setError(null);

    try {
      await mockToggleReaction(postId, type, true);
    } catch {
      // Revert by re-computing from mockPosts (simplified: just toggle back)
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const revertActive = !p.userReaction;
          return {
            ...p,
            userReaction: revertActive ? type : null,
            heartCount:
              type === 'heart'
                ? p.heartCount + (revertActive ? -1 : 1)
                : p.heartCount,
            flameCount:
              type === 'flame'
                ? p.flameCount + (revertActive ? -1 : 1)
                : p.flameCount,
          };
        }),
      );
      setError('Could not save reaction.');
    }
  }, []);

  return { posts, loading, error, fetchPosts, addPost, toggleReaction };
}
