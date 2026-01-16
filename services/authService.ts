
import { User, UserRole, UserStatus, AuthState } from '../types';

const MOCK_ADMIN: User = {
  id: 'admin_1',
  email: 'admin@test.com',
  role: UserRole.ADMIN,
  status: UserStatus.APPROVED,
  activeSessions: 1,
  lastLogin: new Date().toISOString()
};

const MOCK_USER: User = {
  id: 'user_1',
  email: 'user@test.com',
  role: UserRole.VIEWER,
  status: UserStatus.APPROVED,
  activeSessions: 1,
  lastLogin: new Date().toISOString()
};

export const authService = {
  login: async (email: string, password: string): Promise<AuthState> => {
    // Simulate API latency
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === 'admin@test.com' && password === 'admin123') {
      const token = 'mock_jwt_admin_token';
      localStorage.setItem('user', JSON.stringify(MOCK_ADMIN));
      return { user: MOCK_ADMIN, token };
    }

    if (email === 'user@test.com' && password === 'user123') {
      const token = 'mock_jwt_user_token';
      localStorage.setItem('user', JSON.stringify(MOCK_USER));
      return { user: MOCK_USER, token };
    }

    throw new Error('Invalid email or password');
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    return JSON.parse(userStr);
  }
};
