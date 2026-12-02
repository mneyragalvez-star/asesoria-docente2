# Base de datos · ASESOR_Y_JURADOS_2026

Generada desde `ASESOR_Y_JURADOS_2026.xlsx` (21 expedientes, 23 docentes), separada en tablas.

| Tabla | Origen en el Excel | Contenido |
|---|---|---|
| `alumnos` | columna amarilla | id_alumno, nombre, programa, trabajo, línea |
| `asesores` | columna roja | id_alumno, id_docente, fecha de asignación (1 asesor por alumno) |
| `jurados` | columna azul | id_alumno, cargo (Presidente / Secretario / Vocal), id_docente (3 por alumno) |
| `docentes` | todos los nombres | id_docente, nombre, email, celular |

Archivos: `BASE_DE_DATOS.xlsx` (una hoja por tabla), `*.csv`, `asignacion_docentes.db` (SQLite con vistas
`v_expedientes` y `v_conteo_docentes`).

## Vínculo con el sitio
`asignacion-docentes-rediseno/assets/js/base-datos.js` contiene estas mismas tablas y `data.js` las une
al cargar los datos iniciales (botón «Restaurar datos iniciales»). Todas las páginas lo cargan antes de `data.js`.
