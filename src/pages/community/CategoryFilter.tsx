import type { HabitCategory } from '@/types';

const CATEGORIES: Array<HabitCategory | 'All'> = [
  'All',
  'Focus',
  'Sleep',
  'Movement',
  'Mindfulness',
  'Nutrition',
];

interface CategoryFilterProps {
  active: HabitCategory | 'All';
  onChange: (category: HabitCategory | 'All') => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <nav aria-label="Filter by category" className="overflow-x-auto -mx-4 px-4">
      <div className="flex gap-2 pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={`
              flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium
              transition-colors duration-150
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
              ${active === cat
                ? 'bg-primary-bg text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>
    </nav>
  );
}
