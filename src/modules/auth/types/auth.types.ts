import type { Role } from './rbac.types';

export type AuthStrategy = 'password' | 'sso' | 'passkey';

export type AuthUser = {
  id: string;
  name: string;
  email?: string;
  role: Role;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
  expiresAt: number;
};

export type AuthResult = {
  session: AuthSession;
};

export type PasswordPayload = {
  identifier: string;
  password: string;
};

export type SsoPayload = {
  provider: 'google' | 'microsoft' | 'github';
  token: string;
};

export type PasskeyPayload = {
  credentialId: string;
  clientDataJSON: string;
  authenticatorData: string;
  signature: string;
};

export type AuthPayloadMap = {
  password: PasswordPayload;
  sso: SsoPayload;
  passkey: PasskeyPayload;
};

export type AuthStrategyDefinition<T extends AuthStrategy = AuthStrategy> = {
  id: T;
  label: string;
  description: string;
  authenticate: (payload: AuthPayloadMap[T]) => Promise<AuthResult>;
};
