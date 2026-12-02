# UNHEVAL · Asignación de asesores

Cada docente asesora hasta **10** alumnos de posgrado. Cuando se llena, el sistema asigna al siguiente docente con cupo. Cada expediente tiene además un **jurado de tres cargos** (Presidente, Secretario y Vocal), cargado desde `ASESOR_Y_JURADOS_2026.xlsx`.

>**¿Vas a publicarlo en la web?** Sigue el [Manual de usuario](MANUAL-DE-USUARIO.md).

## Estructura
```
MANUAL-DE-USUARIO.md  Guía de publicación y uso
login.html            Acceso de administrador
index.html            Inicio (resumen y ocupación por docente)
docentes.html         Registro de docentes
alumnos.html          Registro de alumnos y asignación automática
asignaciones.html     Asignaciones por docente y exportación a Excel
jurados.html          Jurados: conteo por docente y jurado de cada expediente
assets/
  css/style.css       Estilos de todo el sitio
  img/                Logo y fondo
  js/
    auth.js           Sesión y login del administrador (todas las páginas)
    base-datos.js     Tablas separadas: docentes, alumnos, asesores, jurados (del Excel)
    data.js           Datos, reglas de asignación y utilidades (todas las páginas)
    excel.js          Generador de .xlsx sin librerías
    panel.js          Lógica de index.html
    docentes.js       Lógica de docentes.html
    alumnos.js        Lógica de alumnos.html
    asignaciones.js   Lógica de asignaciones.html
    jurados.js        Lógica de jurados.html
```

## Cómo abrirlo
Abre `index.html` (o usa Live Server en VS Code / GitHub Pages). Los datos se guardan en el navegador (`localStorage`) y se comparten entre las páginas.

## Acceso de administrador
Todas las páginas requieren iniciar sesión; si no hay sesión, redirigen a `login.html`.

- **Usuario:** `admin@unheval.edu.pe`
- **Contraseña:** `252421`

Para cambiarlas, edita la constante `ADMIN` al inicio de `assets/js/auth.js`.

- La sesión dura mientras la pestaña esté abierta; con «Mantener sesión iniciada» dura 7 días.
- Tras 5 intentos fallidos el formulario se bloquea 30 segundos.
- «Cerrar sesión» está al pie de la barra lateral.

> Al ser un sitio estático (sin servidor), este login controla el acceso a la interfaz pero **no es seguridad real**: las credenciales viajan en el JavaScript. Si necesitas proteger datos sensibles, hay que validar en un servidor.
