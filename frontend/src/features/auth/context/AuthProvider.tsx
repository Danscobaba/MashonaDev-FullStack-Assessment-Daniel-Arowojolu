import { useCallback, useEffect, useState, type PropsWithChildren } from 'react';

import { getAuthenticatedUser } from '@/features/auth/api/authApi';
import {
  clearStoredAuthSession,
  getStoredAuthSession,
  setStoredAuthSession,
} from '@/features/auth/utils/authStorage';

import { AuthContext } from './authContext';

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [session, setSessionState] = useState(() => getStoredAuthSession());
  const [isReady, setIsReady] = useState(() => !getStoredAuthSession()?.token);

  const setSession = useCallback((nextSession: NonNullable<typeof session>) => {
    setStoredAuthSession(nextSession);
    setSessionState(nextSession);
  }, []);

  const logout = useCallback(() => {
    clearStoredAuthSession();
    setSessionState(null);
  }, []);

  useEffect(() => {
    const storedSession = getStoredAuthSession();

    if (!storedSession?.token) {
      return;
    }

    let isMounted = true;

    const restoreSession = async () => {
      try {
        const user = await getAuthenticatedUser();

        if (!isMounted) {
          return;
        }

        const verifiedSession = {
          token: storedSession.token,
          user,
        };

        setStoredAuthSession(verifiedSession);
        setSessionState(verifiedSession);
      } catch {
        if (!isMounted) {
          return;
        }

        clearStoredAuthSession();
        setSessionState(null);
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    };

    void restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(session?.token),
        isReady,
        logout,
        session,
        setSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
