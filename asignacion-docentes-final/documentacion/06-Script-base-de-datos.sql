-- =====================================================================
--  UNHEVAL · Sistema de Asignación de Asesores de Posgrado
--  06 · Script de la base de datos (PostgreSQL 12 o superior)
-- =====================================================================
--  NOTA IMPORTANTE
--  La versión actual del sistema es un sitio estático: guarda sus datos
--  en el navegador (localStorage, clave "asignacion-docentes-v4") y NO
--  usa un servidor de base de datos. Este script es el modelo relacional
--  EQUIVALENTE de esos mismos datos, con las mismas reglas de negocio
--  (cupo máximo de 10 alumnos por docente, asignación automática y jurado de
--  tres cargos: Presidente, Secretario y Vocal),
--  listo para migrar el sistema a un servidor cuando se requiera.
--
--  Uso:
--     createdb asignacion_docentes
--     psql -d asignacion_docentes -f 06-Script-base-de-datos.sql
--
--  El script es re-ejecutable: elimina y vuelve a crear los objetos.
-- =====================================================================

BEGIN;

DROP VIEW      IF EXISTS v_asignaciones, v_ocupacion_docentes, v_resumen, v_expedientes, v_conteo_docentes CASCADE;
DROP FUNCTION  IF EXISTS fn_asignar_pendientes(), fn_elegir_docente(TEXT), fn_validar_cupo(), fn_validar_jurado() CASCADE;
DROP TABLE     IF EXISTS jurado_alumno, alumno, docente, administrador, parametro CASCADE;

-- ---------------------------------------------------------------------
-- 1. PARÁMETROS DEL SISTEMA (constante MAX = 10 del código)
-- ---------------------------------------------------------------------
CREATE TABLE parametro (
    clave        VARCHAR(40)  PRIMARY KEY,
    valor        VARCHAR(100) NOT NULL,
    descripcion  VARCHAR(200)
);
INSERT INTO parametro (clave, valor, descripcion) VALUES
    ('CUPO_MAXIMO', '10', 'Máximo de alumnos que puede asesorar un docente');

