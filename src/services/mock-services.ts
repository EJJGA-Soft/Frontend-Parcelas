import {
  MOCK_USUARIOS,
  MOCK_PARCELAS,
  MOCK_ROLES,
  MOCK_PERSONAS,
  MOCK_LOGS,
  MOCK_SENSORS,
} from "./mock-data";
import type { Usuario, Parcela, Rol, Persona } from "../types";
import type { LogEntry } from "./logs.service";
import type { SensorData } from "./sensors.service";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/auth.types";

// ============================================
// AUTH SERVICE MOCKS
// ============================================

// Simulación de delay de red
const simulateNetworkDelay = () =>
  new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 200));

export const mockLoginUser = async (
  credentials: LoginRequest,
): Promise<AuthResponse> => {
  await simulateNetworkDelay();

  // Encontrar usuario con email
  const usuario = MOCK_USUARIOS.find((u) => u.email === credentials.email);

  if (!usuario) {
    return {
      success: false,
      message: "Credenciales inválidas",
    };
  }

  // Mock token
  const token = "mock_jwt_token_" + Math.random().toString(36).substring(2, 15);

  return {
    success: true,
    message: "Login exitoso",
    data: {
      usuario,
      token,
    },
  };
};

export const mockRegisterUser = async (
  userData: RegisterRequest,
): Promise<AuthResponse> => {
  await simulateNetworkDelay();

  // Verificar si el email ya existe
  if (MOCK_USUARIOS.some((u) => u.email === userData.email)) {
    return {
      success: false,
      message: "El email ya está registrado",
    };
  }

  // Crear nueva persona
  const newPersona: Persona = {
    id: Math.max(...MOCK_PERSONAS.map((p) => p.id)) + 1,
    nombre: userData.nombre,
    apellido_paterno: userData.apellido_paterno,
    apellido_materno: userData.apellido_materno,
    telefono: userData.telefono,
    direccion: userData.direccion,
    fecha_nacimiento: userData.fecha_nacimiento,
    borrado: false,
    fecha_creacion: new Date().toISOString(),
  };

  // Crear nuevo usuario
  const newUsuario: Usuario = {
    id: Math.max(...MOCK_USUARIOS.map((u) => u.id)) + 1,
    username: userData.username,
    email: userData.email,
    id_role: 2, // Usuario por defecto
    id_persona: newPersona.id,
    borrado: false,
    fecha_creacion: new Date().toISOString(),
    Tbl_Roles: MOCK_ROLES[1],
    Tbl_Persona: newPersona,
  };

  MOCK_USUARIOS.push(newUsuario);
  MOCK_PERSONAS.push(newPersona);

  const token = "mock_jwt_token_" + Math.random().toString(36).substring(2, 15);

  return {
    success: true,
    message: "Usuario registrado exitosamente",
    data: {
      usuario: newUsuario,
      token,
    },
  };
};

// ============================================
// USUARIOS SERVICE MOCKS
// ============================================

export const mockGetAllUsuarios = async (): Promise<Usuario[]> => {
  await simulateNetworkDelay();
  return MOCK_USUARIOS.filter((u) => !u.borrado);
};

export const mockGetUsuarioById = async (id: number): Promise<Usuario> => {
  await simulateNetworkDelay();
  const usuario = MOCK_USUARIOS.find((u) => u.id === id && !u.borrado);
  if (!usuario) throw new Error("Usuario no encontrado");
  return usuario;
};

export const mockCreateUsuario = async (usuarioData: {
  username: string;
  password: string;
  email: string;
  id_role: number;
  id_persona: number;
}): Promise<Usuario> => {
  await simulateNetworkDelay();

  const newId = Math.max(...MOCK_USUARIOS.map((u) => u.id), 0) + 1;
  const newUsuario: Usuario = {
    id: newId,
    ...usuarioData,
    borrado: false,
    fecha_creacion: new Date().toISOString(),
    Tbl_Roles: MOCK_ROLES.find((r) => r.id === usuarioData.id_role),
    Tbl_Persona: MOCK_PERSONAS.find((p) => p.id === usuarioData.id_persona),
  };

  MOCK_USUARIOS.push(newUsuario);
  return newUsuario;
};

export const mockUpdateUsuario = async (
  id: number,
  usuarioData: Partial<Omit<Usuario, "id" | "borrado" | "fecha_creacion">>,
): Promise<Usuario> => {
  await simulateNetworkDelay();

  const usuario = MOCK_USUARIOS.find((u) => u.id === id);
  if (!usuario) throw new Error("Usuario no encontrado");

  Object.assign(usuario, usuarioData);
  return usuario;
};

export const mockDeleteUsuario = async (id: number): Promise<Usuario> => {
  await simulateNetworkDelay();

  const usuario = MOCK_USUARIOS.find((u) => u.id === id);
  if (!usuario) throw new Error("Usuario no encontrado");

  usuario.borrado = true;
  return usuario;
};

// ============================================
// PARCELAS SERVICE MOCKS
// ============================================

export const mockGetAllParcelas = async (): Promise<Parcela[]> => {
  await simulateNetworkDelay();
  return MOCK_PARCELAS.filter((p) => !p.borrado);
};

export const mockGetParcelaById = async (id: number): Promise<Parcela> => {
  await simulateNetworkDelay();
  const parcela = MOCK_PARCELAS.find((p) => p.id === id && !p.borrado);
  if (!parcela) throw new Error("Parcela no encontrada");
  return parcela;
};

