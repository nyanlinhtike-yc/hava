import { useState, useCallback, useEffect } from 'react';
import { rpcGetMetrics, rpcGetWeeklyChart, rpcGetInsight } from '@/lib/analytics-rpc';
import type { Metrics, WeeklyDay } from '@/types';

export function useAnalytics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [weeklyData, setWeeklyData] = useState<WeeklyDay[]>([]);
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [m, w] = await Promise.all([
        rpcGetMetrics('user-001'),
        rpcGetWeeklyChart('user-001'),
      ]);
      setMetrics(m);
      setWeeklyData(w);

      // Insight depends on metrics + weeklyData
      const i = await rpcGetInsight('user-001', m, w);
      setInsight(i.text);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { metrics, weeklyData, insight, loading, error, refresh: fetchAll };
}
