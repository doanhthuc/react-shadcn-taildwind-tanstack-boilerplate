import ReactECharts from 'echarts-for-react';

import type { DashboardSummary } from '../services';

const chartPalette = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
];

export function RevenueChart({ series }: { series: DashboardSummary['series'] }) {
  const option = {
    color: chartPalette,
    tooltip: {
      trigger: 'axis',
    },
    grid: {
      left: 0,
      right: 0,
      top: 16,
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: series.map((item) => item.label),
      axisLine: { lineStyle: { color: 'var(--color-border)' } },
      axisLabel: { color: 'var(--color-muted-foreground)' },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'var(--color-border)' } },
      axisLabel: { color: 'var(--color-muted-foreground)' },
    },
    series: [
      {
        data: series.map((item) => item.value),
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 3 },
        areaStyle: {
          opacity: 0.08,
        },
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 280 }} />;
}
