import { useState } from 'react';

import { useNavigate } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Facebook, Fingerprint, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui';
import { useAuthStore } from '../stores';
import { SignInForm, type SignInFormValues } from '../components';
import { authenticateWith } from '../utils';

const ssoPlaceholder = {
  provider: 'google' as const,
  token: 'demo-token',
};

const passkeyPlaceholder = {
  credentialId: 'demo-passkey',
  clientDataJSON: 'client-json',
  authenticatorData: 'auth-data',
  signature: 'signature',
};

const ease = [0.22, 1, 0.36, 1] as const;
const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};
const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease } },
};

export function SignInPage() {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const signIn = useAuthStore((state) => state.signIn);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handlePasswordSignIn = async (values: SignInFormValues) => {
    setIsLoading('password');
    try {
      const result = await authenticateWith('password', {
        identifier: values.identifier,
        password: values.password,
      });
      signIn(result);
      navigate({ to: '/' });
    } finally {
      setIsLoading(null);
    }
  };

  const handleSso = async () => {
    setIsLoading('sso');
    try {
      const result = await authenticateWith('sso', ssoPlaceholder);
      signIn(result);
      navigate({ to: '/' });
    } finally {
      setIsLoading(null);
    }
  };

  const handlePasskey = async () => {
    setIsLoading('passkey');
    try {
      const result = await authenticateWith('passkey', passkeyPlaceholder);
      signIn(result);
      navigate({ to: '/' });
    } finally {
      setIsLoading(null);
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
            {t('signIn.kicker')}
          </p>
          <h1 className="text-3xl font-semibold">{t('signIn.title')}</h1>
          <p className="text-sm text-muted-foreground">{t('signIn.subtitle')}</p>
        </div>

        <div className="mt-6">
          <SignInForm onSubmit={handlePasswordSignIn} isLoading={isLoading === 'password'} />
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          {t('signIn.orContinue')}
          <span className="h-px flex-1 bg-border" />
        </div>

        <motion.div className="space-y-3" variants={listVariants}>
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={handleSso}
              disabled={isLoading !== null}
            >
              <Globe className="h-4 w-4" />
              {t('signIn.sso.google')}
            </Button>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={handleSso}
              disabled={isLoading !== null}
            >
              <Facebook className="h-4 w-4" />
              {t('signIn.sso.facebook')}
            </Button>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={handlePasskey}
              disabled={isLoading !== null}
            >
              <Fingerprint className="h-4 w-4" />
              {t('signIn.sso.passkey')}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
