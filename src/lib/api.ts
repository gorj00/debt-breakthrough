const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  userId: number;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  subscriptionType: 'FREE' | 'PLUS' | 'PRO';
  ssoType?: 'GOOGLE' | 'FACEBOOK' | 'X_TWITTER';
}

class ApiService {
  // Token getters - read from localStorage for persistence
  private getAuthToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  /**
   * Initiates Google OAuth login with the specified tier and billing period
   */
  initiateGoogleLogin(tier: 'FREE' | 'PLUS' | 'PRO', period: 'MONTH' | 'YEAR' = 'MONTH'): void {
    window.location.href = `${API_BASE_URL}/api/auth/login/google?tier=${tier}&period=${period}`;
  }

  /**
   * Refreshes the access token using the refresh token
   */
  async refreshAccessToken(): Promise<TokenResponse | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ refreshToken }),
      });

      if (!response.ok) {
        return null;
      }

      const data: TokenResponse = await response.json();
      this.setTokens(data.accessToken, data.refreshToken);
      return data;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      return null;
    }
  }

  /**
   * Gets the current user information
   */
  async getCurrentUser(): Promise<User | null> {
    const token = this.getAuthToken();
    if (!token) {
      return null;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Try to refresh token
          const refreshed = await this.refreshAccessToken();
          if (refreshed) {
            // Retry with new token
            const retryResponse = await fetch(`${API_BASE_URL}/api/auth/me`, {
              headers: {
                'Authorization': `Bearer ${refreshed.accessToken}`,
              },
            });
            if (retryResponse.ok) {
              return await retryResponse.json();
            }
          }
          this.clearTokens();
        }
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  /**
   * Logs out the user by revoking the refresh token
   */
  async logout(): Promise<void> {
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      try {
        await fetch(`${API_BASE_URL}/api/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({ refreshToken }),
        });
      } catch (error) {
        console.error('Failed to logout:', error);
      }
    }
    this.clearTokens();
  }

  /**
   * Stores tokens in localStorage for persistence across page refreshes
   * Note: This is the standard approach for JWT tokens in SPAs
   */
  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  /**
   * Clears tokens from localStorage
   */
  clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  /**
   * Checks if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }
}

export const apiService = new ApiService();

