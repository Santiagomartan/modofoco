# ModoFoco

ModoFoco es una aplicación web de productividad para estudiantes. Permite convertir pendientes en tareas organizadas, visualizar el avance diario y trabajar con un temporizador basado en la técnica Pomodoro.

## Necesidad que atiende

Muchos estudiantes saben qué deben hacer, pero les cuesta priorizar, empezar y mantener la atención. ModoFoco reúne en una sola interfaz tres acciones sencillas: capturar pendientes, enfocarse durante un intervalo y observar el progreso.

## Funcionalidades

- Crear tareas con categoría, prioridad y fecha.
- Filtrar tareas pendientes, completadas o todas.
- Marcar tareas como completadas y eliminar elementos.
- Calcular automáticamente el porcentaje de avance.
- Guardar tareas y sesiones en `localStorage`.
- Usar un temporizador Pomodoro de 25 minutos y descanso de 5 minutos.
- Navegar en una interfaz responsiva y accesible.
- Mostrar mensajes de confirmación y frases breves de enfoque.

## Tecnologías

- HTML5 semántico para la estructura.
- CSS3 con Grid, Flexbox, variables, animaciones y media queries.
- JavaScript moderno para el estado, eventos, temporizador y almacenamiento local.
- Google Fonts para las tipografías Manrope y DM Sans; si no cargan, se usan fuentes del sistema.
- Sites para alojamiento y publicación.

No requiere frameworks, compilación, dependencias ni servidor de base de datos.

## Estructura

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

## Ejecución local

Desde la carpeta `dist`, inicia cualquier servidor HTTP estático. Por ejemplo:

```bash
python -m http.server 4173
```

Después abre `http://localhost:4173`.

## Uso de inteligencia artificial

Se utilizó IA como apoyo para:

- convertir la consigna en una propuesta concreta;
- plantear la arquitectura visual y la experiencia responsiva;
- generar una primera versión de HTML, CSS y JavaScript;
- revisar accesibilidad, sintaxis y casos de prueba;
- redactar la documentación técnica.

La solución se mantiene deliberadamente en tecnologías base para que cada parte pueda explicarse: el HTML define las secciones, el CSS adapta el diseño y JavaScript administra tareas, filtros, progreso, persistencia y temporizador.

## Publicación

La carpeta publicada es `dist`. El manifiesto `.openai/hosting.json` registra el proyecto y declara el directorio estático. El código se sincroniza con el repositorio vinculado al sitio, se guarda una versión y esa versión se despliega.
