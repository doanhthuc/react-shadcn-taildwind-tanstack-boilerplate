import { useQuery } from '@tanstack/react-query';

import { fetchDashboardSummary } from '../services';
import { dashboardKeys } from '../constants/dashboard-keys';

export function useDashboardSummary(range: '7d' | '30d') {
  return useQuery({
    queryKey: dashboardKeys.summary(range),
    queryFn: () => fetchDashboardSummary({ range }),
  });
}
