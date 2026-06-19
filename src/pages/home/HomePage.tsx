import { MomentumProvider } from '@/context/MomentumContext';
import MoodCheck from './MoodCheck';
import HabitList from './HabitList';

export default function HomePage() {
  return (
    <MomentumProvider>
      <main className="mx-auto max-w-md px-4 pt-6 pb-12 space-y-8">
        <MoodCheck />
        <HabitList />
      </main>
    </MomentumProvider>
  );
}
