import { useAnalytics } from '@/hooks/useAnalytics';
import MetricCard, { MetricCardSkeleton } from './MetricCard';
import WeeklyChart from './WeeklyChart';
import BehavioralInsight from './BehavioralInsight';

export default function AnalyticsPage() {
  const { metrics, weeklyData, insight, loading, error, refresh } =
    useAnalytics();

  return (
    <main className="mx-auto max-w-lg px-4 pt-6 pb-12 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Progress</h2>
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="
            text-sm font-medium text-primary-bg hover:text-primary-bg/80
            transition-colors disabled:opacity-40
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded
            px-2 py-1
          "
        >
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {/* Error banner */}
      {error && !metrics && (
        <div role="alert" className="rounded-xl bg-red-50 border border-red-100 px-4 py-3">
          <p className="text-sm text-red-600 mb-2">{error}</p>
          <button
            type="button"
            onClick={refresh}
            className="text-sm font-medium text-red-700 underline hover:no-underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-3">
        {loading && !metrics ? (
          <>
            <MetricCardSkeleton />
            <MetricCardSkeleton />
            <MetricCardSkeleton />
            <MetricCardSkeleton />
          </>
        ) : metrics ? (
          <>
            <MetricCard label="Completion Rate" value={`${metrics.completionRate}%`} />
            <MetricCard label="Active Days" value={metrics.activeDays} />
            <MetricCard label="Top Category" value={metrics.topCategory} />
            <MetricCard label="Current Momentum" value={metrics.currentMomentum} />
          </>
        ) : null}
      </div>

      {/* Weekly chart */}
      <WeeklyChart data={weeklyData} loading={loading && weeklyData.length === 0} />

      {/* Behavioral insight */}
      <BehavioralInsight text={insight} loading={loading} error={error} />
    </main>
  );
}
