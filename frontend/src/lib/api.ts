// Centralized API helper for backend communication
// This file provides typed API calls without modifying existing components

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5002';

console.log('API Base URL:', API_BASE_URL);

// Types matching your backend structure
export type UserRole = 'PATIENT' | 'DOCTOR' | 'ADMIN';

export interface LoginRequest {
  email: string;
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

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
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

export interface BloodStock {
  hospital: string;
  bloodGroup: string;
  unitsAvailable: number;
  lastUpdated: string;
  warning: boolean;
}

export interface Ambulance {
  id: string;
  hospital: string;
  driverName: string;
  phone: string;
  status: 'AVAILABLE' | 'BUSY';
  location: string;
  createdAt: string;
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

// API helper class with auth token handling
class ApiClient {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('auth_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    console.log('API Request:', `${API_BASE_URL}${endpoint}`, options);
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
        ...options.headers,
      },
    });

    console.log('API Response:', response.status, response.statusText);

    if (!response.ok) {
      const error = await response.text();
      console.error('API Error:', error);
      throw new Error(error || `Request failed with status ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async userLogin(data: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/user_login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async adminLogin(data: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/admin_login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async userRegister(data: RegisterRequest): Promise<{ message: string }> {
    return this.request<{ message: string }>('/user_register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Hospital & Doctor endpoints
  async getHospitals(): Promise<Hospital[]> {
    return this.request<Hospital[]>('/get-hospitals');
  }

  async getSpecialities(): Promise<Speciality[]> {
    return this.request<Speciality[]>('/get-specialities');
  }

  async getDoctors(hospitalId?: string, hospital?: string, speciality?: string): Promise<Doctor[]> {
    let url = '/get-doctors?';
    
    if (hospitalId) {
      url += `hospitalId=${encodeURIComponent(hospitalId)}`;
    } else if (hospital) {
      url += `hospital=${encodeURIComponent(hospital)}`;
    }
    
    if (speciality) {
      url += `&speciality=${encodeURIComponent(speciality)}`;
    }
    
    return this.request<Doctor[]>(url);
  }

  async getTimeSlots(doctor: string, date: string): Promise<TimeSlot[]> {
    return this.request<TimeSlot[]>(
      `/get-slots?doctor=${encodeURIComponent(doctor)}&date=${encodeURIComponent(date)}`
    );
  }

  // Appointment endpoints
  async createAppointment(data: AppointmentRequest): Promise<AppointmentResponse> {
    return this.request<AppointmentResponse>('/appointment', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUserAppointments(): Promise<AppointmentResponse[]> {
    return this.request<AppointmentResponse[]>('/user_app');
  }

  // Admin endpoints
  async getAdminDashboard(): Promise<{
    appointments: AppointmentResponse[];
    stats: DashboardStats;
  }> {
    return this.request<{ appointments: AppointmentResponse[]; stats: DashboardStats }>('/admin/');
  }

  async updateAppointmentStatus(
    appointmentId: string,
    status: string
  ): Promise<AppointmentResponse> {
    return this.request<AppointmentResponse>(`/admin/appointment/${appointmentId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Doctor endpoints
  async getDoctorDashboard(): Promise<{
    appointments: AppointmentResponse[];
    stats: DashboardStats;
  }> {
    return this.request<{ appointments: AppointmentResponse[]; stats: DashboardStats }>('/doctor/');
  }

  // Blood Bank endpoints
  async getBloodStock(bloodGroup?: string): Promise<BloodStock[]> {
    const url = bloodGroup ? `/blood-stock?bloodGroup=${bloodGroup}` : '/blood-stock';
    return this.request<BloodStock[]>(url);
  }

  async updateBloodStock(hospitalId: string, bloodGroup: string, unitsAvailable: number): Promise<{ message: string; data: any }> {
    return this.request<{ message: string; data: any }>('/update-blood', {
      method: 'POST',
      body: JSON.stringify({ hospitalId, bloodGroup, unitsAvailable }),
    });
  }

  // Ambulance endpoints
  async getAmbulances(status?: string, hospitalId?: string): Promise<Ambulance[]> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (hospitalId) params.append('hospitalId', hospitalId);
    const url = params.toString() ? `/ambulances?${params.toString()}` : '/ambulances';
    return this.request<Ambulance[]>(url);
  }

  async requestAmbulance(hospitalId: string): Promise<{ message: string; data: any }> {
    return this.request<{ message: string; data: any }>('/request-ambulance', {
      method: 'POST',
      body: JSON.stringify({ hospitalId }),
    });
  }

  async updateAmbulanceStatus(id: string, status: string): Promise<{ message: string; data: any }> {
    return this.request<{ message: string; data: any }>(`/ambulance/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Location-based endpoints
  async getNearestHospitals(lat: number, lng: number): Promise<{ userLocation: { lat: number; lng: number }; hospitals: any[] }> {
    return this.request<{ userLocation: { lat: number; lng: number }; hospitals: any[] }>(`/nearest-hospitals?lat=${lat}&lng=${lng}`);
  }

  async getHospitalCoordinates(): Promise<any[]> {
    return this.request<any[]>('/hospital-coordinates');
  }
}

export const api = new ApiClient();
