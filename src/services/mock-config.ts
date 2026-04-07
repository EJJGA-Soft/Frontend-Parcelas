/**
 * Mock Configuration
 * Controla si se usan servicios mock o APIs reales
 */

export interface MockConfig {
  enabled: boolean;
}

let mockConfig: MockConfig = {
  enabled: import.meta.env.VITE_USE_MOCK === "true" || false,
};

/**
 * Obtener estado actual de mocks
 */
export const isMockEnabled = (): boolean => {
  return mockConfig.enabled;
};

/**
 * Activar modo mock
 */
export const enableMock = (): void => {
  mockConfig.enabled = true;
  console.log(
    "%c🎭 MODO DEMO ACTIVADO",
    "color: #4CAF50; font-size: 14px; font-weight: bold;",
  );
  console.log(
    "%cTodos los servicios están usando datos mock",
    "color: #4CAF50;",
  );
};

/**
 * Desactivar modo mock
 */
export const disableMock = (): void => {
  mockConfig.enabled = false;
  console.log(
    "%c🔗 MODO PRODUCCIÓN ACTIVADO",
    "color: #FF9800; font-size: 14px; font-weight: bold;",
  );
  console.log(
    "%cLos servicios están conectados a APIs reales",
    "color: #FF9800;",
  );
};

/**
 * Toggle modo mock
 */
export const toggleMock = (): void => {
  mockConfig.enabled ? disableMock() : enableMock();
};

/**
 * Exponere objeto mock config en window para acceso desde consola
 */
if (typeof window !== "undefined") {
  (window as any).__MOCK_CONFIG__ = {
    enable: enableMock,
    disable: disableMock,
    toggle: toggleMock,
    isEnabled: isMockEnabled,
  };

  console.log(
    "%cℹ️ Uso: window.__MOCK_CONFIG__.toggle() para cambiar modo",
    "color: #2196F3;",
  );
}
