import type { FieldPath, FieldValues } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  RadioGroup,
  RadioGroupItem,
  Label,
} from '@/components/ui';

import type { RHFFieldProps } from './types';

interface RHFRadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

type RHFRadioGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = RHFFieldProps<TFieldValues, TName> & {
  options: RHFRadioOption[];
  orientation?: 'vertical' | 'horizontal';
};

function RHFRadioGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  label,
  description,
  className,
  disabled,
  options,
  orientation = 'vertical',
}: RHFRadioGroupProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const resolvedControl = control ?? formContext.control;

  return (
    <FormField
      control={resolvedControl}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              disabled={disabled}
              className={orientation === 'horizontal' ? 'flex flex-row gap-4' : undefined}
            >
              {options.map((option) => (
                <div key={option.value} className="flex items-center gap-3">
                  <RadioGroupItem
                    value={option.value}
                    id={`${name}-${option.value}`}
                    disabled={option.disabled}
                  />
                  <Label htmlFor={`${name}-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export { RHFRadioGroup };
export type { RHFRadioGroupProps, RHFRadioOption };