-- ---------------------------------------------------------------------
-- 2. ADMINISTRADOR (equivale a la constante ADMIN de auth.js)
--    La contraseña se guarda como hash (crypt/bcrypt), nunca en texto.
-- ---------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE administrador (
    id_administrador SERIAL       PRIMARY KEY,
    usuario          VARCHAR(120) NOT NULL UNIQUE,
    clave_hash       TEXT         NOT NULL,
    nombre           VARCHAR(80)  NOT NULL DEFAULT 'Administrador',
    activo           BOOLEAN      NOT NULL DEFAULT TRUE,
    creado_en        TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- 3. DOCENTE
-- ---------------------------------------------------------------------
CREATE TABLE docente (
    id_docente  SERIAL       PRIMARY KEY,
    nombre      VARCHAR(150) NOT NULL,
    linea       VARCHAR(120) NOT NULL,
    email       VARCHAR(150),
    celular     VARCHAR(20),
    creado_en   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uq_docente_email UNIQUE (email),
    CONSTRAINT ck_docente_email CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);
CREATE INDEX ix_docente_linea ON docente (lower(linea));

-- ---------------------------------------------------------------------
-- 4. ALUMNO  (id_docente NULL = "En espera")
-- ---------------------------------------------------------------------
CREATE TABLE alumno (
    id_alumno   SERIAL       PRIMARY KEY,
    nombre      VARCHAR(150) NOT NULL,
    programa    VARCHAR(150) NOT NULL,
    trabajo     VARCHAR(300) NOT NULL,
    linea       VARCHAR(120) NOT NULL,
    fecha_asignacion DATE    NOT NULL DEFAULT CURRENT_DATE,
    id_docente  INTEGER      REFERENCES docente (id_docente) ON DELETE SET NULL,
    creado_en   TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX ix_alumno_docente ON alumno (id_docente);

-- ---------------------------------------------------------------------
-- 4b. JURADO DEL EXPEDIENTE (un alumno = un expediente)
--     Tres cargos exactos: Presidente, Secretario y Vocal. Un docente no
--     puede repetirse en el mismo expediente ni ser a la vez asesor y jurado.
-- ---------------------------------------------------------------------
CREATE TABLE jurado_alumno (
    id_alumno   INTEGER     NOT NULL REFERENCES alumno  (id_alumno)  ON DELETE CASCADE,
    cargo       VARCHAR(12) NOT NULL CHECK (cargo IN ('Presidente', 'Secretario', 'Vocal')),
    id_docente  INTEGER     NOT NULL REFERENCES docente (id_docente) ON DELETE CASCADE,
    PRIMARY KEY (id_alumno, cargo),
    CONSTRAINT uq_jurado_docente UNIQUE (id_alumno, id_docente)
);
CREATE INDEX ix_jurado_docente ON jurado_alumno (id_docente);

CREATE FUNCTION fn_validar_jurado() RETURNS trigger AS $$
BEGIN
    IF EXISTS (SELECT 1 FROM alumno
                WHERE id_alumno = NEW.id_alumno AND id_docente = NEW.id_docente) THEN
        RAISE EXCEPTION 'El asesor no puede ser jurado del mismo expediente.'
              USING ERRCODE = 'check_violation';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tg_validar_jurado
BEFORE INSERT OR UPDATE ON jurado_alumno
FOR EACH ROW EXECUTE FUNCTION fn_validar_jurado();

-- ---------------------------------------------------------------------
-- 5. REGLA: un docente no puede superar el cupo máximo
-- ---------------------------------------------------------------------
CREATE FUNCTION fn_validar_cupo() RETURNS trigger AS $$
DECLARE
    v_max   INTEGER;
    v_total INTEGER;
BEGIN
    IF NEW.id_docente IS NULL THEN
        RETURN NEW;
    END IF;
    SELECT valor::INTEGER INTO v_max FROM parametro WHERE clave = 'CUPO_MAXIMO';
    SELECT count(*) INTO v_total
      FROM alumno
     WHERE id_docente = NEW.id_docente
       AND id_alumno IS DISTINCT FROM NEW.id_alumno;
    IF v_total >= v_max THEN
        RAISE EXCEPTION 'El docente % ya tiene % alumnos (cupo máximo).', NEW.id_docente, v_max
              USING ERRCODE = 'check_violation';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tg_validar_cupo
BEFORE INSERT OR UPDATE OF id_docente ON alumno
FOR EACH ROW EXECUTE FUNCTION fn_validar_cupo();

-- ---------------------------------------------------------------------
-- 6. REGLA DE ASIGNACIÓN AUTOMÁTICA (equivale a pick() de data.js)
--    1) Solo docentes con cupo.  2) Prefiere la misma línea de
--    investigación (sin distinguir mayúsculas).  3) Elige al de menor
--    carga.  4) Si no hay cupo, devuelve NULL (alumno en espera).
-- ---------------------------------------------------------------------
CREATE FUNCTION fn_elegir_docente(p_linea TEXT) RETURNS INTEGER AS $$
    WITH max AS (SELECT valor::INTEGER AS v FROM parametro WHERE clave = 'CUPO_MAXIMO'),
    carga AS (
        SELECT d.id_docente,
               lower(d.linea) = lower(p_linea) AS misma_linea,
               count(a.id_alumno) AS total
          FROM docente d
          LEFT JOIN alumno a ON a.id_docente = d.id_docente
         GROUP BY d.id_docente, d.linea
        HAVING count(a.id_alumno) < (SELECT v FROM max)
    )
    SELECT id_docente
      FROM carga
     ORDER BY misma_linea DESC, total ASC, id_docente ASC
     LIMIT 1;
$$ LANGUAGE sql STABLE;

-- Asigna a todos los alumnos en espera; devuelve cuántos se asignaron
-- (equivale a autoAssign() y al botón «Asignar pendientes»).
CREATE FUNCTION fn_asignar_pendientes() RETURNS INTEGER AS $$
DECLARE
    r RECORD;
    v_doc INTEGER;
    n INTEGER := 0;
BEGIN
    FOR r IN SELECT id_alumno, linea FROM alumno WHERE id_docente IS NULL ORDER BY id_alumno LOOP
        v_doc := fn_elegir_docente(r.linea);
        IF v_doc IS NOT NULL THEN
            UPDATE alumno SET id_docente = v_doc WHERE id_alumno = r.id_alumno;
            n := n + 1;
        END IF;
    END LOOP;
    RETURN n;
END;
$$ LANGUAGE plpgsql;

-- ---------------------------------------------------------------------
-- 7. VISTAS (equivalen a las pantallas Inicio, Asignaciones y Excel)
-- ---------------------------------------------------------------------
CREATE VIEW v_ocupacion_docentes AS
SELECT d.id_docente,
       d.nombre,
       d.linea,
       d.email,
       count(a.id_alumno)                                        AS alumnos_asignados,
       p.valor::INTEGER - count(a.id_alumno)                     AS cupos_libres,
       round(count(a.id_alumno) * 100.0 / p.valor::INTEGER, 0)   AS ocupacion_pct,
       CASE WHEN count(a.id_alumno) >= p.valor::INTEGER
            THEN 'Completo' ELSE 'Con cupo' END                  AS estado
  FROM docente d
  CROSS JOIN (SELECT valor FROM parametro WHERE clave = 'CUPO_MAXIMO') p
  LEFT JOIN alumno a ON a.id_docente = d.id_docente
 GROUP BY d.id_docente, d.nombre, d.linea, d.email, p.valor;

