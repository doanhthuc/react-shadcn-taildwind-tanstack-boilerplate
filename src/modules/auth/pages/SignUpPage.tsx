import { useState } from 'react';

import { useNavigate } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { SignUpForm, type SignUpFormValues } from '../components';

const ease = [0.22, 1, 0.36, 1] as const;
const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};

export function SignUpPage() {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (values: SignUpFormValues) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual sign-up API call
      console.log('Sign up values:', values);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // After successful signup, navigate to login
      navigate({ to: '/signin' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="flex h-full items-center justify-center bg-background text-foreground"
      initial="hidden"
      animate="visible"
      variants={pageVariants}
    >
      <motion.div
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm"
        variants={cardVariants}
      >
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {t('signUp.kicker')}
          </p>
          <h1 className="text-3xl font-semibold">{t('signUp.title')}</h1>
          <p className="text-sm text-muted-foreground">{t('signUp.subtitle')}</p>
        </div>

        <div className="mt-6">
          <SignUpForm onSubmit={handleSignUp} isLoading={isLoading} />
        </div>
      </motion.div>
    </motion.div>
  );
}
