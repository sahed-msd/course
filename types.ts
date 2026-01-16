
export enum UserRole {
  ADMIN = 'ADMIN',
  VIEWER = 'VIEWER'
}

export enum UserStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  BANNED = 'BANNED'
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  activeSessions: number;
  lastLogin: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  driveId: string; // Internal reference, never exposed directly as URL
  description: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
}
