import { createFileRoute } from '@tanstack/react-router';

import { SignInPage } from '@/modules/auth';
export const Route = createFileRoute('/_public/signin')({
  component: SignInPage,
});
