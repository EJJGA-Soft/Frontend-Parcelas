import { MOCK_USUARIOS, MOCK_PARCELAS, MOCK_SENSORS } from "./mock-data";
import type { ParcelaWithResponsable } from "./parcelas-sql.service";

// Simula delay de red
const simulateNetworkDelay = () =>
  new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 200));

/**
 * Convierte datos mockeados a formato ParcelaWithResponsable
 */
export const mockGetParcelasWithResponsables = async (): Promise<
  ParcelaWithResponsable[]
> => {
  await simulateNetworkDelay();

  return MOCK_PARCELAS.filter((p) => !p.borrado).map((parcela) => {
    // Obtener usuario responsable
    const usuario = MOCK_USUARIOS.find((u) => u.id === parcela.id_usuario);

    // Filtrar sensores para esta parcela
    const parcelaSensors = MOCK_SENSORS.filter(
      (s) => s.id_parcela === parcela.id,
    );

    // Agrupar sensores por tipo
    const sensores: ParcelaWithResponsable["sensores"] = {};
    parcelaSensors.forEach((sensor) => {
      const tipo = sensor.tipo.toLowerCase();
      if (!sensores[tipo]) {
        sensores[tipo] = [];
      }
      sensores[tipo]!.push({
        value: sensor.valor,
        unit: sensor.unidad,
        timestamp: sensor.timestamp,
        coords: {
          lat: sensor.latitud,
          lon: sensor.longitud,
        },
        type: sensor.tipo,
      });
    });

    return {
      _id: `${parcela.latitud}_${parcela.longitud}`,
      coords: {
        lat: parseFloat(parcela.latitud),
        lon: parseFloat(parcela.longitud),
      },
      sensores,
      timestamp: parcela.fecha_creacion || new Date().toISOString(),
      isDeleted: parcela.borrado ?? false,
      sqlData: null,
      hasResponsable: !!usuario && !usuario.borrado,
      responsable: usuario
        ? {
            id: usuario.id,
            username: usuario.username,
            email: usuario.email,
            persona: usuario.Tbl_Persona
              ? {
                  nombre: usuario.Tbl_Persona.nombre,
                  apellido_paterno: usuario.Tbl_Persona.apellido_paterno,
                  apellido_materno: usuario.Tbl_Persona.apellido_materno,
                }
              : null,
          }
        : null,
      nombre: parcela.nombre,
    };
  });
};

export const mockGetParcelasForTable = async (): Promise<any[]> => {
  await simulateNetworkDelay();

  return MOCK_PARCELAS.filter((p) => !p.borrado).map((parcela) => {
    const usuario = MOCK_USUARIOS.find((u) => u.id === parcela.id_usuario);
    return {
      id: parcela.id,
      nombre: parcela.nombre,
      parcelaMg_Id: `${parcela.latitud}_${parcela.longitud}`,
      id_usuario: parcela.id_usuario,
      fecha_creacion: parcela.fecha_creacion,
      borrado: parcela.borrado,
      Tbl_Usuarios: usuario
        ? {
            id: usuario.id,
            username: usuario.username,
            email: usuario.email,
            Tbl_Persona: {
              nombre: usuario.Tbl_Persona?.nombre || "",
              apellido_paterno: usuario.Tbl_Persona?.apellido_paterno || "",
              apellido_materno: usuario.Tbl_Persona?.apellido_materno || "",
            },
          }
        : undefined,
    };
  });
};

export const mockGetParcelaSQLByMongoId = async (
  parcelaMg_Id: string,
): Promise<any | null> => {
  await simulateNetworkDelay();

  const parcela = MOCK_PARCELAS.find(
    (p) => `${p.latitud}_${p.longitud}` === parcelaMg_Id && !p.borrado,
  );

  if (!parcela) return null;

  return {
    id: parcela.id,
    nombre: parcela.nombre,
    parcelaMg_Id,
    id_usuario: parcela.id_usuario,
    fecha_creacion: parcela.fecha_creacion,
    borrado: parcela.borrado,
  };
};

export const mockCreateOrUpdateParcelaSQL = async (data: {
  parcelaMg_Id: string;
  nombre: string;
  id_usuario?: number;
}): Promise<any> => {
  await simulateNetworkDelay();

  // En mock, simplemente retornar datos como si fueran guardados
  const newId = Math.max(...MOCK_PARCELAS.map((p) => p.id || 0), 0) + 1;
  return {
    id: newId,
    ...data,
    fecha_creacion: new Date().toISOString(),
    borrado: false,
  };
};

export const mockUpdateParcelaSQL = async (
  _id: number,
  data: {
    nombre?: string;
    id_usuario?: number;
  },
): Promise<any> => {
  await simulateNetworkDelay();

  const parcela = MOCK_PARCELAS.find((p) => p.id === _id);
  if (!parcela) throw new Error("Parcela no encontrada");

  return {
    id: parcela.id,
    nombre: data.nombre || parcela.nombre,
    parcelaMg_Id: `${parcela.latitud}_${parcela.longitud}`,
    id_usuario: data.id_usuario ?? parcela.id_usuario,
    fecha_creacion: parcela.fecha_creacion,
    borrado: parcela.borrado,
  };
};

export const mockRemoveResponsableFromParcela = async (
  _parcelaId: string,
): Promise<any> => {
  await simulateNetworkDelay();

  return {
    success: true,
    message: "Responsable removido exitosamente",
  };
};

export const mockGetParcelaSQLById = async (_id: number): Promise<any> => {
  await simulateNetworkDelay();

  const parcela = MOCK_PARCELAS.find((p) => p.id === _id && !p.borrado);
  if (!parcela) throw new Error("Parcela no encontrada");

  return {
    id: parcela.id,
    nombre: parcela.nombre,
    parcelaMg_Id: `${parcela.latitud}_${parcela.longitud}`,
    id_usuario: parcela.id_usuario,
    fecha_creacion: parcela.fecha_creacion,
    borrado: parcela.borrado,
  };
};
