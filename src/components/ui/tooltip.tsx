import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';

import { cn } from '@/shared/utils';

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipPortal({ ...props }: TooltipPrimitive.Portal.Props) {
  return <TooltipPrimitive.Portal data-slot="tooltip-portal" {...props} />;
}

type TooltipContentProps = TooltipPrimitive.Popup.Props & {
  sideOffset?: number;
};

function TooltipContent({ className, sideOffset = 6, ...props }: TooltipContentProps) {
  return (
    <TooltipPortal>
      <TooltipPrimitive.Positioner sideOffset={sideOffset} className="z-50 outline-none">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            'bg-popover text-popover-foreground ring-foreground/10 rounded-md px-2.5 py-1.5 text-xs shadow-md ring-1 data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0',
            className
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPortal>
  );
}

function TooltipArrow({ className, ...props }: TooltipPrimitive.Arrow.Props) {
  return (
    <TooltipPrimitive.Arrow
      data-slot="tooltip-arrow"
      className={cn('fill-popover', className)}
      {...props}
    />
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipArrow };
