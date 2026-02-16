import { create } from 'zustand';

import type { AuthResult, AuthSession } from '../types';
import { readSession, writeSession, clearSession } from '../utils/auth-storage.utils';
import { useRbacStore } from './rbac.store';

export type AuthState = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  signIn: (result: AuthResult) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: readSession(),
  isAuthenticated: Boolean(readSession()),
  signIn: (result) => {
    writeSession(result.session);
    set({ session: result.session, isAuthenticated: true });

    if (result.session.user.role) {
      useRbacStore.getState().setRole(result.session.user.role);
    }
  },
  signOut: () => {
    clearSession();
    set({ session: null, isAuthenticated: false });

    useRbacStore.getState().clearRole();
  },
}));

export function getAuthState() {
  return useAuthStore.getState();
}

export function initRbacFromSession() {
  const session = readSession();
  if (session?.user.role) {
    useRbacStore.getState().setRole(session.user.role);
  }
}
