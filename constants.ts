import { User, UserRole } from './types';

export const APP_NAME = "Everest Academy";
export const SCHOOL_LOGO = "https://picsum.photos/id/42/100/100"; // Placeholder logo

// Mock Initial Data for immediate usability
export const INITIAL_ADMIN: User = {
  id: 'admin-001',
  name: 'Principal Admin',
  email: 'admin@everest.edu',
  role: UserRole.ADMIN,
  isActive: true,
  designation: 'Principal'
};

export const INITIAL_STAFF: User[] = [
  {
    id: 'staff-001',
    name: 'John Doe',
    email: 'staff@everest.edu',
    role: UserRole.STAFF,
    isActive: true,
    designation: 'Senior Teacher',
    department: 'Science',
    hourlyRate: 25
  },
  {
    id: 'staff-002',
    name: 'Sarah Smith',
    email: 'sarah@everest.edu',
    role: UserRole.STAFF,
    isActive: true,
    designation: 'Assistant Teacher',
    department: 'Math',
    hourlyRate: 20
  }
];

export const LATE_THRESHOLD_HOUR = 9; // 9 AM
export const LATE_THRESHOLD_MINUTE = 15; // 9:15 AM
