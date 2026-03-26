import { createContext } from 'react';

import type { AuthSession } from '@/features/auth/types/auth';

export type AuthContextValue = {
  isAuthenticated: boolean;
  isReady: boolean;
  logout: () => void;
  session: AuthSession | null;
  setSession: (session: AuthSession) => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
