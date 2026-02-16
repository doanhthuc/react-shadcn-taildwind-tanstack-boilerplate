import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { TFunction } from 'i18next';
import { z } from 'zod';
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui';
import { RHFFormProvider, RHFInput, RHFCheckbox } from '@/shared/components';

export type SignUpFormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

const buildSignUpSchema = (t: TFunction) =>
  z
    .object({
      fullName: z
        .string()
        .min(1, t('validation.fullNameRequired'))
        .min(2, t('validation.fullNameMin', { count: 2 })),
      email: z.string().min(1, t('validation.emailRequired')).email(t('validation.emailInvalid')),
      password: z
        .string()
        .min(1, t('validation.passwordRequired'))
        .min(8, t('validation.passwordMin', { count: 8 }))
        .regex(/[A-Z]/, t('validation.passwordUppercase'))
        .regex(/[0-9]/, t('validation.passwordNumber')),
      confirmPassword: z.string().min(1, t('validation.confirmPasswordRequired')),
      acceptTerms: z.boolean().refine((val) => val === true, {
        message: t('validation.acceptTermsRequired'),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('validation.passwordsMismatch'),
      path: ['confirmPassword'],
    });

type SignUpFormProps = {
  onSubmit: (values: SignUpFormValues) => void | Promise<void>;
  isLoading?: boolean;
};

export function SignUpForm({ onSubmit, isLoading = false }: SignUpFormProps) {
  const { t } = useTranslation('auth');
  const signUpSchema = useMemo(() => buildSignUpSchema(t), [t]);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  return (
    <RHFFormProvider form={form} onSubmit={onSubmit} className="space-y-4">
      <RHFInput
        name="fullName"
        label={t('form.fullName.label')}
        placeholder={t('form.fullName.placeholder')}
      />

      <RHFInput
        name="email"
        label={t('form.email.label')}
        type="email"
        placeholder={t('form.email.placeholder')}
      />

      <RHFInput
        name="password"
        label={t('form.password.label')}
        type="password"
        placeholder={t('form.password.placeholder')}
      />

      <RHFInput
        name="confirmPassword"
        label={t('form.confirmPassword.label')}
        type="password"
        placeholder={t('form.confirmPassword.placeholder')}
      />

      <RHFCheckbox
        name="acceptTerms"
        label={t('form.acceptTerms.label')}
        description={t('form.acceptTerms.description')}
      />

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? t('form.signUp.loading') : t('form.signUp.button')}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t('form.signUp.switchLabel')}{' '}
        <Link to="/login" className="text-primary underline-offset-4 hover:underline">
          {t('form.signUp.switchAction')}
        </Link>
      </p>
    </RHFFormProvider>
  );
}
