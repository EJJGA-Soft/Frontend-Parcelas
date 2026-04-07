/**
 * Inicialización del sistema de Mock
 *
 * Este archivo se debe importar en main.tsx para que el sistema de mocks
 * esté disponible desde el inicio de la aplicación.
 *
 * Importar en main.tsx:
 * import './services/mock-init';
 */

import { enableMock, isMockEnabled } from "./mock-config";

// Si VITE_USE_MOCK está definido en el .env, activar mocks automáticamente
if (import.meta.env.VITE_USE_MOCK === "true") {
  enableMock();
  console.log(
    "%c✅ Sistema de Mock inicializado automáticamente",
    "color: #4CAF50; font-weight: bold;",
  );
} else {
  console.log(
    "%c✅ Sistema de Mock disponible",
    "color: #2196F3; font-weight: bold;",
  );
  console.log(
    "%cEjecutar: window.__MOCK_CONFIG__.enable() en consola para activar",
    "color: #2196F3;",
  );
}

export { enableMock, isMockEnabled };
