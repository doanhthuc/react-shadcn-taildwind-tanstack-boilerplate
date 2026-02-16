import { useEffect, useMemo, useState } from 'react';
import { debounce } from 'lodash-es';

import { Input } from '@/components/ui';

const DEFAULT_DEBOUNCE_MS = 300;

export type DebouncedInputProps = Omit<
  React.ComponentProps<typeof Input>,
  'value' | 'defaultValue' | 'onChange'
> & {
  value?: string;
  defaultValue?: string;
  onDebouncedChange?: (value: string) => void;
  onValueChange?: (value: string) => void;
  debounceMs?: number;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

export function DebouncedInput({
  value,
  defaultValue = '',
  onDebouncedChange,
  onValueChange,
  debounceMs = DEFAULT_DEBOUNCE_MS,
  onChange,
  ...inputProps
}: DebouncedInputProps) {
  const [internalValue, setInternalValue] = useState(value ?? defaultValue);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== undefined && value !== prevValue) {
    setInternalValue(value);
    setPrevValue(value);
  }

  const debouncedChange = useMemo(() => {
    if (!onDebouncedChange) return null;
    return debounce((nextValue: string) => {
      onDebouncedChange(nextValue);
    }, debounceMs);
  }, [debounceMs, onDebouncedChange]);

  useEffect(() => {
    return () => {
      debouncedChange?.cancel();
    };
  }, [debouncedChange]);

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    const nextValue = event.target.value;
    setInternalValue(nextValue);
    onValueChange?.(nextValue);
    debouncedChange?.(nextValue);
    onChange?.(event);
  };

  return <Input {...inputProps} value={internalValue} onChange={handleChange} />;
}
