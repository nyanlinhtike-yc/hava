import { useState } from 'react';
import NewPostForm from './NewPostForm';
import CategoryFilter from './CategoryFilter';
import PostFeed from './PostFeed';
import type { HabitCategory } from '@/types';

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState<HabitCategory | 'All'>('All');

  return (
    <main className="mx-auto max-w-lg px-4 pt-6 pb-12 space-y-5">
      <NewPostForm />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      <PostFeed activeCategory={activeCategory} />
    </main>
  );
}
