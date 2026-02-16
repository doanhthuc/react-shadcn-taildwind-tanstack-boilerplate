import type { Control, FieldPath, FieldValues } from 'react-hook-form';

export interface RHFFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  /** Optional when the component is rendered inside a `<Form>` (`FormProvider`).
   *  If omitted, the component will use `useFormContext()` to get the control. */
  control?: Control<TFieldValues>;
  label?: string;
  description?: string;
  className?: string;
  disabled?: boolean;
}
