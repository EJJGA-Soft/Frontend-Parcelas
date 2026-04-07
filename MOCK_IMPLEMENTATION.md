# 🎭 Sistema de Mock - Resumen de Implementación

## ✅ Lo que se ha realizado

### 1. **Datos Mock** (`mock-data.ts`)

- ✅ 4 usuarios de ejemplo con datos realistas
- ✅ 6 parcelas con coordenadas geográficas
- ✅ 3 roles (Admin, Usuario, Propietario)
- ✅ 4 personas asociadas
- ✅ 4 entradas de logs
- ✅ 4 lecturas de sensores

### 2. **Servicios Mock** (`mock-services.ts`)

Implementados todos los servicios con mock:

- ✅ **Auth**: loginUser, registerUser
- ✅ **Usuarios**: getAll, getById, create, update, delete
- ✅ **Parcelas**: getAll, getById, getByUsuario, search, create, update, delete
- ✅ **Roles**: getAll
- ✅ **Logs**: getAll, getByUsuario, getByAccion, getParcelasEliminadas
- ✅ **Sensors**: getAll, getByType, processDataForChart

### 3. **Control de Mocks** (`mock-config.ts`)

- ✅ Enable/disable dinámico
- ✅ Toggle automático
- ✅ Interfaz global `window.__MOCK_CONFIG__`
- ✅ Soporte para VITE_USE_MOCK env var
- ✅ Logs visuales en consola

### 4. **Integración en Servicios**

Actualizados todos los servicios existentes:

- ✅ `auth.service.ts` - 2 métodos
- ✅ `usuarios.service.ts` - 5 métodos
- ✅ `parcelas.service.ts` - 7 métodos
- ✅ `roles.service.ts` - 1 método
- ✅ `logs.service.ts` - 4 métodos
- ✅ `sensors.service.ts` - 2 métodos

### 5. **Componente UI** (`MockModeToggle.tsx`)

- ✅ Toggle visual para cambiar modo
- ✅ Estilos por estado (verde/gris)
- ✅ Indicador visual (badge)
- ✅ Tooltip con descripción

### 6. **Inicialización** (`mock-init.ts`)

- ✅ Importado automáticamente en `main.tsx`
- ✅ Soporte para activación automática via env var
- ✅ Mensajes de consola informativos

### 7. **Documentación** (`MOCK_MODE_GUIDE.md`)

- ✅ Guía completa de uso
- ✅ Ejemplos de código
- ✅ Lista de datos disponibles
- ✅ Casos de uso

## 🚀 Comenzar a Usar

### Opción 1: Consola (Instantáneo)

```javascript
// En la consola del navegador:
window.__MOCK_CONFIG__.toggle();
```

### Opción 2: Variable de Entorno

```env
# En .env
VITE_USE_MOCK=true
```

### Opción 3: Componente UI

```tsx
import { MockModeToggle } from "@/components/custom/MockModeToggle";

// Agregarlo en tu navbar/layout
<MockModeToggle />;
```

## 📊 Credenciales Demo

```
Email: juan@example.com
Contraseña: (cualquiera, se ignora en demo)
Rol: Admin
```

## 🔧 Características

- 🔄 **Intercambio instantáneo**: Cambia entre real y demo sin recargar
- ⏱️ **Delay realista**: 300-500ms de latencia simulada
- 🔐 **Tipado**: Todos los tipos coinciden con la API real
- 📝 **Logs**: Operaciones registradas en consola
- 🎯 **Testing**: Datos predecibles para testing
- 💾 **Persistencia**: Los cambios persisten en la sesión

## 📁 Archivos Creados/Modificados

### Nuevos archivos:

```
✨ src/services/mock-data.ts
✨ src/services/mock-services.ts
✨ src/services/mock-config.ts
✨ src/services/mock-init.ts
✨ src/components/custom/MockModeToggle.tsx
✨ MOCK_MODE_GUIDE.md
```

### Archivos modificados:

```
✏️ src/services/auth.service.ts
✏️ src/services/usuarios.service.ts
✏️ src/services/parcelas.service.ts
✏️ src/services/roles.service.ts
✏️ src/services/logs.service.ts
✏️ src/services/sensors.service.ts
✏️ src/main.tsx
```

## 🎯 Próximos Pasos (Opcionales)

1. **Agregar componente toggle en navbar**
   - Importar `MockModeToggle` en tu Layout principal
2. **Agregar más datos de ejemplo**
   - Extender `mock-data.ts` con más usuarios/parcelas
3. **Agregar persistencia localStorage**
   - Guardar estado del toggle en localStorage
4. **Analytics mock**
   - Agregar datos estadísticos ficticios

## ✨ Estado: LISTO PARA DEMO

El sistema está completamente funcional y listo para:

- ✅ Demostraciones en vivo
- ✅ Presentaciones
- ✅ Testing sin APIs
- ✅ Desarrollo offline

---

**Usa**: `window.__MOCK_CONFIG__.toggle()` para cambiar entre modo real y demo
