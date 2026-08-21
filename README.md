# Savings Kata - React Native Native Module

## Descripción

Aplicación React Native para gestionar metas de ahorro.

El proyecto está dividido en tres partes:

- `web`: micro aplicación web renderizada dentro de un WebView.
- `library`: librería React Native reutilizable con un módulo nativo TurboModule.
- `mobile`: aplicación React Native final que consume la librería.

La comunicación entre capas se realiza mediante mensajes explícitos usando `postMessage`.

---

# Estructura del proyecto

```
rn-savings-kata/

├── web/
│   └── Micro aplicación web
│
├── library/
│   ├── src/
│   │   ├── NativeReactNativeSavings.ts
│   │   └── index.ts
│   │
│   └── android/
│       └── módulo nativo Android
│
└── mobile/
    └── Aplicación React Native consumidora
```

---

# Requisitos

- Node.js >= 22
- React Native CLI
- Android Studio
- JDK compatible con React Native
- Yarn mediante Corepack

Activar Corepack:

```bash
corepack enable
```

---

# Instalación

## Librería nativa

Entrar en la carpeta:

```bash
cd library
```

Instalar dependencias:

```bash
corepack yarn install
```

Generar los archivos compilados:

```bash
corepack yarn prepare
```

Validar TypeScript:

```bash
corepack yarn typecheck
```

Ejecutar pruebas:

```bash
corepack yarn test
```

---

## Aplicación móvil

Entrar en:

```bash
cd mobile
```

Instalar dependencias:

```bash
corepack yarn install
```

Ejecutar Android:

```bash
corepack yarn android
```

---

# Arquitectura

La solución sigue una separación por capas:

## Domain

Contiene las reglas del negocio:

- Metas de ahorro.
- Validación de montos.
- Estados de completitud.

## Application

Contiene los casos de uso:

Ejemplo:

```
AddSavingUseCase
```

Responsable de ejecutar operaciones sobre una meta.

## Infrastructure

Contiene implementaciones externas:

- Redux.
- WebView.
- Comunicación con módulo nativo.

## Presentation

Contiene componentes React Native y lógica de UI.

---

# Comunicación WebView

La aplicación web comunica eventos mediante:

```javascript
window.ReactNativeWebView.postMessage();
```

Ejemplo:

```javascript
{
  type: "DEPOSIT_CONFIRMED",
  payload: {
    goalId: "savings",
    amount: 500
  }
}
```

La aplicación React Native recibe el mensaje y actualiza el estado global.

---

# Redux

Redux mantiene el estado global:

- Meta actual.
  .
- Cantidad acumulada.
- Estado de completitud.

Cuando una meta llega al 100%, se dispara la notificación nativa.

Flujo:

```
WebView
   |
   v
postMessage
   |
   v
Redux thunk
   |
   v
Use Case
   |
   v
Native Module
```

---

# Librería Native Module

La carpeta `library` contiene un módulo React Native reutilizable.

Está implementado usando TurboModule.

Archivo:

```
src/NativeReactNativeSavings.ts
```

Define la interfaz nativa:

```typescript
export interface Spec extends TurboModule {
  showConfirmDialog(title: string, message: string): Promise<boolean>;

  notifyGoalCompleted(goalName: string): Promise<void>;
}
```

---

# Funciones expuestas

## showConfirmDialog

Muestra un diálogo nativo de confirmación.

Ejemplo:

```typescript
await showConfirmDialog({
  title: "Add saving",
  message: "Do you want to add money?",
});
```

Retorna:

```typescript
Promise<boolean>;
```

---

## notifyGoalCompleted

Muestra una confirmación nativa cuando una meta es completada.

Ejemplo:

```typescript
await notifyGoalCompleted("Savings");
```

---

# Android Native Module

Implementación:

```
library/android/src/main/java/
com/adrianmvpdev/reactnativesavings/
ReactNativeSavingsModule.kt
```

Funciones implementadas:

- Diálogo nativo de confirmación.
- Notificación de meta completada.

Ejemplo:

```kotlin
AlertDialog.Builder(activity)
  .setTitle("Goal completed 🎉")
  .setMessage(
      "Congratulations! You completed your goal"
  )
  .show()
```

---

# Codegen

El módulo utiliza React Native Codegen.

Configuración:

```json
{
  "codegenConfig": {
    "name": "ReactNativeSavingsSpec",
    "type": "modules"
  }
}
```

Los archivos generados se crean automáticamente durante el build.

No se modifican manualmente.

---

# Pruebas

## Librería

Ejecutar:

```bash
corepack yarn test
```

Incluye pruebas de:

- Exportaciones públicas.
- Comunicación con el módulo nativo.

---

## Mobile

Ejecutar:

```bash
corepack yarn test
```

Incluye pruebas de:

- Redux.
- WebView.
- Integración con la librería.

---

# Decisiones técnicas

## TurboModule

Se utilizó TurboModule porque permite:

- Integración moderna con React Native.
- Tipado fuerte mediante Codegen.
- Preparación para arquitectura nueva.

## Separación por librería

La funcionalidad nativa está aislada en una librería independiente para permitir reutilización.

## Comunicación mediante eventos

La web no conoce React Native directamente.

Solo emite eventos mediante `postMessage`, manteniendo separación entre plataformas.

---

# Comandos útiles

Build librería:

```bash
cd library
corepack yarn prepare
```

Typecheck:

```bash
corepack yarn typecheck
```

Tests:

```bash
corepack yarn test
```

Android:

```bash
cd mobile
corepack yarn android
```

---

# Estado actual

Implementado:

✅ WebView con comunicación por mensajes
✅ Redux para estado global
✅ Librería React Native reutilizable
✅ TurboModule Android
✅ Dialogo nativo de confirmación
✅ Notificación nativa al completar meta
✅ Codegen funcionando