CREATE VIEW v_asignaciones AS
SELECT a.id_alumno,
       a.nombre   AS alumno,
       a.programa,
       a.trabajo,
       a.linea,
       d.nombre   AS docente_asesor,
       CASE WHEN a.id_docente IS NULL THEN 'En espera' ELSE 'Asignado' END AS estado
  FROM alumno a
  LEFT JOIN docente d ON d.id_docente = a.id_docente
 ORDER BY d.nombre NULLS LAST, a.nombre;

CREATE VIEW v_resumen AS
SELECT (SELECT count(*) FROM docente)                                         AS docentes,
       (SELECT count(*) FROM alumno)                                          AS alumnos,
       (SELECT count(*) FROM alumno WHERE id_docente IS NOT NULL)             AS asignados,
       (SELECT count(*) FROM alumno WHERE id_docente IS NULL)                 AS en_espera,
       GREATEST((SELECT count(*) FROM docente) * (SELECT valor::INTEGER FROM parametro WHERE clave='CUPO_MAXIMO')
                - (SELECT count(*) FROM alumno WHERE id_docente IS NOT NULL), 0) AS cupos_libres;

CREATE VIEW v_expedientes AS
SELECT a.id_alumno,
       a.fecha_asignacion AS fecha,
       a.nombre           AS alumno,
       a.programa,
       a.trabajo,
       da.nombre          AS asesor,
       max(d.nombre) FILTER (WHERE j.cargo = 'Presidente') AS presidente,
       max(d.nombre) FILTER (WHERE j.cargo = 'Secretario') AS secretario,
       max(d.nombre) FILTER (WHERE j.cargo = 'Vocal')      AS vocal
  FROM alumno a
  LEFT JOIN docente da      ON da.id_docente = a.id_docente
  LEFT JOIN jurado_alumno j ON j.id_alumno   = a.id_alumno
  LEFT JOIN docente d       ON d.id_docente  = j.id_docente
 GROUP BY a.id_alumno, a.fecha_asignacion, a.nombre, a.programa, a.trabajo, da.nombre
 ORDER BY a.fecha_asignacion, a.nombre;

CREATE VIEW v_conteo_docentes AS
SELECT d.id_docente,
       d.nombre,
       (SELECT count(*) FROM alumno a WHERE a.id_docente = d.id_docente)                       AS asesor,
       count(*) FILTER (WHERE j.cargo = 'Presidente')                                          AS presidente,
       count(*) FILTER (WHERE j.cargo = 'Secretario')                                          AS secretario,
       count(*) FILTER (WHERE j.cargo = 'Vocal')                                               AS vocal,
       count(j.id_alumno)                                                                      AS total_jurado,
       (SELECT count(*) FROM alumno a WHERE a.id_docente = d.id_docente) + count(j.id_alumno)  AS total_general
  FROM docente d
  LEFT JOIN jurado_alumno j ON j.id_docente = d.id_docente
 GROUP BY d.id_docente, d.nombre
 ORDER BY total_general DESC, d.nombre;

-- ---------------------------------------------------------------------
-- 8. DATOS INICIALES
--    Administrador (misma cuenta que auth.js). CAMBIAR LA CLAVE al instalar.
-- ---------------------------------------------------------------------
INSERT INTO administrador (usuario, clave_hash, nombre)
VALUES ('admin@unheval.edu.pe', crypt('252421', gen_salt('bf')), 'Administrador');

