import { useTranslation } from 'react-i18next';

export function SplashScreen() {
  const { t } = useTranslation('common');

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <span className="text-sm font-semibold">PD</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
            {t('app.name')}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            {t('app.loading')}
          </div>
        </div>
      </div>
    </div>
  );
}
