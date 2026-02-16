import { AlertTriangle, ChevronDown, Copy, Home, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Link, type ErrorComponentProps } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { buttonVariants } from '@/components/ui';
import { useCopyToClipboard } from '@/shared/hooks';

export function RouteErrorFallback({ error, info, reset }: ErrorComponentProps) {
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useTranslation('common');
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  const isDev = import.meta.env.DEV;

  const errorObj = error instanceof Error ? error : new Error(String(error));

  const errorReport = [
    `Error: ${errorObj.message}`,
    errorObj.stack ? `\nStack:\n${errorObj.stack}` : '',
    info?.componentStack ? `\nComponent Stack:\n${info.componentStack}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="flex w-full max-w-lg flex-col items-center gap-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
          <AlertTriangle className="h-8 w-8 text-destructive" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            {t('error.label')}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('error.title')}</h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t('error.routeMessage')}
          </p>
        </div>

        <div className="w-full rounded-xl border border-border/50 bg-muted/50 px-4 py-3 text-left">
          <p className="truncate font-mono text-xs text-muted-foreground">
            {errorObj.message || t('error.unknown')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={reset} className={buttonVariants({ variant: 'default' })}>
            <RefreshCw className="mr-2 h-4 w-4" />
            {t('error.tryAgain')}
          </button>
          <Link to="/" className={buttonVariants({ variant: 'outline' })}>
            <Home className="mr-2 h-4 w-4" />
            {t('error.backHome')}
          </Link>
        </div>

        {isDev && (
          <div className="w-full">
            <button
              onClick={() => setShowDetails((prev) => !prev)}
              className="mx-auto flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${showDetails ? 'rotate-180' : ''}`}
              />
              {showDetails ? t('error.hideDetails') : t('error.showDetails')}
            </button>

            {showDetails && (
              <div className="mt-3 w-full rounded-xl border border-border/50 bg-muted/30">
                <div className="flex items-center justify-between border-b border-border/50 px-4 py-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {t('error.detailsTitle')}
                  </span>
                  <button
                    onClick={() => copyToClipboard(errorReport)}
                    className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Copy className="h-3 w-3" />
                    {isCopied ? t('error.copied') : t('error.copy')}
                  </button>
                </div>
                <pre className="max-h-64 overflow-auto p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground">
                  {errorReport}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