--    Docentes (asesores y jurados de ASESOR_Y_JURADOS_2026.xlsx, los mismos 23 de data.js).
--    Los dos últimos no tienen correo ni celular en el archivo.
INSERT INTO docente (nombre, linea, email, celular) VALUES
 ('Dr. Miguel Alfredo Carrasco Muñoz', 'Psicología', 'miguelcarrasco@unheval.edu.pe', '995929990'),
 ('Dra. Flor Maria Ayala Albites', 'Psicología', 'fayala@unheval.edu.pe', '945991888'),
 ('Mg. Cecilia Vilma Martínez Morales', 'Psicología', 'cmartinez@unheval.edu.pe', '976270767'),
 ('Mg. Kathleen Santos Basilio', 'Psicología', 'ksantos@unheval.edu.pe', '986817004'),
 ('Mg. Jesus Aurelio Calle Ilizarbe', 'Psicología', 'jcalle@unheval.edu.pe', '992205188'),
 ('Mg. Leo Cisneros Martínez', 'Psicología', 'leocisneros@unheval.edu.pe', '999340449'),
 ('Mg. Mercedes Vilma Barrueta Santillán', 'Psicología', 'mbarrueta@unheval.edu.pe', '962626801'),
 ('Dra. Jeanette Susana Mendoza Loli', 'Psicología', 'smendoza@unheval.edu.pe', '962528610'),
 ('Dra. Lilia Lucy Campos Cornejo', 'Psicología', 'lcampos@unheval.edu.pe', '980580459'),
 ('Mg. Felix Dulio Sobrado Chavez', 'Psicología', 'fsobrado@unheval.edu.pe', '990902118'),
 ('Dr. Edilberto Enrique Suero Rojas', 'Psicología', 'enriquesuero@unheval.edu.pe', '962763438'),
 ('Mg. Ana María Victorio Valderrama', 'Psicología', 'avictorio@unheval.edu.pe', '962705794'),
 ('Mg. Elizabeth Chavez Huaman', 'Psicología', 'echavezh@unheval.edu.pe', '993887858'),
 ('Dra. Edith Haydee Beraun Quiñones', 'Psicología', 'eberaun@unheval.edu.pe', '961906048'),
 ('Mg. Crisanto Mallqui Cruz', 'Psicología', 'cmallqui@unheval.edu.pe', '998959506'),
 ('Mg. Katherine Joely Jaimes Rojas', 'Psicología', 'kjaimes@unheval.edu.pe', '927203599'),
 ('Dr. Reynaldo Marcial Ostos Miraval', 'Psicología', 'rostos@unheval.edu.pe', '943148467'),
 ('Mg. Serminian Francisca Vega Leon', 'Psicología', 'svega@unheval.edu.pe', '940037487'),
 ('Dr. Gabriel Leonardo Coletti Escobar', 'Psicología', 'coletti.escobar@unheval.edu.pe', '981611848'),
 ('Dra. Rosario Elva Sanchez Infantas', 'Psicología', 'rsanchez@unheval.edu.pe', '962748719'),
 ('Mg. Marvin Aguirre Gonzales', 'Psicología', 'magonzales@unheval.edu.pe', '970089580'),
 ('Dr. Fernando Soto Palomino', 'Psicología', NULL, NULL),
 ('Dr. Amancio Ricardo Rojas Cotrina', 'Psicología', NULL, NULL);

