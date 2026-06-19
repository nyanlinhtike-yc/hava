import type { WeeklyDay } from '@/types';

interface WeeklyChartProps {
  data: WeeklyDay[];
  loading?: boolean;
}

const DAY_ABBREVIATIONS: Record<string, string> = {
  Mon: 'M',
  Tue: 'T',
  Wed: 'W',
  Thu: 'T',
  Fri: 'F',
  Sat: 'S',
  Sun: 'S',
};

const CHART_WIDTH = 320;
const CHART_HEIGHT = 180;
const PADDING = { top: 12, right: 8, bottom: 24, left: 8 };
const PLOT_WIDTH = CHART_WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = CHART_HEIGHT - PADDING.top - PADDING.bottom;

function Bar({
  x,
  y,
  width,
  height,
  label,
  count,
  loading,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  count: number;
  loading?: boolean;
}) {
  return (
    <g>
      {loading ? (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={3}
          className="fill-gray-200 animate-pulse"
        />
      ) : (
        <rect
          x={x}
          y={y}
          width={width}
          height={Math.max(height, 3)}
          rx={3}
          className="fill-accent-action transition-all duration-500 ease-out"
          style={{ fill: 'var(--accent-action)' }}
        >
          <title>
            {label}: {count} habit{count !== 1 ? 's' : ''}
          </title>
        </rect>
      )}
      <text
        x={x + width / 2}
        y={CHART_HEIGHT - PADDING.bottom + 16}
        textAnchor="middle"
        className="fill-gray-400 text-[10px]"
        aria-hidden
      >
        {DAY_ABBREVIATIONS[label] ?? label}
      </text>
    </g>
  );
}

export default function WeeklyChart({ data, loading }: WeeklyChartProps) {
  const isEmpty = !loading && data.length > 0 && data.every((d) => d.count === 0);
  const maxCount = data.reduce((max, d) => Math.max(max, d.count), 1);
  const barCount = data.length || 7;
  const barWidth = Math.floor(PLOT_WIDTH / barCount) - 4;
  const gap = 4;

  if (isEmpty) {
    return (
      <div className="rounded-xl bg-white border border-gray-100 px-4 py-8 text-center">
        <p className="text-sm text-gray-400">
          No habit completions logged this week — that&apos;s okay. Start when you&apos;re
          ready.
        </p>
      </div>
    );
  }

  // Loading fallback — generate 7 placeholder bars
  const displayData = loading ? Array.from({ length: 7 }, (_, i) => ({ day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], count: 0 })) : data;

  return (
    <div className="rounded-xl bg-white border border-gray-100 px-2 py-4">
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        width="100%"
        height="auto"
        role="img"
        aria-label={
          loading
            ? 'Weekly habit chart loading'
            : 'Weekly habit completion chart'
        }
      >
        <title>Weekly Habit Completions</title>
        <desc>
          Bar chart showing habit completions for each day of the current week.
        </desc>

        {/* Baseline */}
        <line
          x1={PADDING.left}
          y1={CHART_HEIGHT - PADDING.bottom}
          x2={CHART_WIDTH - PADDING.right}
          y2={CHART_HEIGHT - PADDING.bottom}
          stroke="#e5e7eb"
          strokeWidth={1}
        />

        {/* Bars */}
        {displayData.map((d, i) => {
          const barHeight =
            maxCount > 0 ? (d.count / maxCount) * PLOT_HEIGHT : 0;
          const x = PADDING.left + i * (barWidth + gap);
          const y = CHART_HEIGHT - PADDING.bottom - barHeight;

          return (
            <Bar
              key={d.day}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              label={d.day}
              count={d.count}
              loading={loading}
            />
          );
        })}
      </svg>
    </div>
  );
}
