import type { FieldValues, UseFormReturn, SubmitHandler } from 'react-hook-form';

import { Form } from '@/components/ui';

interface RHFFormProviderProps<TFieldValues extends FieldValues = FieldValues> {
  form: UseFormReturn<TFieldValues>;
  onSubmit: SubmitHandler<TFieldValues>;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

function RHFFormProvider<TFieldValues extends FieldValues = FieldValues>({
  form,
  onSubmit,
  children,
  className,
  id,
}: RHFFormProviderProps<TFieldValues>) {
  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit(onSubmit)} className={className} noValidate>
        {children}
      </form>
    </Form>
  );
}

export { RHFFormProvider };
export type { RHFFormProviderProps };
