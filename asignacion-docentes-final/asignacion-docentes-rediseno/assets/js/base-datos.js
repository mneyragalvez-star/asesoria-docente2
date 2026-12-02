// GENERADO desde ASESOR_Y_JURADOS_2026.xlsx · base-de-datos/
// Tablas separadas: docentes, alumnos, asesores (alumno→docente) y jurados (alumno+cargo→docente)
const BASE_DATOS={
 "docentes": [
  {
   "id_docente": 1,
   "nombre": "Dr. Miguel Alfredo Carrasco Muñoz",
   "linea": "Psicología",
   "email": "miguelcarrasco@unheval.edu.pe",
   "celular": "995929990"
  },
  {
   "id_docente": 2,
   "nombre": "Dra. Flor Maria Ayala Albites",
   "linea": "Psicología",
   "email": "fayala@unheval.edu.pe",
   "celular": "945991888"
  },
  {
   "id_docente": 3,
   "nombre": "Mg. Cecilia Vilma Martínez Morales",
   "linea": "Psicología",
   "email": "cmartinez@unheval.edu.pe",
   "celular": "976270767"
  },
  {
   "id_docente": 4,
   "nombre": "Mg. Kathleen Santos Basilio",
   "linea": "Psicología",
   "email": "ksantos@unheval.edu.pe",
   "celular": "986817004"
  },
  {
   "id_docente": 5,
   "nombre": "Mg. Jesus Aurelio Calle Ilizarbe",
   "linea": "Psicología",
   "email": "jcalle@unheval.edu.pe",
   "celular": "992205188"
  },
  {
   "id_docente": 6,
   "nombre": "Mg. Leo Cisneros Martínez",
   "linea": "Psicología",
   "email": "leocisneros@unheval.edu.pe",
   "celular": "999340449"
  },
  {
   "id_docente": 7,
   "nombre": "Mg. Mercedes Vilma Barrueta Santillán",
   "linea": "Psicología",
   "email": "mbarrueta@unheval.edu.pe",
   "celular": "962626801"
  },
  {
   "id_docente": 8,
   "nombre": "Dra. Jeanette Susana Mendoza Loli",
   "linea": "Psicología",
   "email": "smendoza@unheval.edu.pe",
   "celular": "962528610"
  },
  {
   "id_docente": 9,
   "nombre": "Dra. Lilia Lucy Campos Cornejo",
   "linea": "Psicología",
   "email": "lcampos@unheval.edu.pe",
   "celular": "980580459"
  },
  {
   "id_docente": 10,
   "nombre": "Mg. Felix Dulio Sobrado Chavez",
   "linea": "Psicología",
   "email": "fsobrado@unheval.edu.pe",
   "celular": "990902118"
  },
  {
   "id_docente": 11,
   "nombre": "Dr. Edilberto Enrique Suero Rojas",
   "linea": "Psicología",
   "email": "enriquesuero@unheval.edu.pe",
   "celular": "962763438"
  },
  {
   "id_docente": 12,
   "nombre": "Mg. Ana María Victorio Valderrama",
   "linea": "Psicología",
   "email": "avictorio@unheval.edu.pe",
   "celular": "962705794"
  },
  {
   "id_docente": 13,
   "nombre": "Mg. Elizabeth Chavez Huaman",
   "linea": "Psicología",
   "email": "echavezh@unheval.edu.pe",
   "celular": "993887858"
  },
  {
   "id_docente": 14,
   "nombre": "Dra. Edith Haydee Beraun Quiñones",
   "linea": "Psicología",
   "email": "eberaun@unheval.edu.pe",
   "celular": "961906048"
  },
  {
   "id_docente": 15,
   "nombre": "Mg. Crisanto Mallqui Cruz",
   "linea": "Psicología",
   "email": "cmallqui@unheval.edu.pe",
   "celular": "998959506"
  },
  {
   "id_docente": 16,
   "nombre": "Mg. Katherine Joely Jaimes Rojas",
   "linea": "Psicología",
   "email": "kjaimes@unheval.edu.pe",
   "celular": "927203599"
  },
  {
   "id_docente": 17,
   "nombre": "Dr. Reynaldo Marcial Ostos Miraval",
   "linea": "Psicología",
   "email": "rostos@unheval.edu.pe",
   "celular": "943148467"
  },
  {
   "id_docente": 18,
   "nombre": "Mg. Serminian Francisca Vega Leon",
   "linea": "Psicología",
   "email": "svega@unheval.edu.pe",
   "celular": "940037487"
  },
  {
   "id_docente": 19,
   "nombre": "Dr. Gabriel Leonardo Coletti Escobar",
   "linea": "Psicología",
   "email": "coletti.escobar@unheval.edu.pe",
   "celular": "981611848"
  },
  {
   "id_docente": 20,
   "nombre": "Dra. Rosario Elva Sanchez Infantas",
   "linea": "Psicología",
   "email": "rsanchez@unheval.edu.pe",
   "celular": "962748719"
  },
  {
   "id_docente": 21,
   "nombre": "Mg. Marvin Aguirre Gonzales",
   "linea": "Psicología",
   "email": "magonzales@unheval.edu.pe",
   "celular": "970089580"
  },
  {
   "id_docente": 22,
   "nombre": "Dr. Fernando Soto Palomino",
   "linea": "Psicología",
   "email": "",
   "celular": ""
  },
  {
   "id_docente": 23,
   "nombre": "Dr. Amancio Ricardo Rojas Cotrina",
   "linea": "Psicología",
   "email": "",
   "celular": ""
  }
 ],
 "alumnos": [
  {
   "id_alumno": 1,
   "nombre": "Himer Edwin Albino Ortega",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 2,
   "nombre": "Jhosep Nino Tenorio Arones",
   "programa": "Con mención en intervención…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 3,
   "nombre": "Jose Manuel Matos Espinoza",
   "programa": "Con mención en intervención…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 4,
   "nombre": "Francisco Charly Rivera Vargas",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 5,
   "nombre": "Andres Alfonso Miraval Claudio",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 6,
   "nombre": "Christopher Luis Quijano Ramos",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 7,
   "nombre": "María Verónica Vargas Valverde",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 8,
   "nombre": "Floriza Marisol Caqui Acosta",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 9,
   "nombre": "Carlos Miguel Mendoza Mallma",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 10,
   "nombre": "Kareen Fiorella Herrera Narvaez",
   "programa": "Jurídica y criminológica…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 11,
   "nombre": "Yon Luis Ayala Perez",
   "programa": "Con mención en intervención…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 12,
   "nombre": "Wendy Oshin Estacio Rivera",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 13,
   "nombre": "Ronald Jhon Almerco Martinez",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 14,
   "nombre": "Jaidira Kaykana Pérez Pinedo",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 15,
   "nombre": "Nisi Talita Arroyo Vizcaya",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 16,
   "nombre": "Stephany Greys Cardenas Alazar",
   "programa": "Con mención en intervención…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 17,
   "nombre": "Milagros Guadalupe Silva Zelada",
   "programa": "Maestría en psicología jurídica y criminológica",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 18,
   "nombre": "Jharitza Alejandrina Tafur Villanueva",
   "programa": "Por definir",
   "trabajo": "Sistema de protección…",
   "linea": "Psicología"
  },
  {
   "id_alumno": 19,
   "nombre": "Yuly Hinostroza Pablo",
   "programa": "Con mención en intervención…",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 20,
   "nombre": "Lois Macedo Mori",
   "programa": "Doctorado en psicología",
   "trabajo": "Por definir",
   "linea": "Psicología"
  },
  {
   "id_alumno": 21,
   "nombre": "Yeny Primitiva Rojas Pardo",
   "programa": "Doctorado en psicología",
   "trabajo": "Por definir",
   "linea": "Psicología"
  }
 ],
 "asesores": [
  {
   "id_alumno": 1,
   "alumno": "Himer Edwin Albino Ortega",
   "id_docente": 1,
   "asesor": "Dr. Miguel Alfredo Carrasco Muñoz",
   "fecha_asignacion": "2026-03-20"
  },
  {
   "id_alumno": 2,
   "alumno": "Jhosep Nino Tenorio Arones",
   "id_docente": 5,
   "asesor": "Mg. Jesus Aurelio Calle Ilizarbe",
   "fecha_asignacion": "2026-03-23"
  },
  {
   "id_alumno": 3,
   "alumno": "Jose Manuel Matos Espinoza",
   "id_docente": 8,
   "asesor": "Dra. Jeanette Susana Mendoza Loli",
   "fecha_asignacion": "2026-03-27"
  },
  {
   "id_alumno": 4,
   "alumno": "Francisco Charly Rivera Vargas",
   "id_docente": 22,
   "asesor": "Dr. Fernando Soto Palomino",
   "fecha_asignacion": "2026-03-27"
  },
  {
   "id_alumno": 5,
   "alumno": "Andres Alfonso Miraval Claudio",
   "id_docente": 10,
   "asesor": "Mg. Felix Dulio Sobrado Chavez",
   "fecha_asignacion": "2026-04-09"
  },
  {
   "id_alumno": 6,
   "alumno": "Christopher Luis Quijano Ramos",
   "id_docente": 5,
   "asesor": "Mg. Jesus Aurelio Calle Ilizarbe",
   "fecha_asignacion": "2026-04-13"
  },
  {
   "id_alumno": 7,
   "alumno": "María Verónica Vargas Valverde",
   "id_docente": 13,
   "asesor": "Mg. Elizabeth Chavez Huaman",
   "fecha_asignacion": "2026-05-22"
  },
  {
   "id_alumno": 8,
   "alumno": "Floriza Marisol Caqui Acosta",
   "id_docente": 10,
   "asesor": "Mg. Felix Dulio Sobrado Chavez",
   "fecha_asignacion": "2026-05-22"
  },
  {
   "id_alumno": 9,
   "alumno": "Carlos Miguel Mendoza Mallma",
   "id_docente": 1,
   "asesor": "Dr. Miguel Alfredo Carrasco Muñoz",
   "fecha_asignacion": "2026-06-09"
  },
  {
   "id_alumno": 10,
   "alumno": "Kareen Fiorella Herrera Narvaez",
   "id_docente": 10,
   "asesor": "Mg. Felix Dulio Sobrado Chavez",
   "fecha_asignacion": "2026-06-09"
  },
  {
   "id_alumno": 11,
   "alumno": "Yon Luis Ayala Perez",
   "id_docente": 15,
   "asesor": "Mg. Crisanto Mallqui Cruz",
   "fecha_asignacion": "2026-07-10"
  },
  {
   "id_alumno": 12,
   "alumno": "Wendy Oshin Estacio Rivera",
   "id_docente": 9,
   "asesor": "Dra. Lilia Lucy Campos Cornejo",
   "fecha_asignacion": "2026-07-20"
  },
  {
   "id_alumno": 13,
   "alumno": "Ronald Jhon Almerco Martinez",
   "id_docente": 19,
   "asesor": "Dr. Gabriel Leonardo Coletti Escobar",
   "fecha_asignacion": "2026-07-30"
  },
  {
   "id_alumno": 14,
   "alumno": "Jaidira Kaykana Pérez Pinedo",
   "id_docente": 7,
   "asesor": "Mg. Mercedes Vilma Barrueta Santillán",
   "fecha_asignacion": "2026-08-07"
  },
  {
   "id_alumno": 15,
   "alumno": "Nisi Talita Arroyo Vizcaya",
   "id_docente": 23,
   "asesor": "Dr. Amancio Ricardo Rojas Cotrina",
   "fecha_asignacion": "2026-08-13"
  },
  {
   "id_alumno": 16,
   "alumno": "Stephany Greys Cardenas Alazar",
   "id_docente": 5,
   "asesor": "Mg. Jesus Aurelio Calle Ilizarbe",
   "fecha_asignacion": "2026-08-20"
  },
  {
   "id_alumno": 17,
   "alumno": "Milagros Guadalupe Silva Zelada",
   "id_docente": 3,
   "asesor": "Mg. Cecilia Vilma Martínez Morales",
   "fecha_asignacion": "2026-09-24"
  },
  {
   "id_alumno": 18,
   "alumno": "Jharitza Alejandrina Tafur Villanueva",
   "id_docente": 19,
   "asesor": "Dr. Gabriel Leonardo Coletti Escobar",
   "fecha_asignacion": "2026-10-09"
  },
  {
   "id_alumno": 19,
   "alumno": "Yuly Hinostroza Pablo",
   "id_docente": 5,
   "asesor": "Mg. Jesus Aurelio Calle Ilizarbe",
   "fecha_asignacion": "2026-10-28"
  },
  {
   "id_alumno": 20,
   "alumno": "Lois Macedo Mori",
   "id_docente": 1,
   "asesor": "Dr. Miguel Alfredo Carrasco Muñoz",
   "fecha_asignacion": "2026-11-17"
  },
  {
   "id_alumno": 21,
   "alumno": "Yeny Primitiva Rojas Pardo",
   "id_docente": 1,
   "asesor": "Dr. Miguel Alfredo Carrasco Muñoz",
   "fecha_asignacion": "2026-11-17"
  }
 ],
 "jurados": [
  {
   "id_alumno": 1,
   "alumno": "Himer Edwin Albino Ortega",
   "cargo": "Presidente",
   "id_docente": 2,
   "jurado": "Dra. Flor Maria Ayala Albites"
  },
  {
   "id_alumno": 1,
   "alumno": "Himer Edwin Albino Ortega",
   "cargo": "Secretario",
   "id_docente": 3,
   "jurado": "Mg. Cecilia Vilma Martínez Morales"
  },
  {
   "id_alumno": 1,
   "alumno": "Himer Edwin Albino Ortega",
   "cargo": "Vocal",
   "id_docente": 4,
   "jurado": "Mg. Kathleen Santos Basilio"
  },
  {
   "id_alumno": 2,
   "alumno": "Jhosep Nino Tenorio Arones",
   "cargo": "Presidente",
   "id_docente": 1,
   "jurado": "Dr. Miguel Alfredo Carrasco Muñoz"
  },
  {
   "id_alumno": 2,
   "alumno": "Jhosep Nino Tenorio Arones",
   "cargo": "Secretario",
   "id_docente": 6,
   "jurado": "Mg. Leo Cisneros Martínez"
  },
  {
   "id_alumno": 2,
   "alumno": "Jhosep Nino Tenorio Arones",
   "cargo": "Vocal",
   "id_docente": 7,
   "jurado": "Mg. Mercedes Vilma Barrueta Santillán"
  },
  {
   "id_alumno": 3,
   "alumno": "Jose Manuel Matos Espinoza",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 3,
   "alumno": "Jose Manuel Matos Espinoza",
   "cargo": "Secretario",
   "id_docente": 10,
   "jurado": "Mg. Felix Dulio Sobrado Chavez"
  },
  {
   "id_alumno": 3,
   "alumno": "Jose Manuel Matos Espinoza",
   "cargo": "Vocal",
   "id_docente": 4,
   "jurado": "Mg. Kathleen Santos Basilio"
  },
  {
   "id_alumno": 4,
   "alumno": "Francisco Charly Rivera Vargas",
   "cargo": "Presidente",
   "id_docente": 11,
   "jurado": "Dr. Edilberto Enrique Suero Rojas"
  },
  {
   "id_alumno": 4,
   "alumno": "Francisco Charly Rivera Vargas",
   "cargo": "Secretario",
   "id_docente": 10,
   "jurado": "Mg. Felix Dulio Sobrado Chavez"
  },
  {
   "id_alumno": 4,
   "alumno": "Francisco Charly Rivera Vargas",
   "cargo": "Vocal",
   "id_docente": 12,
   "jurado": "Mg. Ana María Victorio Valderrama"
  },
  {
   "id_alumno": 5,
   "alumno": "Andres Alfonso Miraval Claudio",
   "cargo": "Presidente",
   "id_docente": 1,
   "jurado": "Dr. Miguel Alfredo Carrasco Muñoz"
  },
  {
   "id_alumno": 5,
   "alumno": "Andres Alfonso Miraval Claudio",
   "cargo": "Secretario",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 5,
   "alumno": "Andres Alfonso Miraval Claudio",
   "cargo": "Vocal",
   "id_docente": 4,
   "jurado": "Mg. Kathleen Santos Basilio"
  },
  {
   "id_alumno": 6,
   "alumno": "Christopher Luis Quijano Ramos",
   "cargo": "Presidente",
   "id_docente": 14,
   "jurado": "Dra. Edith Haydee Beraun Quiñones"
  },
  {
   "id_alumno": 6,
   "alumno": "Christopher Luis Quijano Ramos",
   "cargo": "Secretario",
   "id_docente": 15,
   "jurado": "Mg. Crisanto Mallqui Cruz"
  },
  {
   "id_alumno": 6,
   "alumno": "Christopher Luis Quijano Ramos",
   "cargo": "Vocal",
   "id_docente": 16,
   "jurado": "Mg. Katherine Joely Jaimes Rojas"
  },
  {
   "id_alumno": 7,
   "alumno": "María Verónica Vargas Valverde",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 7,
   "alumno": "María Verónica Vargas Valverde",
   "cargo": "Secretario",
   "id_docente": 3,
   "jurado": "Mg. Cecilia Vilma Martínez Morales"
  },
  {
   "id_alumno": 7,
   "alumno": "María Verónica Vargas Valverde",
   "cargo": "Vocal",
   "id_docente": 6,
   "jurado": "Mg. Leo Cisneros Martínez"
  },
  {
   "id_alumno": 8,
   "alumno": "Floriza Marisol Caqui Acosta",
   "cargo": "Presidente",
   "id_docente": 14,
   "jurado": "Dra. Edith Haydee Beraun Quiñones"
  },
  {
   "id_alumno": 8,
   "alumno": "Floriza Marisol Caqui Acosta",
   "cargo": "Secretario",
   "id_docente": 12,
   "jurado": "Mg. Ana María Victorio Valderrama"
  },
  {
   "id_alumno": 8,
   "alumno": "Floriza Marisol Caqui Acosta",
   "cargo": "Vocal",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 9,
   "alumno": "Carlos Miguel Mendoza Mallma",
   "cargo": "Presidente",
   "id_docente": 2,
   "jurado": "Dra. Flor Maria Ayala Albites"
  },
  {
   "id_alumno": 9,
   "alumno": "Carlos Miguel Mendoza Mallma",
   "cargo": "Secretario",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 9,
   "alumno": "Carlos Miguel Mendoza Mallma",
   "cargo": "Vocal",
   "id_docente": 16,
   "jurado": "Mg. Katherine Joely Jaimes Rojas"
  },
  {
   "id_alumno": 10,
   "alumno": "Kareen Fiorella Herrera Narvaez",
   "cargo": "Presidente",
   "id_docente": 17,
   "jurado": "Dr. Reynaldo Marcial Ostos Miraval"
  },
  {
   "id_alumno": 10,
   "alumno": "Kareen Fiorella Herrera Narvaez",
   "cargo": "Secretario",
   "id_docente": 6,
   "jurado": "Mg. Leo Cisneros Martínez"
  },
  {
   "id_alumno": 10,
   "alumno": "Kareen Fiorella Herrera Narvaez",
   "cargo": "Vocal",
   "id_docente": 4,
   "jurado": "Mg. Kathleen Santos Basilio"
  },
  {
   "id_alumno": 11,
   "alumno": "Yon Luis Ayala Perez",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 11,
   "alumno": "Yon Luis Ayala Perez",
   "cargo": "Secretario",
   "id_docente": 6,
   "jurado": "Mg. Leo Cisneros Martínez"
  },
  {
   "id_alumno": 11,
   "alumno": "Yon Luis Ayala Perez",
   "cargo": "Vocal",
   "id_docente": 16,
   "jurado": "Mg. Katherine Joely Jaimes Rojas"
  },
  {
   "id_alumno": 12,
   "alumno": "Wendy Oshin Estacio Rivera",
   "cargo": "Presidente",
   "id_docente": 2,
   "jurado": "Dra. Flor Maria Ayala Albites"
  },
  {
   "id_alumno": 12,
   "alumno": "Wendy Oshin Estacio Rivera",
   "cargo": "Secretario",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 12,
   "alumno": "Wendy Oshin Estacio Rivera",
   "cargo": "Vocal",
   "id_docente": 18,
   "jurado": "Mg. Serminian Francisca Vega Leon"
  },
  {
   "id_alumno": 13,
   "alumno": "Ronald Jhon Almerco Martinez",
   "cargo": "Presidente",
   "id_docente": 20,
   "jurado": "Dra. Rosario Elva Sanchez Infantas"
  },
  {
   "id_alumno": 13,
   "alumno": "Ronald Jhon Almerco Martinez",
   "cargo": "Secretario",
   "id_docente": 8,
   "jurado": "Dra. Jeanette Susana Mendoza Loli"
  },
  {
   "id_alumno": 13,
   "alumno": "Ronald Jhon Almerco Martinez",
   "cargo": "Vocal",
   "id_docente": 16,
   "jurado": "Mg. Katherine Joely Jaimes Rojas"
  },
  {
   "id_alumno": 14,
   "alumno": "Jaidira Kaykana Pérez Pinedo",
   "cargo": "Presidente",
   "id_docente": 1,
   "jurado": "Dr. Miguel Alfredo Carrasco Muñoz"
  },
  {
   "id_alumno": 14,
   "alumno": "Jaidira Kaykana Pérez Pinedo",
   "cargo": "Secretario",
   "id_docente": 14,
   "jurado": "Dra. Edith Haydee Beraun Quiñones"
  },
  {
   "id_alumno": 14,
   "alumno": "Jaidira Kaykana Pérez Pinedo",
   "cargo": "Vocal",
   "id_docente": 12,
   "jurado": "Mg. Ana María Victorio Valderrama"
  },
  {
   "id_alumno": 15,
   "alumno": "Nisi Talita Arroyo Vizcaya",
   "cargo": "Presidente",
   "id_docente": 2,
   "jurado": "Dra. Flor Maria Ayala Albites"
  },
  {
   "id_alumno": 15,
   "alumno": "Nisi Talita Arroyo Vizcaya",
   "cargo": "Secretario",
   "id_docente": 3,
   "jurado": "Mg. Cecilia Vilma Martínez Morales"
  },
  {
   "id_alumno": 15,
   "alumno": "Nisi Talita Arroyo Vizcaya",
   "cargo": "Vocal",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 16,
   "alumno": "Stephany Greys Cardenas Alazar",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 16,
   "alumno": "Stephany Greys Cardenas Alazar",
   "cargo": "Secretario",
   "id_docente": 15,
   "jurado": "Mg. Crisanto Mallqui Cruz"
  },
  {
   "id_alumno": 16,
   "alumno": "Stephany Greys Cardenas Alazar",
   "cargo": "Vocal",
   "id_docente": 13,
   "jurado": "Mg. Elizabeth Chavez Huaman"
  },
  {
   "id_alumno": 17,
   "alumno": "Milagros Guadalupe Silva Zelada",
   "cargo": "Presidente",
   "id_docente": 17,
   "jurado": "Dr. Reynaldo Marcial Ostos Miraval"
  },
  {
   "id_alumno": 17,
   "alumno": "Milagros Guadalupe Silva Zelada",
   "cargo": "Secretario",
   "id_docente": 14,
   "jurado": "Dra. Edith Haydee Beraun Quiñones"
  },
  {
   "id_alumno": 17,
   "alumno": "Milagros Guadalupe Silva Zelada",
   "cargo": "Vocal",
   "id_docente": 7,
   "jurado": "Mg. Mercedes Vilma Barrueta Santillán"
  },
  {
   "id_alumno": 18,
   "alumno": "Jharitza Alejandrina Tafur Villanueva",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 18,
   "alumno": "Jharitza Alejandrina Tafur Villanueva",
   "cargo": "Secretario",
   "id_docente": 5,
   "jurado": "Mg. Jesus Aurelio Calle Ilizarbe"
  },
  {
   "id_alumno": 18,
   "alumno": "Jharitza Alejandrina Tafur Villanueva",
   "cargo": "Vocal",
   "id_docente": 21,
   "jurado": "Mg. Marvin Aguirre Gonzales"
  },
  {
   "id_alumno": 19,
   "alumno": "Yuly Hinostroza Pablo",
   "cargo": "Presidente",
   "id_docente": 11,
   "jurado": "Dr. Edilberto Enrique Suero Rojas"
  },
  {
   "id_alumno": 19,
   "alumno": "Yuly Hinostroza Pablo",
   "cargo": "Secretario",
   "id_docente": 8,
   "jurado": "Dra. Jeanette Susana Mendoza Loli"
  },
  {
   "id_alumno": 19,
   "alumno": "Yuly Hinostroza Pablo",
   "cargo": "Vocal",
   "id_docente": 7,
   "jurado": "Mg. Mercedes Vilma Barrueta Santillán"
  },
  {
   "id_alumno": 20,
   "alumno": "Lois Macedo Mori",
   "cargo": "Presidente",
   "id_docente": 9,
   "jurado": "Dra. Lilia Lucy Campos Cornejo"
  },
  {
   "id_alumno": 20,
   "alumno": "Lois Macedo Mori",
   "cargo": "Secretario",
   "id_docente": 20,
   "jurado": "Dra. Rosario Elva Sanchez Infantas"
  },
  {
   "id_alumno": 20,
   "alumno": "Lois Macedo Mori",
   "cargo": "Vocal",
   "id_docente": 19,
   "jurado": "Dr. Gabriel Leonardo Coletti Escobar"
  },
  {
   "id_alumno": 21,
   "alumno": "Yeny Primitiva Rojas Pardo",
   "cargo": "Presidente",
   "id_docente": 2,
   "jurado": "Dra. Flor Maria Ayala Albites"
  },
  {
   "id_alumno": 21,
   "alumno": "Yeny Primitiva Rojas Pardo",
   "cargo": "Secretario",
   "id_docente": 14,
   "jurado": "Dra. Edith Haydee Beraun Quiñones"
  },
  {
   "id_alumno": 21,
   "alumno": "Yeny Primitiva Rojas Pardo",
   "cargo": "Vocal",
   "id_docente": 17,
   "jurado": "Dr. Reynaldo Marcial Ostos Miraval"
  }
 ]
};
