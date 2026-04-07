# Sistema de Mock para Demo

Este sistema permite cambiar entre API real y datos mock para hacer demostraciones sin dependencia de APIs externas.

## 🎯 Características

- ✅ Datos de ejemplo realistas para usuarios, parcelas, roles y sensores
- ✅ Delay de red simulado (300-500ms) para realistic UX
- ✅ Cambio instantáneo entre modo real y demo
- ✅ Control desde consola del navegador
- ✅ Control opcional desde UI
- ✅ Todos los servicios mockados: Auth, Usuarios, Parcelas, Roles, Logs, Sensores

## 🚀 Uso Rápido

### Desde la Consola del Navegador

```javascript
// Activar modo DEMO
window.__MOCK_CONFIG__.enable();

// Desactivar modo DEMO (volver a API real)
window.__MOCK_CONFIG__.disable();

// Alternar entre modo real y demo
window.__MOCK_CONFIG__.toggle();

// Verificar estado
window.__MOCK_CONFIG__.isEnabled();
```

### Desde la Variable de Entorno

En tu archivo `.env`:

```env
VITE_USE_MOCK=true
```

Cuando se inicia la aplicación, automáticamente estará en modo demo.

### Desde la UI (Opcional)

Importa el componente en tu navbar o layout:

```tsx
import { MockModeToggle } from "./components/custom/MockModeToggle";

export const MyNavbar = () => {
  return (
    <nav>
      {/* otros elementos */}
      <MockModeToggle />
    </nav>
  );
};
```

## 📊 Datos de Ejemplo

### Usuarios

```
1. juan.garcia (Admin)
   - Email: juan@example.com
   - Persona: Juan García López

2. maria.martinez (Usuario)
   - Email: maria@example.com
   - Persona: María Martínez Rodríguez

3. carlos.lopez (Usuario)
   - Email: carlos@example.com
   - Persona: Carlos López Sánchez

4. elena.fernandez (Propietario)
   - Email: elena@example.com
   - Persona: Elena Fernández García
```

**Para login en modo DEMO:**

- Email: `juan@example.com`
- Cualquier contraseña (se ignora en modo demo)

### Parcelas

6 parcelas de ejemplo distribuidas entre usuarios:

- Parcela Norte (40.4168, -3.7038)
- Parcela Sur (40.4130, -3.7010)
- Parcela Este (40.4200, -3.6950)
- Parcela Oeste (40.4100, -3.7100)
- Parcela Central (40.4160, -3.7060)
- Parcela Premium (41.3874, 2.1686)

### Sensores

Datos de sensores simulados:

- Temperatura: 20-35°C
- Humedad: 40-80%
- PH: 6.8
- Luminosidad: 850 lux

### Logs

4 entradas de log de ejemplo con diferentes acciones (LOGIN, VIEW_PARCELA, LOGOUT)

## 🔧 Estructura de Archivos

```
src/services/
├── mock-config.ts          # Configuración y control de mocks
├── mock-data.ts            # Datos de ejemplo
├── mock-services.ts        # Implementación de servicios mock
├── auth.service.ts         # Actualizado con soporte a mocks
├── usuarios.service.ts     # Actualizado con soporte a mocks
├── parcelas.service.ts     # Actualizado con soporte a mocks
├── roles.service.ts        # Actualizado con soporte a mocks
├── logs.service.ts         # Actualizado con soporte a mocks
└── sensors.service.ts      # Actualizado con soporte a mocks

src/components/custom/
└── MockModeToggle.tsx      # Componente UI para toggle
```

## 📝 Cómo Funciona

1. **Cada servicio verifica si mock está habilitado**

   ```typescript
   if (isMockEnabled()) {
     return mockGetAllUsuarios();
   }
   ```

2. **Si mock está habilitado, usa datos mock**

   ```typescript
   export const mockGetAllUsuarios = async (): Promise<Usuario[]> => {
     await simulateNetworkDelay(); // Simula delay realista
     return MOCK_USUARIOS.filter((u) => !u.borrado);
   };
   ```

3. **Si no, hace llamadas reales a la API**

## 🎨 Estados Visuales

El componente `MockModeToggle` muestra:

- **Verde con "🎭 DEMO"**: Modo mock activado
- **Gris con "🔗 API"**: Usando API real

## 🔄 Cambio Dinámico

El modo se puede cambiar en cualquier momento sin recargar la página. Si estás en una página y cambias el modo, la próxima acción que haga una llamada a la API usará el modo seleccionado.

## 📋 Notas de Desarrollo

- Los datos mock se guardan en memoria. Los cambios (crear, editar, eliminar) persisten durante la sesión.
- El token en modo demo es un token mock y no tiene validación real.
- Los delays de red son predecibles (300-500ms) para testing.
- Todos los tipos TypeScript coinciden con las APIs reales.

## 🚨 Limitaciones

- Los datos mock no se sincronizan con un servidor real
- Los cambios en modo mock no persisten entre recargas de página
- No hay validación server-side en modo mock (aunque sí hay validación client-side)

## 🎯 Casos de Uso

1. **Presentaciones en vivo** - Sin dependencia de APIs
2. **Testing del UI** - Con datos consistentes
3. **Desarrollo offline** - Sin necesidad de servidor
4. **Demos del producto** - Experiencia smooth sin delays
5. **Testeo de flujos complejos** - Datos predecibles y controlados

---

**Tip**: Ejecuta `window.__MOCK_CONFIG__.disable()` en consola para conectar a APIs reales en cualquier momento.
