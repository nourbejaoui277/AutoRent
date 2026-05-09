export interface User {
  id?: number;
  full_name: string;
  email: string;
  role: 'admin' | 'client';
  phone?: string;
  address?: string;
  license_number?: string;
  created_at?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
  license_number?: string;
}