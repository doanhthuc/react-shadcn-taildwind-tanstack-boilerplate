import type {
  AuthResult,
  AuthStrategyDefinition,
  PasskeyPayload,
  PasswordPayload,
  SsoPayload,
  Role,
} from '../types';

const now = () => Date.now();

function buildSession(email?: string, role: Role = 'admin'): AuthResult {
  return {
    session: {
      user: {
        id: crypto.randomUUID(),
        name: email ? email.split('@')[0] : 'Demo User',
        email,
        role,
      },
      accessToken: crypto.randomUUID(),
      expiresAt: now() + 1000 * 60 * 60,
    },
  };
}

export const passwordStrategy: AuthStrategyDefinition<'password'> = {
  id: 'password',
  label: 'Username / Email',
  description: 'Sign in with username or email + password.',
  authenticate: async (payload: PasswordPayload) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (!payload.identifier || !payload.password) {
      throw new Error('Missing credentials');
    }
    return buildSession(payload.identifier);
  },
};

export const ssoStrategy: AuthStrategyDefinition<'sso'> = {
  id: 'sso',
  label: 'Single Sign-On',
  description: 'Continue with your SSO provider.',
  authenticate: async (payload: SsoPayload) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (!payload.token) {
      throw new Error('Missing SSO token');
    }
    return buildSession('sso.user@company.com');
  },
};

export const passkeyStrategy: AuthStrategyDefinition<'passkey'> = {
  id: 'passkey',
  label: 'Passkey',
  description: 'Use device passkey to sign in.',
  authenticate: async (payload: PasskeyPayload) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (!payload.credentialId) {
      throw new Error('Missing credential');
    }
    return buildSession('passkey.user@secure.io');
  },
};