--    Alumnos con su asesor (id_docente = posición del docente en la lista anterior)
INSERT INTO alumno (nombre, programa, trabajo, linea, fecha_asignacion, id_docente) VALUES
 ('Himer Edwin Albino Ortega', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-03-20', 1),
 ('Jhosep Nino Tenorio Arones', 'Con mención en intervención…', 'Por definir', 'Psicología', '2026-03-23', 5),
 ('Jose Manuel Matos Espinoza', 'Con mención en intervención…', 'Por definir', 'Psicología', '2026-03-27', 8),
 ('Francisco Charly Rivera Vargas', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-03-27', 22),
 ('Andres Alfonso Miraval Claudio', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-04-09', 10),
 ('Christopher Luis Quijano Ramos', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-04-13', 5),
 ('María Verónica Vargas Valverde', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-05-22', 13),
 ('Floriza Marisol Caqui Acosta', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-05-22', 10),
 ('Carlos Miguel Mendoza Mallma', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-06-09', 1),
 ('Kareen Fiorella Herrera Narvaez', 'Jurídica y criminológica…', 'Por definir', 'Psicología', '2026-06-09', 10),
 ('Yon Luis Ayala Perez', 'Con mención en intervención…', 'Por definir', 'Psicología', '2026-07-10', 15),
 ('Wendy Oshin Estacio Rivera', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-07-20', 9),
 ('Ronald Jhon Almerco Martinez', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-07-30', 19),
 ('Jaidira Kaykana Pérez Pinedo', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-08-07', 7),
 ('Nisi Talita Arroyo Vizcaya', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-08-13', 23),
 ('Stephany Greys Cardenas Alazar', 'Con mención en intervención…', 'Por definir', 'Psicología', '2026-08-20', 5),
 ('Milagros Guadalupe Silva Zelada', 'Maestría en psicología jurídica y criminológica', 'Por definir', 'Psicología', '2026-09-24', 3),
 ('Jharitza Alejandrina Tafur Villanueva', 'Por definir', 'Sistema de protección…', 'Psicología', '2026-10-09', 19),
 ('Yuly Hinostroza Pablo', 'Con mención en intervención…', 'Por definir', 'Psicología', '2026-10-28', 5),
 ('Lois Macedo Mori', 'Doctorado en psicología', 'Por definir', 'Psicología', '2026-11-17', 1),
 ('Yeny Primitiva Rojas Pardo', 'Doctorado en psicología', 'Por definir', 'Psicología', '2026-11-17', 1);

--    Jurado de cada expediente (id_alumno = posición del alumno; id_docente = posición del docente).
--    Orden de las columnas del Excel: 1.º Presidente, 2.º Secretario, 3.º Vocal.
INSERT INTO jurado_alumno (id_alumno, cargo, id_docente) VALUES
 (1, 'Presidente', 2),
 (1, 'Secretario', 3),
 (1, 'Vocal', 4),
 (2, 'Presidente', 1),
 (2, 'Secretario', 6),
 (2, 'Vocal', 7),
 (3, 'Presidente', 9),
 (3, 'Secretario', 10),
 (3, 'Vocal', 4),
 (4, 'Presidente', 11),
 (4, 'Secretario', 10),
 (4, 'Vocal', 12),
 (5, 'Presidente', 1),
 (5, 'Secretario', 13),
 (5, 'Vocal', 4),
 (6, 'Presidente', 14),
 (6, 'Secretario', 15),
 (6, 'Vocal', 16),
 (7, 'Presidente', 9),
 (7, 'Secretario', 3),
 (7, 'Vocal', 6),
 (8, 'Presidente', 14),
 (8, 'Secretario', 12),
 (8, 'Vocal', 13),
 (9, 'Presidente', 2),
 (9, 'Secretario', 13),
 (9, 'Vocal', 16),
 (10, 'Presidente', 17),
 (10, 'Secretario', 6),
 (10, 'Vocal', 4),
 (11, 'Presidente', 9),
 (11, 'Secretario', 6),
 (11, 'Vocal', 16),
 (12, 'Presidente', 2),
 (12, 'Secretario', 13),
 (12, 'Vocal', 18),
 (13, 'Presidente', 20),
 (13, 'Secretario', 8),
 (13, 'Vocal', 16),
 (14, 'Presidente', 1),
 (14, 'Secretario', 14),
 (14, 'Vocal', 12),
 (15, 'Presidente', 2),
 (15, 'Secretario', 3),
 (15, 'Vocal', 13),
 (16, 'Presidente', 9),
 (16, 'Secretario', 15),
 (16, 'Vocal', 13),
 (17, 'Presidente', 17),
 (17, 'Secretario', 14),
 (17, 'Vocal', 7),
 (18, 'Presidente', 9),
 (18, 'Secretario', 5),
 (18, 'Vocal', 21),
 (19, 'Presidente', 11),
 (19, 'Secretario', 8),
 (19, 'Vocal', 7),
 (20, 'Presidente', 9),
 (20, 'Secretario', 20),
 (20, 'Vocal', 19),
 (21, 'Presidente', 2),
 (21, 'Secretario', 14),
 (21, 'Vocal', 17);

COMMIT;

-- ---------------------------------------------------------------------
-- 9. CONSULTAS ÚTILES
-- ---------------------------------------------------------------------
-- Resumen de la pantalla Inicio:        SELECT * FROM v_resumen;
-- Ocupación por docente:                SELECT * FROM v_ocupacion_docentes ORDER BY nombre;
-- Hoja «Asignaciones» del Excel:        SELECT * FROM v_asignaciones;
-- Hoja «Jurados» del Excel:             SELECT * FROM v_expedientes;
-- Hoja «Conteo asesor y jurado»:        SELECT * FROM v_conteo_docentes;
-- Designar un jurado (falla si repite docente o es el asesor):
--    INSERT INTO jurado_alumno (id_alumno, cargo, id_docente) VALUES (1, 'Vocal', 4);
-- Registrar alumno y asignarlo solo:
--    INSERT INTO alumno (nombre, programa, trabajo, linea)
--    VALUES ('Nombre', 'Programa', 'Título', 'Psicología') RETURNING id_alumno;
--    SELECT fn_asignar_pendientes();
-- Reasignar manualmente (falla si el docente está lleno):
--    UPDATE alumno SET id_docente = 5 WHERE id_alumno = 1;
-- Cambiar la clave del administrador:
--    UPDATE administrador SET clave_hash = crypt('NuevaClave#2026', gen_salt('bf'))
--     WHERE usuario = 'admin@unheval.edu.pe';
