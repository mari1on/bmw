import { API_ENDPOINTS } from '@/src/services/api/endpoints';
import { isPreviewModeEnabled } from '@/src/services/api/gatewayConfig';
import { httpClient } from '@/src/services/api/httpClient';
import type {
  AuthTokenResponse,
  AuthUser,
  LoginCredentials,
} from '@/src/types/auth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthTokenResponse> {
    const response = await httpClient.post<AuthTokenResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    return response.data;
  },

  async logout(): Promise<void> {
    if (isPreviewModeEnabled()) {
      return;
    }
    await httpClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  async getCurrentUser(): Promise<AuthUser> {
    const response = await httpClient.get<AuthUser>(API_ENDPOINTS.AUTH.CURRENT_USER);
    return response.data;
  },
};
