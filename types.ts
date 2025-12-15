export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  designation?: string;
  department?: string;
  isActive: boolean;
  hourlyRate?: number; // For salary calc
  photoUrl?: string;
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  LATE = 'LATE',
  ABSENT = 'ABSENT',
  CHECKED_OUT = 'CHECKED_OUT',
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  userName: string;
  date: string; // ISO Date YYYY-MM-DD
  checkInTime: string; // ISO String
  checkOutTime?: string; // ISO String
  checkInPhoto?: string; // Base64 or URL
  checkOutPhoto?: string; // Base64 or URL
  status: AttendanceStatus;
  deviceInfo: string;
  location?: string;
  notes?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
