import * as React from 'react';
import { X, ChevronDown, Check } from 'lucide-react';

import { cn } from '@/shared/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export interface MultiSelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  maxDisplayItems?: number;
}

function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = 'Select items...',
  disabled = false,
  className,
  maxDisplayItems = 3,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');

  const selected = value;

  const filteredOptions = React.useMemo(() => {
    if (!search) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase()));
  }, [options, search]);

  const handleToggle = (optionValue: string) => {
    const next = selected.includes(optionValue)
      ? selected.filter((v) => v !== optionValue)
      : [...selected, optionValue];
    onChange?.(next);
  };

  const handleRemove = (optionValue: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onChange?.(selected.filter((v) => v !== optionValue));
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onChange?.([]);
  };

  const selectedLabels = selected
    .map((v) => options.find((opt) => opt.value === v))
    .filter(Boolean) as MultiSelectOption[];

  const displayItems = selectedLabels.slice(0, maxDisplayItems);
  const remainingCount = selectedLabels.length - maxDisplayItems;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        render={
          <button
            type="button"
            data-slot="multi-select-trigger"
            className={cn(
              'border-input dark:bg-input/30 dark:hover:bg-input/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50',
              'flex min-h-9 w-full items-center justify-between gap-1.5 rounded-md border bg-transparent px-2.5 py-1.5 text-sm shadow-xs transition-[color,box-shadow] focus-visible:ring-3 outline-none disabled:cursor-not-allowed disabled:opacity-50',
              className
            )}
          />
        }
      >
        <div className="flex flex-1 flex-wrap items-center gap-1">
          {displayItems.length === 0 && (
            <span className="text-muted-foreground text-sm">{placeholder}</span>
          )}
          {displayItems.map((item) => (
            <span
              key={item.value}
              className="bg-secondary text-secondary-foreground inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium"
            >
              {item.label}
              <button
                type="button"
                className="hover:text-foreground text-muted-foreground rounded-sm outline-none"
                onClick={(e) => handleRemove(item.value, e)}
                aria-label={`Remove ${item.label}`}
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="text-muted-foreground text-xs">+{remainingCount} more</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {selected.length > 0 && (
            <button
              type="button"
              className="hover:text-foreground text-muted-foreground rounded-sm p-0.5 outline-none"
              onClick={handleClearAll}
              aria-label="Clear all"
            >
              <X className="size-3.5" />
            </button>
          )}
          <ChevronDown className="text-muted-foreground size-4 shrink-0" />
        </div>
      </PopoverTrigger>

      <PopoverContent className="w-(--anchor-width) p-0" align="start">
        {/* Search input */}
        <div className="border-b px-3 py-2">
          <input
            type="text"
            className="placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Options list */}
        <div className="max-h-60 overflow-y-auto p-1">
          {filteredOptions.length === 0 && (
            <div className="text-muted-foreground px-2 py-4 text-center text-sm">
              No results found.
            </div>
          )}
          {filteredOptions.map((option) => {
            const isSelected = selected.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                disabled={option.disabled}
                className={cn(
                  'flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none',
                  'hover:bg-accent hover:text-accent-foreground',
                  'disabled:pointer-events-none disabled:opacity-50',
                  isSelected && 'bg-accent/50'
                )}
                onClick={() => handleToggle(option.value)}
              >
                <div
                  className={cn(
                    'border-input flex size-4 shrink-0 items-center justify-center rounded-[4px] border shadow-xs',
                    isSelected && 'bg-primary border-primary text-primary-foreground'
                  )}
                >
                  {isSelected && <Check className="size-3" />}
                </div>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer with count */}
        {selected.length > 0 && (
          <div className="text-muted-foreground border-t px-3 py-2 text-xs">
            {selected.length} selected
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

export { MultiSelect };
