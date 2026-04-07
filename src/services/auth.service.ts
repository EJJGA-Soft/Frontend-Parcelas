import { API_CONFIG } from "../config/api.config";
import { isMockEnabled } from "./mock-config";
import { mockLoginUser, mockRegisterUser } from "./mock-services";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  ApiErrorResponse,
} from "../types/auth.types";

// Interfaces para las peticiones
export type { LoginRequest, RegisterRequest, AuthResponse, ApiErrorResponse };

/**
 * Servicio para iniciar sesión
 */
export const loginUser = async (
  credentials: LoginRequest,
): Promise<AuthResponse> => {
  // Usar mock si está habilitado
  if (isMockEnabled()) {
    return mockLoginUser(credentials);
  }

  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Error en el servidor");
    }

    return data;
  } catch (error) {
    console.error("Error en login:", error);
    throw error;
  }
};

/**
 * Servicio para registrar un nuevo usuario
 */
export const registerUser = async (
  userData: RegisterRequest,
): Promise<AuthResponse> => {
  // Usar mock si está habilitado
  if (isMockEnabled()) {
    return mockRegisterUser(userData);
  }

  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REGISTER}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Error en el servidor");
    }

    return data;
  } catch (error) {
    console.error("Error en registro:", error);
    throw error;
  }
};

/**
 * Servicio para verificar el token
 */
export const verifyToken = async (token: string): Promise<AuthResponse> => {
  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.VERIFY_TOKEN}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Token inválido");
    }

    return data;
  } catch (error) {
    console.error("Error al verificar token:", error);
    throw error;
  }
};

/**
 * Servicio para cerrar sesión
 */
export const logoutUser = async (token: string): Promise<void> => {
  try {
    await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGOUT}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error en logout:", error);
    // No lanzamos error aquí porque el logout local debe funcionar aunque falle el servidor
  }
};
