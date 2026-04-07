import { useEffect, useState } from "react";
import {
  isMockEnabled,
  enableMock,
  disableMock,
} from "../../services/mock-config";

/**
 * Componente para controlar el modo demo/mock
 * Muestra un badge que indica si está activado y permite cambiar
 */
export const MockModeToggle = () => {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    setIsEnabled(isMockEnabled());
  }, []);

  const handleToggle = () => {
    if (isEnabled) {
      disableMock();
    } else {
      enableMock();
    }
    setIsEnabled(!isEnabled);
  };

  return (
    <button
      onClick={handleToggle}
      className={`
        px-3 py-1 rounded-full text-sm font-medium transition-colors
        flex items-center gap-2
        ${
          isEnabled
            ? "bg-green-100 text-green-800 hover:bg-green-200"
            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
        }
      `}
      title={isEnabled ? "Cambiar a API real" : "Cambiar a modo demo"}
    >
      <span
        className={`inline-block w-2 h-2 rounded-full ${isEnabled ? "bg-green-600" : "bg-gray-600"}`}
      ></span>
      {isEnabled ? "🎭 DEMO" : "🔗 API"}
    </button>
  );
};

export default MockModeToggle;
