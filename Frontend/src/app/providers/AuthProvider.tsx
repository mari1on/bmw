import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '@/src/services/authService';
import { isPreviewModeEnabled } from '@/src/services/api/gatewayConfig';
import { registerAuthInterceptors } from '@/src/services/api/httpClient';
import {
  UserRole,
  type AuthUser,
  type LoginCredentials,
  type RegisterCustomerPayload,
} from '@/src/types/auth';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isPreviewSession: boolean;
  isLoading: boolean;
  loginWithGateway: (credentials: LoginCredentials) => Promise<AuthUser>;
  registerCustomer: (payload: RegisterCustomerPayload) => Promise<AuthUser>;
  enterPreviewSession: (role: UserRole) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const PREVIEW_PROFILES: Record<UserRole, AuthUser> = {
  [UserRole.CUSTOMER]: {
    id: 'usr-cust-01',
    email: 'lukas.weber@munich-capital.de',
    firstName: 'Lukas',
    lastName: 'Weber',
    role: UserRole.CUSTOMER,
    lastLoginAt: new Date().toISOString(),
  },
  [UserRole.ADMIN]: {
    id: 'usr-admin-01',
    email: 'admin@bmw-platform.example',
    firstName: 'Marcus',
    lastName: 'Vogt',
    role: UserRole.ADMIN,
    lastLoginAt: new Date().toISOString(),
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isPreviewSession, setIsPreviewSession] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const accessTokenRef = useRef<string | null>(null);

  const clearSession = useCallback(() => {
    accessTokenRef.current = null;
    setUser(null);
    setIsPreviewSession(false);
  }, []);

  useEffect(() => {
    registerAuthInterceptors(
      () => accessTokenRef.current,
      () => {
        clearSession();
      }
    );
  }, [clearSession]);

  const loginWithGateway = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      accessTokenRef.current = response.accessToken;
      setUser(response.user);
      setIsPreviewSession(false);
      return response.user;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerCustomer = useCallback(async (payload: RegisterCustomerPayload) => {
    setIsLoading(true);
    try {
      const preview = isPreviewModeEnabled();
      const response = await authService.register(payload);
      accessTokenRef.current = preview ? null : response.accessToken;
      setUser(response.user);
      setIsPreviewSession(preview);
      return response.user;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const enterPreviewSession = useCallback((role: UserRole) => {
    if (!isPreviewModeEnabled()) {
      throw new Error('Preview sessions are disabled outside development preview mode.');
    }
    accessTokenRef.current = null;
    setUser(PREVIEW_PROFILES[role]);
    setIsPreviewSession(true);
  }, []);

  const logout = useCallback(async () => {
    try {
      if (!isPreviewSession) {
        await authService.logout();
      }
    } finally {
      clearSession();
    }
  }, [clearSession, isPreviewSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === UserRole.ADMIN,
      isPreviewSession,
      isLoading,
      loginWithGateway,
      registerCustomer,
      enterPreviewSession,
      logout,
    }),
    [
      user,
      isPreviewSession,
      isLoading,
      loginWithGateway,
      registerCustomer,
      enterPreviewSession,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
