import { Toaster as SonnerToaster, toast } from 'sonner';

function Toaster() {
  return (
    <SonnerToaster
      richColors
      closeButton
      position="top-right"
      toastOptions={{
        classNames: {
          toast: 'bg-card text-foreground border border-border shadow-lg',
          title: 'text-sm font-semibold',
          description: 'text-xs text-muted-foreground',
          actionButton: 'bg-primary text-primary-foreground',
          cancelButton: 'bg-muted text-muted-foreground',
        },
      }}
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export { Toaster, toast };
