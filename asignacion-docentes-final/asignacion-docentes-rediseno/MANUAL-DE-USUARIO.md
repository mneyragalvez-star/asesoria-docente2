# Manual de usuario · UNHEVAL · Asignación de asesores

Este manual explica, paso a paso, **cómo publicar el sistema en internet** y **cómo usarlo** una vez publicado

---

## Contenido

1. [¿Qué es este sistema?](#1-qué-es-este-sistema)
2. [Antes de empezar: qué debes saber](#2-antes-de-empezar-qué-debes-saber)
3. [Publicar el sistema en la web](#3-publicar-el-sistema-en-la-web)
   - [Opción A · GitHub Pages (gratis, recomendada)](#opción-a--github-pages-gratis-recomendada)
   - [Opción B · Netlify Drop (la más rápida, 1 minuto)](#opción-b--netlify-drop-la-más-rápida-1-minuto)
   - [Opción C · Hosting de la universidad (cPanel / FTP)](#opción-c--hosting-de-la-universidad-cpanel--ftp)
4. [Primer ingreso y cambio de contraseña](#4-primer-ingreso-y-cambio-de-contraseña)
5. [Guía de uso del sistema](#5-guía-de-uso-del-sistema)
6. [Reglas de asignación automática](#6-reglas-de-asignación-automática)
7. [Limitaciones importantes](#7-limitaciones-importantes)
8. [Solución de problemas](#8-solución-de-problemas)
9. [Lista de verificación final](#9-lista-de-verificación-final)

---

## 1. ¿Qué es este sistema?

Una página web para **asignar alumnos de posgrado a docentes asesores**. Cada docente puede asesorar **hasta 10 alumnos**. Cuando un docente se llena, el sistema envía al alumno siguiente al próximo docente con cupo.

| Página | Archivo | Para qué sirve |
|---|---|---|
| Acceso | `login.html` | Iniciar sesión como administrador |
| Inicio | `index.html` | Resumen: docentes, alumnos, cupos y ocupación por docente |
| Docentes | `docentes.html` | Registrar y eliminar docentes |
| Alumnos | `alumnos.html` | Registrar alumnos (se asignan solos) y buscarlos |
| Asignaciones | `asignaciones.html` | Ver quién asesora a quién, mover alumnos y **exportar a Excel** |
| Jurados | `jurados.html` | Ver cuántas veces cada docente fue asesor y jurado, y editar el jurado de cada expediente |

---

## 2. Antes de empezar: qué debes saber

Es un **sitio estático**: son solo archivos (HTML, CSS, JS e imágenes). No necesita servidor, base de datos ni instalación. Eso lo hace muy fácil de publicar, pero tiene consecuencias que conviene entender **antes** de subirlo:

- **Los datos se guardan en el navegador de cada persona** (`localStorage`), no en internet. Lo que registres en tu computadora **no aparece** en otra computadora, otro navegador o el celular de otra persona.
- Por eso, **el sistema está pensado para que lo use una sola persona (el administrador) desde un mismo equipo y navegador**.
- Si borras los datos de navegación (historial/caché/cookies) **se pierden los registros**. Haz un respaldo con **Exportar a Excel** de forma periódica.
- El usuario y la contraseña están dentro del código, así que **protegen la interfaz pero no son seguridad real** (ver [sección 7](#7-limitaciones-importantes)). No subas datos sensibles (DNI, notas, etc.).
- Se necesita **conexión a internet** para cargar la tipografía (Google Fonts). Sin internet el sistema funciona igual, solo con otra letra.

---

## 3. Publicar el sistema en la web

### Paso previo (para cualquier opción): preparar los archivos

1. **Descomprime** el archivo `.zip` que recibiste.
2. Entra a la carpeta hasta encontrar **`index.html`**. Esa es la carpeta que debes subir. Dentro debe verse así:

```
index.html
login.html
docentes.html
alumnos.html
asignaciones.html
README.md
MANUAL-DE-USUARIO.md
assets/
   css/
   img/
   js/
```

> ⚠️ **Error muy común:** subir la carpeta *contenedora* en lugar de su contenido. `index.html` debe quedar **en la raíz** del sitio, no dentro de otra subcarpeta. Si al abrir la web ves "404" o una lista de archivos, casi seguro es esto.

> ⚠️ **No subas el `.zip`.** Los servicios web no lo descomprimen: sube los archivos ya extraídos.

---

### Opción A · GitHub Pages (gratis, recomendada)

Necesitas una cuenta gratuita en [github.com](https://github.com). No hace falta instalar nada.

**1. Crear el repositorio**
1. Inicia sesión en GitHub y pulsa el botón **+** (arriba a la derecha) → **New repository**.
2. En *Repository name* escribe un nombre sin espacios, por ejemplo `asignacion-asesores`.
3. Marca **Public** (GitHub Pages gratis requiere repositorio público).
4. Pulsa **Create repository**.

**2. Subir los archivos**
1. En la página del repositorio nuevo, pulsa el enlace **uploading an existing file**.
2. Abre la carpeta del proyecto en tu computadora, **selecciona todo su contenido** (`index.html`, `login.html`, …, y la carpeta `assets`) y **arrástralo** a la ventana del navegador.
3. Espera a que terminen de cargar (las carpetas también deben aparecer).
4. Abajo, pulsa **Commit changes**.

**3. Activar la publicación**
1. Ve a **Settings** (pestaña del repositorio) → **Pages** (menú izquierdo).
2. En *Build and deployment* → *Source* elige **Deploy from a branch**.
3. En *Branch* elige **main** y la carpeta **/ (root)**. Pulsa **Save**.
4. Espera 1 a 3 minutos y recarga la página: aparecerá el enlace de tu sitio:

```
https://TU-USUARIO.github.io/asignacion-asesores/
```

**4. Entrar al sistema:** abre ese enlace y agrega `login.html` si no te redirige solo.

**Para actualizar algo después:** entra al repositorio → **Add file → Upload files**, sube el archivo nuevo con el mismo nombre (reemplaza al anterior) y **Commit changes**. En unos minutos se actualiza el sitio.

---

### Opción B · Netlify Drop (la más rápida, 1 minuto)

1. Entra a **https://app.netlify.com/drop** (puedes registrarte gratis con tu correo).
2. **Arrastra la carpeta** que contiene `index.html` a la zona indicada.
3. Netlify te entrega un enlace tipo `https://nombre-aleatorio.netlify.app`. Ya está publicado.
4. (Opcional) En **Site configuration → Change site name** puedes poner un nombre más fácil de recordar.

> Si no creas cuenta, el sitio es temporal y se elimina en pocas horas. **Regístrate** para que sea permanente.

---

### Opción C · Hosting de la universidad (cPanel / FTP)

Si la universidad o tu proveedor te dio un hosting:

1. Entra al **cPanel** → **Administrador de archivos** (File Manager).
2. Abre la carpeta **`public_html`** (o la carpeta del dominio/subdominio indicada).
3. Pulsa **Cargar** (Upload) y sube todos los archivos, o sube un `.zip` y usa **Extraer** (Extract) dentro de `public_html`.
4. Verifica que `index.html` quede **directamente** dentro de `public_html` (o de la subcarpeta que quieras usar).
5. Abre tu dominio en el navegador.

Con FTP (FileZilla u otro) el procedimiento es igual: conéctate y copia el **contenido** de la carpeta a `public_html`.

---

## 4. Primer ingreso y cambio de contraseña

### Credenciales actuales

| Campo | Valor |
|---|---|
| Usuario | `admin@unheval.edu.pe` |
| Contraseña | `252421` |

### Cámbialas ANTES de publicar

Cualquiera con conocimientos básicos puede leer el código de la página y ver la contraseña. Al menos cámbiala por una propia:

1. Abre el archivo **`assets/js/auth.js`** con el Bloc de notas (o VS Code).
2. En la **primera línea de código** busca:

```js
const ADMIN={user:'admin@unheval.edu.pe',pass:'252421',nombre:'Administrador'};
```

3. Cambia `user` y `pass` por los tuyos, **respetando las comillas simples** y sin dejar espacios:

```js
const ADMIN={user:'tucorreo@unheval.edu.pe',pass:'UnaClaveMasLarga#2026',nombre:'Administrador'};
```

4. Guarda el archivo y **súbelo de nuevo** (reemplazando al anterior) siguiendo el paso de "actualizar" de tu opción de publicación.

> El usuario no distingue mayúsculas de minúsculas; la contraseña **sí**.

### Cómo ingresar

1. Abre el enlace de tu sitio. Te llevará a **Acceso de administrador**.
2. Escribe usuario y contraseña. El ícono del ojo permite ver la contraseña que escribes.
3. Marca **«Mantener sesión iniciada en este equipo»** solo si es tu computadora personal (la sesión dura 7 días). Sin marcarlo, la sesión se cierra al cerrar la pestaña.
4. Pulsa **Ingresar**.

**Si te equivocas 5 veces seguidas**, el formulario se bloquea **30 segundos**. Espera y vuelve a intentar.

---

## 5. Guía de uso del sistema

### 5.1 Pantalla general

A la izquierda está el **menú**: Inicio, Docentes, Alumnos, Asignaciones, Jurados. Al pie hay dos botones:

- **Restaurar datos iniciales:** reemplaza **todo** lo que hayas registrado por los datos con que viene el sistema (23 docentes, entre asesores y jurados, y 21 alumnos con su asesor, tomados de `ASESOR_Y_JURADOS_2026.xlsx`). Pide confirmación. Úsalo solo si quieres volver al estado inicial.
- **Cerrar sesión:** sale del sistema.

Arriba aparecen la fecha de hoy y tu usuario.

### 5.2 Inicio

Muestra de un vistazo:

- **Docentes** registrados y **Alumnos** registrados.
- **Asignados** y **En espera (sin cupo)**.
- **Cupos libres** (capacidad total menos alumnos asignados).
- **Ocupación por docente:** barras que se llenan hasta 10. Cambian de color cuando el docente está casi lleno (8 o más) y cuando está **completo (10/10)**.

### 5.3 Docentes · registrar un docente

1. Entra a **Docentes**.
2. Completa los tres campos: **Nombre completo**, **Línea de investigación**, **Correo**.
3. Pulsa **Agregar docente**.
4. Aparece un aviso. Si había alumnos en espera, **se asignan automáticamente** al nuevo docente y el aviso indica cuántos.

> **Consejo:** escribe la *línea de investigación* siempre igual (por ejemplo "Educación e innovación"). El sistema compara el texto para asignar docente y alumno de la misma línea.

La tabla muestra cuántos alumnos tiene cada docente (`3/10`) y marca **lleno** al llegar a 10.

**Eliminar un docente:** pulsa **Eliminar** en su fila y confirma. Sus alumnos quedan sin asignar y el sistema intenta **reubicarlos** en otros docentes con cupo; los que no tengan lugar pasan a **En espera**.

### 5.4 Alumnos · registrar un alumno

1. Entra a **Alumnos**.
2. Completa: **Nombre**, **Programa** (ej. *Maestría en Educación*), **Título del trabajo** y **Línea de investigación** (al escribir, el campo sugiere las líneas de los docentes ya registrados).
3. Pulsa **Registrar y asignar**.
4. El sistema muestra a qué docente fue asignado. Si **no hay cupos**, el alumno queda **En espera**: registra un docente nuevo y se asignará solo.

**Buscar:** usa el cuadro *Buscar alumno, programa o trabajo…*; la tabla se filtra mientras escribes.

**Eliminar un alumno:** botón **Eliminar** en su fila. Al liberar un cupo, los alumnos en espera se asignan automáticamente.

### 5.5 Asignaciones · revisar, mover y exportar

La página muestra una **tarjeta por docente** con sus alumnos y el contador (`7/10`). Si existen alumnos sin docente, aparecen en una tarjeta final llamada **En espera**.

- **Reasignar a un alumno:** en la lista desplegable que está a la derecha de su nombre elige otro docente. Los docentes completos aparecen **deshabilitados** ("lleno"). Elegir **Sin asignar** lo pasa a espera.
- **Asignar pendientes:** pulsa este botón para que el sistema intente ubicar a todos los alumnos en espera (útil después de crear cupos).
- **Exportar a Excel:** descarga un archivo `Asignacion_Docentes_AAAA-MM-DD.xlsx` con **dos hojas**:
  1. **Asignaciones:** N°, alumno, programa, título del trabajo, línea, docente asesor y estado.
  2. **Resumen docentes:** alumnos asignados, cupos libres, ocupación y estado de cada docente, con totales.

> **Haz una exportación a Excel con regularidad**: es tu respaldo y el documento que puedes compartir o imprimir.

---

### 5.6 Jurados · conteo y designación

La página **Jurados** tiene dos tablas y un buscador (por docente o alumno):

- **Conteo por docente:** cuántas veces cada docente fue **Asesor**, **Presidente**, **Secretario** y **Vocal**, con el **total jurado** (Presidente + Secretario + Vocal) y el **total general** (Asesor + Jurado). Se ordena de mayor a menor participación.
- **Expedientes:** una fila por alumno con su **fecha**, su **asesor** y las tres listas desplegables del jurado. Puedes cambiar la fecha y reasignar cualquier cargo; los conteos se actualizan al instante.
- **Validaciones:** el asesor no puede ser jurado del mismo expediente y un docente no puede ocupar dos cargos en el mismo jurado (esas opciones aparecen deshabilitadas).
- **Exportar a Excel:** el archivo incluye ahora dos hojas más, **Jurados** (expedientes con asesor y jurado) y **Conteo asesor y jurado**.

Los datos iniciales (21 expedientes, 23 docentes) vienen de `ASESOR_Y_JURADOS_2026.xlsx`. En cada expediente, el primer jurado del Excel es el Presidente, el segundo el Secretario y el tercero el Vocal.

---

## 6. Reglas de asignación automática

Cuando se registra un alumno (o se pulsa **Asignar pendientes**), el sistema:

1. Descarta a los docentes que ya tienen **10 alumnos**.
2. Si hay docentes con **la misma línea de investigación** que el alumno (se ignoran mayúsculas/minúsculas), elige solo entre ellos. Si no hay ninguno, elige entre todos los que tengan cupo.
3. De ese grupo, elige al docente con **menos alumnos** para repartir la carga.
4. Si no queda ningún docente con cupo, el alumno pasa a **En espera**.

Un cambio manual en **Asignaciones** siempre es posible mientras el docente elegido tenga cupo.

---

## 7. Limitaciones importantes

| Tema | Qué significa |
|---|---|
| Datos solo en el navegador | No se comparten entre equipos ni usuarios. Cada navegador tiene su propia información. |
| Borrado accidental | Limpiar datos del navegador elimina los registros. Respalda con **Exportar a Excel**. |
| Modo incógnito | Al cerrar la ventana se pierde todo. No lo uses para trabajar. |
| Seguridad del acceso | Usuario y contraseña viajan en el código JavaScript: sirven para evitar accesos casuales, **no** para proteger información confidencial. |
| Un solo administrador | Existe una única cuenta. |
| Sitio público | En GitHub Pages gratuito el repositorio y la web son públicos. No incluyas datos personales reales en los archivos. |

Si en el futuro necesitan **varios usuarios, datos compartidos entre equipos o seguridad real**, el sistema debe ampliarse con un servidor y una base de datos.

---

## 8. Solución de problemas

| Problema | Causa probable | Solución |
|---|---|---|
| Veo **404** o "Page not found" | `index.html` no está en la raíz o Pages aún no termina de publicar | Revisa la estructura de archivos (sección 3) y espera 3 minutos |
| La página sale sin colores ni formato | La carpeta `assets` no se subió o cambió de nombre | Sube `assets/css/style.css` y respeta las mayúsculas/minúsculas |
| Faltan el logo o el fondo | La carpeta `assets/img` no se subió | Sube `logo.png` y `fondo.jpg` dentro de `assets/img/` |
| No pasa del login / vuelve al login | Navegador bloquea el almacenamiento local o cookies | Sal del modo incógnito y permite datos del sitio en el navegador |
| "Usuario o contraseña incorrectos" | Credenciales distintas a las de `auth.js` | Revisa el archivo `auth.js` publicado (¿subiste la versión editada?) |
| "Espera 30 s" | 5 intentos fallidos | Espera a que termine el contador |
| Mis datos desaparecieron | Se limpió el navegador, se usó otro equipo o navegador, o se pulsó *Restaurar datos iniciales* | Usa siempre el mismo equipo/navegador; recupera con tu último Excel (hay que volver a registrar) |
| Cambié un archivo pero sigue igual | Caché del navegador | Pulsa **Ctrl + F5** (o **Cmd + Shift + R** en Mac) |
| El Excel no se descarga | El navegador bloqueó la descarga | Permite descargas para el sitio |
| Un alumno no se asigna al docente de su línea | La línea está escrita distinta (ej. "Educacion" vs "Educación") | Escríbela igual en ambos registros |

---

## 9. Lista de verificación final

Antes de dar el enlace a otras personas:

- [ ] Subí el **contenido** de la carpeta (no el `.zip`) y `index.html` está en la raíz.
- [ ] Carga con logo, colores y fondo correctos.
- [ ] **Cambié el usuario y la contraseña** en `assets/js/auth.js`.
- [ ] Probé iniciar y cerrar sesión.
- [ ] Probé registrar un docente, un alumno y exportar a Excel.
- [ ] Verifiqué que los **datos iniciales** (docentes y alumnos) son los correctos.
- [ ] Anoté el enlace del sitio y quién será el único que lo administra.
- [ ] Hay un hábito de respaldo: exportar a Excel de forma periódica.

---

*Universidad Nacional Hermilio Valdizán · Posgrado*
