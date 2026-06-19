import type { Status } from '@/types';

const STYLES: Record<Status, string> = {
  'just starting': 'text-gray-400 text-xs',
  building: 'text-accent-action/80 text-xs font-medium',
  'on track': 'text-primary-bg text-xs font-semibold',
};

const LABELS: Record<Status, string> = {
  'just starting': 'just starting',
  building: 'building',
  'on track': 'on track',
};

interface StatusLabelProps {
  status: Status;
}

export default function StatusLabel({ status }: StatusLabelProps) {
  return (
    <span className={STYLES[status]} aria-label={`Status: ${status}`}>
      {LABELS[status]}
    </span>
  );
}
