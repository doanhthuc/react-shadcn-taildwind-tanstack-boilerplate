import { useMemo, useState } from 'react';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button, toast } from '@/components/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { RevenueChart } from '@/modules/dashboard/components';
import { useDashboardSummary } from '@/modules/dashboard/hooks';
import { ShortcutScope, useShortcut } from '@/modules/shortcuts';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};
const sectionVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};
const gridVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
};

export function DashboardPage() {
  const { t } = useTranslation('dashboard');
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, isLoading } = useDashboardSummary(range);

  const ranges = useMemo(
    () => [
      { label: t('range.week'), value: '7d' as const },
      { label: t('range.month'), value: '30d' as const },
    ],
    [t]
  );

  const stats = useMemo(() => {
    const fallbackValue = t('stats.loading');
    return [
      {
        id: 'revenue',
        label: t('stats.revenue'),
        value: data ? `$${data.revenue.toLocaleString()}` : fallbackValue,
      },
      {
        id: 'activeUsers',
        label: t('stats.activeUsers'),
        value: data ? data.activeUsers.toLocaleString() : fallbackValue,
      },
      {
        id: 'churn',
        label: t('stats.churn'),
        value: data ? `${data.churnRate}%` : fallbackValue,
      },
    ];
  }, [data, t]);

  useShortcut({
    keys: 'mod+k',
    scope: 'dashboard',
    description: 'Show dashboard notification',
    handler: () => {
      toast.success(t('actions.toastTitle'), {
        description: t('actions.toastBody'),
      });
    },
  });

  useShortcut({
    keys: '?',
    scope: 'dashboard',
    description: 'Open release notes',
    handler: () => {
      setIsDialogOpen(true);
    },
  });

  return (
    <ShortcutScope name="dashboard">
      <motion.div className="space-y-6" initial="hidden" animate="visible" variants={pageVariants}>
        <motion.section
          className="rounded-2xl border border-border bg-card px-6 py-6 shadow-sm"
          variants={sectionVariants}
        >
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                {t('overview.kicker')}
              </p>
              <h1 className="text-3xl font-semibold">{t('overview.title')}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {ranges.map((item) => (
                <Button
                  key={item.value}
                  size="sm"
                  variant={item.value === range ? 'default' : 'outline'}
                  onClick={() => setRange(item.value)}
                >
                  {item.label}
                </Button>
              ))}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        toast.success(t('actions.toastTitle'), {
                          description: t('actions.toastBody'),
                        })
                      }
                    />
                  }
                >
                  {t('actions.notify')}
                </TooltipTrigger>
                <TooltipContent>
                  {t('actions.notifyTooltip')}
                  <TooltipArrow />
                </TooltipContent>
              </Tooltip>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <Tooltip>
                  <TooltipTrigger
                    render={<DialogTrigger render={<Button size="sm" variant="outline" />} />}
                  >
                    {t('actions.releaseNotes')}
                  </TooltipTrigger>
                  <TooltipContent>
                    {t('actions.releaseNotesTooltip')}
                    <TooltipArrow />
                  </TooltipContent>
                </Tooltip>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('actions.dialogTitle')}</DialogTitle>
                    <DialogDescription>{t('actions.dialogBody')}</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      {t('actions.dialogClose')}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </header>
        </motion.section>

        <motion.div className="grid gap-4 sm:grid-cols-3" variants={gridVariants}>
          {stats.map((stat) => (
            <motion.div key={stat.id} variants={cardVariants}>
              <Card>
                <CardHeader>
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle>{stat.value}</CardTitle>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={sectionVariants}>
          <Card>
            <CardHeader>
              <CardTitle>{t('chart.title')}</CardTitle>
              <CardDescription>{t('chart.subtitle')}</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading || !data ? (
                <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
                  {t('chart.loading')}
                </div>
              ) : (
                <RevenueChart series={data.series} />
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </ShortcutScope>
  );
}
