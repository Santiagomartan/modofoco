# Pruebas realizadas

## Pruebas funcionales

1. Agregar una tarea con título, categoría, prioridad y fecha.
2. Marcar una tarea como completada y devolverla a pendiente.
3. Comprobar que los contadores y el porcentaje se actualizan.
4. Filtrar por todas, pendientes y completadas.
5. Eliminar una tarea y limpiar todas las completadas.
6. Recargar la página y comprobar la persistencia con `localStorage`.
7. Iniciar, pausar, continuar, reiniciar y cambiar el modo del temporizador.
8. Cambiar la frase de enfoque.
9. Abrir y cerrar el menú móvil.

## Pruebas técnicas

- Validación sintáctica de JavaScript con `node --check`.
- Revisión de rutas relativas de HTML, CSS y JavaScript.
- Comprobación de respuesta HTTP del documento principal.
- Prueba visual en vista de escritorio y móvil.
- Revisión de foco visible, etiquetas de formulario, texto alternativo semántico y preferencia de movimiento reducido.

## Criterios de aceptación

- La página carga sin errores de JavaScript.
- Las tareas pueden administrarse sin conexión a una base de datos.
- El diseño se adapta a anchuras de teléfono, tableta y escritorio.
- La navegación lleva a cada sección.
- Una recarga no elimina la información guardada.
