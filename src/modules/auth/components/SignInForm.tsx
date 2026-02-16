import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { TFunction } from 'i18next';
import { z } from 'zod';
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui';
import { RHFFormProvider, RHFInput } from '@/shared/components';

export type SignInFormValues = {
  identifier: string;
  password: string;
};

const buildSignInSchema = (t: TFunction) =>
  z.object({
    identifier: z
      .string()
      .min(1, t('validation.identifierRequired'))
      .email(t('validation.identifierInvalid')),
    password: z
      .string()
      .min(1, t('validation.passwordRequired'))
      .min(6, t('validation.passwordMin', { count: 6 })),
  });

type SignInFormProps = {
  onSubmit: (values: SignInFormValues) => void | Promise<void>;
  isLoading?: boolean;
  defaultValues?: Partial<SignInFormValues>;
};

export function SignInForm({ onSubmit, isLoading = false, defaultValues }: SignInFormProps) {
  const { t } = useTranslation('auth');
  const signInSchema = useMemo(() => buildSignInSchema(t), [t]);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: '',
      password: '',
      ...defaultValues,
    },
  });

  return (
    <RHFFormProvider form={form} onSubmit={onSubmit} className="space-y-4">
      <RHFInput
        name="identifier"
        label={t('form.identifier.label')}
        placeholder={t('form.identifier.placeholder')}
      />

      <RHFInput
        name="password"
        label={t('form.password.label')}
        type="password"
        placeholder={t('form.password.placeholder')}
      />

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? t('form.signIn.loading') : t('form.signIn.button')}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t('form.signIn.switchLabel')}{' '}
        <Link to="/signup" className="text-primary underline-offset-4 hover:underline">
          {t('form.signIn.switchAction')}
        </Link>
      </p>
    </RHFFormProvider>
  );
}
