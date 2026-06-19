interface BehavioralInsightProps {
  text: string | null;
  loading?: boolean;
  error?: string | null;
}

export default function BehavioralInsight({
  text,
  loading,
  error,
}: BehavioralInsightProps) {
  return (
    <div className="rounded-xl bg-white border border-gray-100 border-l-4 border-l-accent-action px-4 py-4">
      <p className="text-xs font-medium tracking-wide uppercase text-primary-bg/70 mb-2">
        Insight
      </p>

      {loading && (
        <div className="space-y-2 animate-pulse">
          <div className="h-3 w-full rounded bg-gray-200" />
          <div className="h-3 w-3/4 rounded bg-gray-200" />
        </div>
      )}

      {error && !loading && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      {!loading && !error && text && (
        <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
      )}

      {!loading && !error && !text && (
        <p className="text-sm text-gray-400">
          Not enough data yet for an insight. Keep going — patterns emerge with
          time.
        </p>
      )}
    </div>
  );
}
