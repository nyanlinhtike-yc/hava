import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import type { Post, HabitCategory, PostReaction } from '@/types';

export function useFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch posts
      const { data: dbPosts, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (postsError) throw postsError;

      // Fetch all reactions for these posts
      // Note: for a huge production app we'd paginate or do this as a SQL VIEW/RPC
      // But for our scale, fetching reactions for the top 50 posts is fine.
      const postIds = (dbPosts || []).map((p: any) => p.id);
      
      let dbReactions: any[] = [];
      if (postIds.length > 0) {
        const { data, error: reactionsError } = await supabase
          .from('post_reactions')
          .select('*')
          .in('post_id', postIds);
        
        if (reactionsError) throw reactionsError;
        dbReactions = data || [];
      }

      const mappedPosts: Post[] = (dbPosts || []).map((p: any) => {
        const reactionsForPost = dbReactions.filter((r) => r.post_id === p.id);
        const heartCount = reactionsForPost.filter((r) => r.reaction_type === 'heart').length;
        const flameCount = reactionsForPost.filter((r) => r.reaction_type === 'flame').length;
        
        let userReaction: PostReaction | null = null;
        if (user) {
          const myReaction = reactionsForPost.find((r) => r.user_id === user.id);
          if (myReaction) userReaction = myReaction.reaction_type as PostReaction;
        }

        return {
          id: p.id,
          userId: p.user_id,
          displayName: p.display_name,
          text: p.text,
          category: p.category as HabitCategory,
          momentum: p.momentum,
          createdAt: p.created_at,
          heartCount,
          flameCount,
          userReaction,
        };
      });

      setPosts(mappedPosts);
    } catch (err: any) {
      console.error(err);
      setError('Could not load posts.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const addPost = useCallback(async (text: string, category: HabitCategory) => {
    if (!user) return;
    
    // Derive a simple display name from email
    const displayName = user.email ? user.email.split('@')[0] : 'Anonymous';
    
    const optimistic: Post = {
      id: `temp-${Date.now()}`,
      userId: user.id,
      displayName,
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
      const { data, error: insertError } = await supabase
        .from('posts')
        .insert({
          user_id: user.id,
          display_name: displayName,
          text,
          category,
          momentum: 0.5
        })
        .select()
        .single();

      if (insertError) throw insertError;
      
      // Update optimistic post with real ID
      setPosts((prev) => prev.map(p => p.id === optimistic.id ? { ...p, id: data.id } : p));
    } catch (err) {
      console.error(err);
      setPosts((prev) => prev.filter((p) => p.id !== optimistic.id));
      setError('Could not create post. Try again.');
    }
  }, [user]);

  const toggleReaction = useCallback(async (postId: string, type: PostReaction) => {
    if (!user) return;
    
    // Check if it's a temp ID (post hasn't saved to DB yet)
    if (postId.startsWith('temp-')) return;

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
      // Find the new state by simulating the exact toggle logic
      const post = posts.find(p => p.id === postId);
      if (!post) return;
      
      const wasActive = post.userReaction === type;
      
      if (wasActive) {
        // Delete reaction
        const { error: deleteError } = await supabase
          .from('post_reactions')
          .delete()
          .match({ post_id: postId, user_id: user.id });
        if (deleteError) throw deleteError;
      } else {
        // Upsert reaction
        const { error: upsertError } = await supabase
          .from('post_reactions')
          .upsert({
            post_id: postId,
            user_id: user.id,
            reaction_type: type
          }, { onConflict: 'post_id, user_id' });
        if (upsertError) throw upsertError;
      }
    } catch (err) {
      console.error(err);
      // Rollback
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const postBefore = posts.find(oldP => oldP.id === postId);
          return postBefore ? postBefore : p;
        }),
      );
      setError('Could not save reaction.');
    }
  }, [posts, user]);

  return { posts, loading, error, fetchPosts, addPost, toggleReaction };
}
