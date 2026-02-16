import { createQueryKeyFactory } from '@/shared/utils';

export const dashboardKeys = createQueryKeyFactory('dashboard', {
  summary: (range: '7d' | '30d') => [range] as const,
});
