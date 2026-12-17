# Auditoría UX: app-notas
Autor: Juan Carlos Quiro Alvaro

## Heurísticas
| Heurística | Problema original | Solución |
|---|---|---|
| Visibilidad del estado | Al agregar no aparecía ningún mensaje | Mensajes "Nota agregada", "Nota eliminada" y "Nota recuperada" |
| Coincidencia con el mundo real | "Agregar" no decía qué se agregaba | Botón "Agregar nota" |
| Control y libertad | No se podía eliminar una nota | Botón "Eliminar" con opción de deshacer |
| Prevención de errores | Se podían agregar notas vacías | El botón se desactiva si no hay texto |
| Reconocer, no recordar | El campo solo tenía placeholder | Etiqueta siempre visible |

## Leyes de usabilidad
- **Fitts:** "Agregar nota" ocupa todo el ancho; "Eliminar" queda separado del texto.
- **Hick:** una sola acción principal; "Deshacer" aparece solo cuando sirve.
- **Miller:** cada nota se limita a 120 caracteres y se muestra como un bloque separado.

## Accesibilidad y diseño
Label en el campo, foco visible, botones de 44 px, un solo h1, variables CSS y espaciado en múltiplos de 8. La página no usa imágenes.

## Lighthouse (Accesibilidad)
| Antes | Después |
|---|---|
| ![Lighthouse antes](antes.png) | ![Lighthouse después](despues.png) |
