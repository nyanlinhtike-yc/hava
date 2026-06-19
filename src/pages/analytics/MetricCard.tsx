interface MetricCardProps {
  label: string;
  value: string | number;
}

export default function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="rounded-xl bg-white border border-gray-100 px-4 py-4">
      <p className="text-xs font-medium tracking-wide uppercase text-primary-bg/70 mb-1">
        {label}
      </p>
      <p className="text-2xl font-bold text-accent-action tabular-nums">
        {value}
      </p>
    </div>
  );
}

// ── Skeleton ───────────────────────────────────────────────────────────────

export function MetricCardSkeleton() {
  return (
    <div className="rounded-xl bg-white border border-gray-100 px-4 py-4 animate-pulse">
      <div className="h-3 w-20 rounded bg-gray-200 mb-2" />
      <div className="h-7 w-12 rounded bg-gray-200" />
    </div>
  );
}
