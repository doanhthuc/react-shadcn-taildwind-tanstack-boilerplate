import { ShieldX } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

import { Button } from '@/components';

type AccessDeniedProps = {
  title?: string;
  message?: string;
};

export function AccessDenied({
  title = 'Access Denied',
  message = 'You do not have permission to view this page. Contact your administrator if you believe this is an error.',
}: AccessDeniedProps) {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
        <ShieldX className="h-10 w-10 text-destructive" />
      </div>

      <div className="max-w-md space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => navigate({ to: '/' })}>
          Go to Dashboard
        </Button>
        <Button variant="ghost" onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    </div>
  );
}
