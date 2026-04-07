import LeafletMap from "./LeafletMap";
import Card from "../custom/Card.component";
import { useState, useEffect, useCallback } from "react";
import { getAllSensorData } from "../../services/sensors.service";
import type { SensorData } from "../../services/sensors.service";

interface MapCardProps {
  title: string;
  apiEndpoint?: string; // Ya no se usa, mantenido para retrocompatibilidad
}

// Datos estáticos como fallback
const DEFAULT_PARCELAS: SensorData[] = [
  {
    _id: "1",
    value: 25.5,
    unit: "°C",
    timestamp: new Date().toISOString(),
    coords: { lat: 9.934739, lng: -84.087502 },
    type: "temperatura",
    isDeleted: false,
  },
  {
    _id: "2",
    value: 23.2,
    unit: "°C",
    timestamp: new Date().toISOString(),
    coords: { lat: 9.928739, lng: -84.081502 },
    type: "temperatura",
    isDeleted: false,
  },
  {
    _id: "3",
    value: 68.5,
    unit: "%",
    timestamp: new Date().toISOString(),
    coords: { lat: 9.928739, lng: -84.081502 },
    type: "humedad",
    isDeleted: false,
  },
];

export default function MapCard({ title }: MapCardProps) {
  const [parcelas, setParcelas] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Función para cargar sensores usando el servicio
  const fetchParcelas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getAllSensorData();

      if (data && data.length > 0) {
        setParcelas(data);
      } else {
        console.warn("No hay datos disponibles, usando fallback");
        setParcelas(DEFAULT_PARCELAS);
      }
    } catch (err) {
      console.error("Error al cargar datos de sensores:", err);
      setError(err instanceof Error ? err.message : "Error desconocido");
      setParcelas(DEFAULT_PARCELAS);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar datos al montar el componente
  useEffect(() => {
    fetchParcelas();
  }, [fetchParcelas]);

  // Calcular centro del mapa basado en los datos
  const mapCenter: [number, number] =
    parcelas.length > 0
      ? [parcelas[0].coords.lat, parcelas[0].coords.lng]
      : [9.934739, -84.087502];

  const mapZoom = 10;

  return (
    <>
      <Card title={title} className="">
        {loading && (
          <div className="flex items-center justify-center h-[500px]">
            <div className="text-white/90">Cargando datos del mapa...</div>
          </div>
        )}

        {error && (
          <div className="p-4">
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 mb-4">
              <p className="text-red-100 text-sm">
                ⚠️ Error al cargar datos: {error}
              </p>
              <p className="text-red-200/80 text-xs mt-1">
                Mostrando datos de ejemplo
              </p>
            </div>
          </div>
        )}

        {!loading && (
          <LeafletMap
            center={mapCenter}
            zoom={mapZoom}
            parcelas={parcelas as any}
            height="h-[500px]"
          />
        )}
      </Card>
    </>
  );
}
