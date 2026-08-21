# Uso de IA en el proyecto

## Objetivo

La IA fue utilizada como asistente durante el desarrollo para acelerar tareas
de análisis, revisión de código, generación de pruebas y documentación.

## Casos donde se utilizó

### Librería nativa

La IA ayudó en:

- revisión del diseño TurboModule.
- generación inicial del contrato TypeScript.
- revisión de implementación Kotlin.
- sugerencias para manejo de Promises.

Decisiones tomadas:
- Se aceptó la propuesta de usar TurboModule porque React Native moderno lo recomienda.
- Se corrigió la gestión del ciclo de vida de Activity para evitar errores cuando no existe una Activity activa.

### Mobile

La IA ayudó en:

- integración Redux Toolkit.
- diseño del flujo de confirmación de metas.
- estructura de casos de uso.
- pruebas unitarias.

## Propuestas rechazadas

Ejemplo:

La IA sugirió manejar la lógica de completado directamente en la pantalla.
Fue rechazado porque rompe separación de responsabilidades.

La lógica quedó en:

Domain -> Application -> Infrastructure -> Presentation

## Validación humana

Todo código generado o sugerido por IA fue revisado manualmente.
Las decisiones finales fueron tomadas considerando arquitectura,
mantenibilidad y requisitos de la prueba.