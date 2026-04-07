// Auth request interfaces
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  telefono: string;
  direccion: string;
  fecha_nacimiento: string;
}

// Auth response interfaces
export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    usuario?: {
      id: number;
      username: string;
      email: string;
      id_role: number;
      id_persona: number;
      Tbl_Roles?: {
        id: number;
        nombre: string;
      };
      Tbl_Persona?: {
        id: number;
        nombre: string;
        apellido_paterno: string;
        apellido_materno: string;
        telefono?: string | null;
        direccion?: string | null;
        fecha_nacimiento?: string | null;
      };
    };
    token?: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
