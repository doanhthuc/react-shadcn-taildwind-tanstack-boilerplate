import type { FieldPath, FieldValues } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  Textarea,
} from '@/components/ui';

import type { RHFFieldProps } from './types';

type RHFTextareaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = RHFFieldProps<TFieldValues, TName> &
  Omit<
    React.ComponentProps<typeof Textarea>,
    'name' | 'value' | 'onChange' | 'onBlur' | 'disabled'
  >;

function RHFTextarea<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  label,
  description,
  className,
  disabled,
  ...textareaProps
}: RHFTextareaProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const resolvedControl = control ?? formContext.control;

  return (
    <FormField
      control={resolvedControl}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <Textarea
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              {...field}
              {...textareaProps}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export { RHFTextarea };
export type { RHFTextareaProps };
