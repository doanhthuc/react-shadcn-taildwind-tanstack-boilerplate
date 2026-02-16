import { API_BASE_URL, API_ENDPOINTS, httpClient } from '@/shared/constants';

export type DashboardSummary = {
  revenue: number;
  activeUsers: number;
  churnRate: number;
  series: Array<{ label: string; value: number }>;
};

const mockSummary: DashboardSummary = {
  revenue: 423_500,
  activeUsers: 12840,
  churnRate: 2.4,
  series: [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 200 },
    { label: 'Wed', value: 150 },
    { label: 'Thu', value: 280 },
    { label: 'Fri', value: 260 },
    { label: 'Sat', value: 300 },
    { label: 'Sun', value: 220 },
  ],
};

export async function fetchDashboardSummary(params: { range: '7d' | '30d' }) {
  if (!API_BASE_URL) {
    return mockSummary;
  }

  const response = await httpClient.get<DashboardSummary>(API_ENDPOINTS.dashboardSummary, {
    params,
  });

  return response.data;
}
