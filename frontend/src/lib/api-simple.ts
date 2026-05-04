const API_BASE_URL = 'http://localhost:5002';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

class ApiClient {
  async userLogin(data: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/user_login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Login failed');
    }

    return response.json();
  }

  async adminLogin(data: LoginRequest): Promise<LoginResponse> {
    console.log('Frontend API Call - adminLogin:', data);
    console.log('API URL:', `${API_BASE_URL}/admin_login`);
    
    const response = await fetch(`${API_BASE_URL}/admin_login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);

    if (!response.ok) {
      const error = await response.text();
      console.log('Error response:', error);
      throw new Error(error || 'Login failed');
    }

    const result = await response.json();
    console.log('Success response:', result);
    return result;
  }
}

export const api = new ApiClient();
