export type UserRole = 'PATIENT' | 'DOCTOR' | 'ADMIN';
export type AppointmentStatus = 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: UserRole;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface Hospital {
  id: string;
  name: string;
  city?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

export interface Speciality {
  id: string;
  name: string;
}

export interface Doctor {
  id: string;
  name: string;
  speciality: string;
  hospital: string;
}

export interface TimeSlot {
  slot: string;
  available: boolean;
}

export interface AppointmentRequest {
  hospital: string;
  speciality: string;
  doctor: string;
  date: string;
  timeSlot: string;
}

export interface AppointmentResponse {
  id: string;
  hospital: string;
  doctor: string;
  speciality: string;
  date: string;
  timeSlot: string;
  queueNumber: number;
  status: string;
}

export interface DashboardStats {
  totalAppointments: number;
  todayAppointments: number;
  activePatients: number;
  avgWaitTime: string;
}
