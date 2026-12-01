# Documentación del proyecto final: ModoFoco

## Datos generales

- **Nombre:** ModoFoco
- **Tema:** Productividad y educación
- **Propósito:** ayudar a estudiantes a organizar pendientes, iniciar sesiones de trabajo y observar su progreso.
- **Sitio público:** https://modofoco-estudio-santy.copperray8.chatgpt.site
- **Versión publicada:** 1
- **Commit de publicación:** `8eb161d0ba38a71703dac8c2614c998d68074d67`

## Necesidad que atiende

Una lista extensa de pendientes no siempre indica por dónde empezar. ModoFoco reduce esa fricción al combinar un planificador de tareas, un indicador de avance y un temporizador Pomodoro en una sola interfaz.

## Funcionalidades

- Crear tareas con título, categoría, prioridad y fecha.
- Marcar tareas como completadas o devolverlas a pendientes.
- Filtrar todas las tareas, las pendientes y las completadas.
- Eliminar tareas y limpiar las completadas.
- Calcular el porcentaje de progreso de forma automática.
- Guardar tareas y sesiones mediante `localStorage`.
- Usar un temporizador de enfoque de 25 minutos y descanso de 5 minutos.
- Iniciar, pausar, continuar, reiniciar o cambiar el modo del temporizador.
- Navegar con una interfaz adaptable a escritorio, tableta y teléfono.

## Tecnologías utilizadas

- **HTML5:** estructura semántica, navegación, formularios y contenido accesible.
- **CSS3:** variables, Grid, Flexbox, animaciones, estados y media queries.
- **JavaScript:** estado de tareas, filtros, progreso, persistencia, temporizador y mensajes de confirmación.
- **Sites:** repositorio vinculado, versionado, alojamiento y publicación.

El proyecto no requiere frameworks, dependencias, compilación ni base de datos.

## Estructura del código

```text
modofoco/
├── .openai/hosting.json
├── dist/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── README.md
├── PRUEBAS.md
└── PRESENTACION.md
```

## Pruebas

Se comprobó lo siguiente:

1. Sintaxis de JavaScript con `node --check`.
2. Existencia y enlace correcto de los recursos CSS y JavaScript.
3. Creación, finalización, filtrado y eliminación de tareas.
4. Actualización de contadores y porcentaje de progreso.
5. Persistencia de datos después de recargar la página.
6. Inicio, pausa y reinicio del temporizador.
7. Apariencia y navegación en escritorio y móvil.
8. Carga de la versión publicada y ausencia de errores visibles.

## Proceso de publicación

1. Se preparó la salida estática en la carpeta `dist`.
2. Se creó y registró el proyecto en Sites.
3. Se agregó el identificador del proyecto al manifiesto `.openai/hosting.json`.
4. Se sincronizó el código con el repositorio del sitio.
5. Se empaquetó la salida estática y se guardó la versión 1.
6. Se desplegó la versión y se cambió el acceso a público.
7. Se revisó la URL final en vistas de escritorio y móvil.

## Uso de inteligencia artificial

La IA se utilizó como apoyo para convertir la consigna en una propuesta concreta, preparar una primera versión del código, revisar casos de prueba, validar la presentación y redactar la documentación. El proyecto conserva HTML, CSS y JavaScript como tecnologías base para facilitar la comprensión de cada función.

El autor debe comprender la estructura, explicar las decisiones y ejecutar la demostración.

## Guion breve para la demostración

1. Presentar el problema y el método de tres pasos.
2. Agregar una tarea con categoría y prioridad.
3. Marcar la tarea y observar el cambio de progreso.
4. Probar los filtros de pendientes y completadas.
5. Iniciar, pausar y reiniciar el temporizador.
6. Recargar la página para mostrar la persistencia.
7. Mostrar la interfaz en un teléfono o reducir el ancho de la ventana.

## Mejoras futuras

- Sincronización entre dispositivos con cuentas de usuario.
- Base de datos para conservar historiales.
- Estadísticas semanales de sesiones y tareas.
- Recordatorios configurables.