export const mockGetParcelasByUsuario = async (
  id_usuario: number,
): Promise<Parcela[]> => {
  await simulateNetworkDelay();
  return MOCK_PARCELAS.filter((p) => p.id_usuario === id_usuario && !p.borrado);
};

export const mockSearchParcelasByName = async (
  nombre: string,
): Promise<Parcela[]> => {
  await simulateNetworkDelay();
  return MOCK_PARCELAS.filter(
    (p) => p.nombre.toLowerCase().includes(nombre.toLowerCase()) && !p.borrado,
  );
};

export const mockCreateParcela = async (
  parcela: Omit<Parcela, "id" | "fecha_creacion" | "borrado">,
): Promise<Parcela> => {
  await simulateNetworkDelay();

  const newId = Math.max(...MOCK_PARCELAS.map((p) => p.id || 0), 0) + 1;
  const newParcela: Parcela = {
    ...parcela,
    id: newId,
    borrado: false,
    fecha_creacion: new Date().toISOString(),
  };

  MOCK_PARCELAS.push(newParcela);
  return newParcela;
};

export const mockUpdateParcela = async (
  id: number,
  parcela: Partial<Omit<Parcela, "id" | "fecha_creacion" | "borrado">>,
): Promise<Parcela> => {
  await simulateNetworkDelay();

  const existingParcela = MOCK_PARCELAS.find((p) => p.id === id);
  if (!existingParcela) throw new Error("Parcela no encontrada");

  Object.assign(existingParcela, parcela);
  return existingParcela;
};

export const mockDeleteParcela = async (id: number): Promise<Parcela> => {
  await simulateNetworkDelay();

  const parcela = MOCK_PARCELAS.find((p) => p.id === id);
  if (!parcela) throw new Error("Parcela no encontrada");

  parcela.borrado = true;
  return parcela;
};

// ============================================
// ROLES SERVICE MOCKS
// ============================================

export const mockGetAllRoles = async (): Promise<Rol[]> => {
  await simulateNetworkDelay();
  return MOCK_ROLES.filter((r) => !r.borrado);
};

// ============================================
// LOGS SERVICE MOCKS
// ============================================

export const mockGetParcelasEliminadas = async (
  limit: number = 50,
): Promise<LogEntry[]> => {
  await simulateNetworkDelay();
  return MOCK_LOGS.slice(0, limit).map((log) => ({
    ...log,
    id: log.id.toString(),
  })) as LogEntry[];
};

export const mockGetAllLogs = async (limit?: number): Promise<LogEntry[]> => {
  await simulateNetworkDelay();
  return MOCK_LOGS.slice(0, limit).map((log) => ({
    ...log,
    id: log.id.toString(),
  })) as LogEntry[];
};

export const mockGetLogsByUsuario = async (
  id_usuario: number,
  limit?: number,
): Promise<LogEntry[]> => {
  await simulateNetworkDelay();
  const filtered = MOCK_LOGS.filter((log) => log.id_usuario === id_usuario);
  return filtered.slice(0, limit).map((log) => ({
    ...log,
    id: log.id.toString(),
  })) as LogEntry[];
};

export const mockGetLogsByAccion = async (
  accion: string,
  limit?: number,
): Promise<LogEntry[]> => {
  await simulateNetworkDelay();
  const filtered = MOCK_LOGS.filter((log) => log.accion === accion);
  return filtered.slice(0, limit).map((log) => ({
    ...log,
    id: log.id.toString(),
  })) as LogEntry[];
};

// ============================================
// SENSORS SERVICE MOCKS
// ============================================

export const mockGetAllSensorData = async (): Promise<SensorData[]> => {
  await simulateNetworkDelay();

  // Convertir MOCK_SENSORS al formato esperado por SensorData
  return MOCK_SENSORS.map((sensor: any) => ({
    _id: `mock_sensor_${sensor.id}`,
    value: sensor.valor,
    unit: sensor.unidad,
    timestamp: sensor.timestamp,
    coords: {
      lat: sensor.latitud,
      lng: sensor.longitud,
    },
    type: sensor.tipo.toLowerCase() as any,
    isDeleted: false,
    // Información adicional del sensor
    nombre: sensor.nombre,
    parcelaId: sensor.id_parcela?.toString(),
  })) as any[];
};

export const mockGetSensorDataByType = async (
  type: string,
  _startDate?: string,
  _endDate?: string,
  limit?: number,
): Promise<SensorData[]> => {
  await simulateNetworkDelay();

  const filtered = MOCK_SENSORS.filter(
    (s) => s.tipo.toLowerCase() === type.toLowerCase(),
  ).map((sensor: any) => ({
    _id: `mock_sensor_${sensor.id}`,
    value: sensor.valor,
    unit: sensor.unidad,
    timestamp: sensor.timestamp,
    coords: {
      lat: sensor.latitud,
      lng: sensor.longitud,
    },
    type: sensor.tipo.toLowerCase() as any,
    isDeleted: false,
    nombre: sensor.nombre,
    parcelaId: sensor.id_parcela?.toString(),
  })) as any[];

  return filtered.slice(0, limit);
};

export const mockProcessDataForChart = (
  data: SensorData[],
  _groupBy: "hour" | "day" | "week" = "day",
) => {
  if (!data || data.length === 0) return [];

  return data.map((item) => ({
    timestamp: item.timestamp,
    value: item.value || 0,
    label: new Date(item.timestamp).toLocaleDateString(),
  }));
};
