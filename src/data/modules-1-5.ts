import type { Question } from '../types/quiz';

export const MODULES_1_TO_5: Question[] = [
  // Módulo 1: Luthans, Avolio, Avey y Norman (2007)
  {
    id: 'm1-q1',
    moduleId: 1,
    questionNumber: 1,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: 'En la investigación de Luthans et al. (2007), ¿cuál es el objetivo fundamental planteado por los autores?',
    options: [
      { id: 'a', text: 'Demostrar formalmente que las fortalezas psicológicas positivas constituyen rasgos biológicos estables e inmutables del comportamiento del trabajador en organizaciones industriales.' },
      { id: 'b', text: 'Analizar la invarianza factorial multifuente respecto a las percepciones de apoyo organizativo formal y el bienestar subjetivo en profesionales técnicos del sector manufacturero.' },
      { id: 'c', text: 'Validar psicométricamente una medida para el constructo compuesto de orden superior y comprobar si predice el desempeño y la satisfacción laboral por encima de las facetas individuales.' },
      { id: 'd', text: 'Comprobar que los incentivos salariales contingentes de naturaleza extrínseca ejercen una influencia superior a los factores motivacionales internos en la productividad laboral.' },
    ],
    correctOptionId: 'c',
    justification:
      'El estudio tuvo como doble objetivo demostrar la validez psicométrica del constructo de segundo orden de capital psicológico y comprobar su capacidad predictiva superior (varianza incremental) sobre el desempeño y la satisfacción laboral frente a las facetas individuales evaluadas de forma aislada.',
  },
  {
    id: 'm1-q2',
    moduleId: 1,
    questionNumber: 2,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: 'En el marco conceptual de Luthans et al. (2007), ¿qué distinción teórica sustenta la definición del constructo evaluado?',
    options: [
      { id: 'a', text: 'La diferenciación entre capacidades psicológicas de estado (state-like), abiertas al desarrollo e intervención, frente a rasgos disposicionales fijos de personalidad (trait-like).' },
      { id: 'b', text: 'La separación entre factores higiénicos de mantenimiento y factores motivacionales intrínsecos formulada en el modelo bifactorial clásico de la satisfacción en el trabajo en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'La distinción conceptual entre motivación autónoma orientada al crecimiento y motivación controlada heterónoma descrita en el continuo formal de la autodeterminación personal.' },
      { id: 'd', text: 'La división estructural entre expectativas de autoeficacia basadas en locus de control interno frente a contingencias ambientales externas reforzadas por la organización.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los autores sitúan explícitamente al PsyCap en un continuo temporal como un constructo de estado (state-like) que puede desarrollarse y gestionarse en el entorno laboral, a diferencia de los rasgos fijos de personalidad como los Big Five.',
  },
  {
    id: 'm1-q3',
    moduleId: 1,
    questionNumber: 3,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: 'En el modelo propuesto por Luthans et al. (2007), ¿qué conjunto de capacidades psicológicas integran el constructo central?',
    options: [
      { id: 'a', text: 'Locus de control interno, satisfacción intrínseca de tarea, resiliencia reactiva y vitalidad afectiva en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Autoestima profesional, optimismo disposicional innato, inteligencia emocional y tenacidad ejecutiva en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Compromiso afectivo con la misión, autoeficacia general, apertura a la experiencia y perseverancia laboral.' },
      { id: 'd', text: 'Autoeficacia, esperanza orientada a metas, optimismo realista y resiliencia ante la adversidad.' },
    ],
    correctOptionId: 'd',
    justification:
      'El constructo de capital psicológico sintetiza cuatro recursos psicológicos positivos específicos: autoeficacia (confianza para ejecutar tareas), esperanza (agencia y vías), optimismo (atribución positiva) y resiliencia (capacidad de sobreponerse).',
  },
  {
    id: 'm1-q4',
    moduleId: 1,
    questionNumber: 4,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: 'Respecto al diseño metodológico general, ¿cómo estructuraron Luthans et al. (2007) su investigación?',
    options: [
      { id: 'a', text: 'Un diseño experimental de laboratorio con asignación aleatoria a condiciones de control, manipulación de estrés y tres mediciones temporales repetidas en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Un enfoque cuantitativo dividido en dos fases: Estudio 1 psicométrico con tres muestras y Estudio 2 de campo con dos muestras laborales independientes.' },
      { id: 'c', text: 'Una revisión sistemática cuantitativa basada en metaanálisis psicométrico de efectos aleatorios sobre investigaciones empíricas transversales previas en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Un diseño cualitativo longitudinal fundamentado en entrevistas clínicas a profundidad estructuradas y análisis de contenido temático asistido por software especializado en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'Los autores desarrollaron el artículo en dos etapas cuantitativas: Estudio 1 enfocado en la estructura factorial y estabilidad temporal con estudiantes, y Estudio 2 aplicando la escala a empleados activos en organizaciones reales.',
  },
  {
    id: 'm1-q5',
    moduleId: 1,
    questionNumber: 5,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Qué características definen las muestras laborales utilizadas en el Estudio 2 de Luthans et al. (2007)?',
    options: [
      { id: 'a', text: 'Dos muestras asistenciales de salud pública: personal facultativo especialista (N = 115) y profesionales de enfermería de cuidados intensivos (N = 144).' },
      { id: 'b', text: 'Dos colectivos del sector educativo formal: docentes de educación básica regular (N = 115) y directivos pedagógicos de instituciones públicas (N = 144).' },
      { id: 'c', text: 'Dos muestras de campo independientes: técnicos de manufactura tecnológica avanzada (N = 115) y personal de una compañía de servicios de seguros (N = 144).' },
      { id: 'd', text: 'Dos muestras operativas industriales: trabajadores de líneas de montaje automotriz (N = 115) y jefes de planta química en refinerías (N = 144).' },
    ],
    correctOptionId: 'c',
    justification:
      'Para evaluar la relación con resultados organizacionales reales, el Estudio 2 se llevó a cabo con una muestra de manufactura de alta tecnología (N = 115) y una muestra de empleados de servicios de seguros (N = 144).',
  },
  {
    id: 'm1-q6',
    moduleId: 1,
    questionNumber: 6,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Qué instrumento de medición validaron y aplicaron Luthans et al. (2007) para evaluar el constructo central?',
    options: [
      { id: 'a', text: 'La escala psicométrica UWES de 17 reactivos diseñada para explorar niveles ocupacionales de vigor energético, dedicación y absorción cognitiva en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'El cuestionario multidimensional PCQ de 24 ítems estructurado con 6 reactivos balanceados para cada una de las cuatro dimensiones evaluadas.' },
      { id: 'c', text: 'El instrumento estandarizado CAPPSI compuesto por 16 afirmaciones adaptadas para el diagnóstico de recursos psíquicos en el contexto hispanohablante.' },
      { id: 'd', text: 'El inventario CSES de 12 reactivos formulado por Judge para la determinación cuantitativa del núcleo de las autoevaluaciones del autoconcepto.' },
    ],
    correctOptionId: 'b',
    justification:
      'Se validó la escala PCQ-24 adaptando reactivos reconocidos para cada una de las cuatro dimensiones (autoeficacia, esperanza, resiliencia y optimismo), mostrando excelente consistencia interna global (alpha superior a .88 en todas las muestras).',
  },
  {
    id: 'm1-q7',
    moduleId: 1,
    questionNumber: 7,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Qué técnicas estadísticas principales emplearon Luthans et al. (2007) para contrastar la estructura y valor predictivo del modelo?',
    options: [
      { id: 'a', text: 'Modelado de ecuaciones estructurales basado en mínimos cuadrados parciales (PLS-SEM) con remuestreo bootstrapping de diez mil iteraciones en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Regresión logística binaria multivariante combinada con análisis de funciones discriminantes canónicas para clasificación dicotómica de sujetos en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Análisis multivariado de varianza factorial (MANOVA) complementado con comparaciones múltiples por pares mediante la corrección de Bonferroni.' },
      { id: 'd', text: 'Análisis Factorial Confirmatorio (CFA) de segundo orden y análisis de regresión jerárquica con pruebas de varianza incremental.' },
    ],
    correctOptionId: 'd',
    justification:
      'El CFA demostró que el modelo de cuatro factores subordinados a un factor de orden superior presentaba el mejor ajuste (SRMR=.051, RMSEA=.046, CFI=.934), y las regresiones por pasos comprobaron el aumento significativo del R² por encima de las facetas individuales.',
  },
  {
    id: 'm1-q8',
    moduleId: 1,
    questionNumber: 8,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Cuál fue el hallazgo empírico central del Estudio 2 respecto al constructo compuesto frente a sus componentes aislados?',
    options: [
      { id: 'a', text: 'El constructo compuesto predijo con mayor consistencia y magnitud el desempeño y la satisfacción laboral que cualquiera de sus cuatro componentes individuales.' },
      { id: 'b', text: 'La capacidad de resiliencia evidenció un coeficiente de regresión negativo significativo sobre la satisfacción debido al desgaste por esfuerzo en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'La dimensión de autoeficacia absorbió la totalidad de la varianza explicativa del modelo, tornando redundantes a la esperanza y al optimismo en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'El constructo global mostró impacto significativo únicamente sobre la satisfacción subjetiva, careciendo de relación con el rendimiento laboral en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los análisis de utilidad confirmaron que el factor compuesto de PsyCap incrementa de forma consistente la correlación múltiple con el desempeño laboral y la satisfacción en el trabajo, superando el poder predictivo de cualquier dimensión aislada.',
  },
  {
    id: 'm1-q9',
    moduleId: 1,
    questionNumber: 9,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Cuál es la principal implicancia práctica para la gestión de personas derivada de la investigación de Luthans et al. (2007)?',
    options: [
      { id: 'a', text: 'Sustituir de manera integral los planes de retribución monetaria por sistemas exclusivos de reconocimiento afectivo informal en las plantas.' },
      { id: 'b', text: 'Priorizar pruebas psicotécnicas de laboratorio clínico para seleccionar exclusivamente personal con perfiles genéticos de optimismo innato.' },
      { id: 'c', text: 'Diseñar programas formativos e intervenciones organizacionales deliberadas para desarrollar recursos psicológicos maleables y elevar la competitividad.' },
      { id: 'd', text: 'Limitar las contrataciones a profesionales egresados de áreas directivas universitarias para asegurar estabilidad en los rasgos personales.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los autores concluyen que al ser capacidades de estado (state-like), las organizaciones pueden implementar microintervenciones formativas sistemáticas para desarrollar el PsyCap de los colaboradores y lograr retornos tangibles en el rendimiento.',
  },
  {
    id: 'm1-q10',
    moduleId: 1,
    questionNumber: 10,
    authors: 'Luthans, Avolio, Avey y Norman (2007)',
    reference:
      'Copia de 2007 - LUTHANS - POSITIVE PSYCHOLOGICAL CAPITAL... · Investigación seminal sobre la conceptualización y validación psicométrica del capital psicológico y su relación con desempeño y satisfacción.',
    question: '¿Qué limitación metodológica principal reconocen los autores respecto a los datos recopilados en su investigación?',
    options: [
      { id: 'a', text: 'La inconsistencia psicométrica de los instrumentos reflejada en coeficientes de fiabilidad inferiores al límite admisible de punto sesenta en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La naturaleza transversal del diseño empírico que impide inferir causalidad estricta y la posible vulnerabilidad al sesgo de varianza de método común.' },
      { id: 'c', text: 'La ausencia de antecedentes conceptuales en la literatura previa que obligó a formular reactivos experimentales sin soporte psicométrico.' },
      { id: 'd', text: 'El rechazo global de las matrices empíricas al momento de someter a contrastación estadística los modelos estructurales especificados.' },
    ],
    correctOptionId: 'b',
    justification:
      'Los autores señalaron explícitamente que los datos transversales y los autorreportes pueden estar sujetos a varianza de método común y no permiten establecer causalidad incontrovertible, recomendando diseños longitudinales.',
  },

  // Módulo 2: Kewou, Chen, Atingabili et al. (2024)
  {
    id: 'm2-q11',
    moduleId: 2,
    questionNumber: 11,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: 'En la investigación desarrollada por Kewou et al. (2024), ¿cuál es el propósito primordial del estudio?',
    options: [
      { id: 'a', text: 'Comparar la eficacia psicométrica diferencial de dos escalas de agotamiento emocional en profesionales asistenciales de hospitales urbanos en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Examinar el efecto de mediación encadenada del afrontamiento centrado en el problema y el engagement entre los recursos psicológicos y el desempeño laboral.' },
      { id: 'c', text: 'Demostrar que el compromiso profesional elimina por completo la incidencia de estresores contextuales en las unidades de cuidados intensivos.' },
      { id: 'd', text: 'Evaluar el impacto directo de las reformas de infraestructura hospitalaria sobre los niveles de insatisfacción laboral del personal de enfermería en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'Kewou et al. (2024) investigaron cómo el capital psicológico estimula el afrontamiento centrado en el problema y el engagement laboral para influir secuencialmente en el desempeño en el trabajo de los enfermeros.',
  },
  {
    id: 'm2-q12',
    moduleId: 2,
    questionNumber: 12,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Qué dos marcos teóricos complementarios integran los autores para fundamentar las relaciones hipotetizadas?',
    options: [
      { id: 'a', text: 'La Teoría de la Contingencia Organizacional y el Enfoque Clásico de la Administración Científica en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La Teoría de la Autodeterminación Personal (SDT) y el Modelo Bifactorial de Motivación de Herzberg en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'La Teoría de las Expectativas de Vroom y el Modelo de Fijación de Metas Específicas de Locke en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'El Modelo de Demandas y Recursos Laborales (JD-R) y la Teoría de Conservación de Recursos (COR).' },
    ],
    correctOptionId: 'd',
    justification:
      'Los autores se basan en el modelo JD-R y en la teoría COR de Hobfoll, postulando que los recursos personales intrínsecos protegen contra el agotamiento y potencian las conductas de logro y el desempeño asistencial.',
  },
  {
    id: 'm2-q13',
    moduleId: 2,
    questionNumber: 13,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Cuál es la variable dependiente final (resultado conductual) evaluada en el modelo de Kewou et al. (2024)?',
    options: [
      { id: 'a', text: 'El desempeño en el puesto de trabajo (job performance), evaluado mediante indicadores de comportamiento efectivo de rol.' },
      { id: 'b', text: 'El nivel subjetivo de satisfacción vital global manifestado por el trabajador en su entorno comunitario extralaboral.' },
      { id: 'c', text: 'El índice clínico de absentismo médico justificado acumulado en los expedientes institucionales de recursos humanos.' },
      { id: 'd', text: 'La intención deliberada de renuncia voluntaria al puesto hospitalario expresada formalmente por el profesional.' },
    ],
    correctOptionId: 'a',
    justification:
      'La variable dependiente central de salida en la cadena de efectos es el desempeño laboral (job performance) de los enfermeros en el cumplimiento de sus labores clínicas.',
  },
  {
    id: 'm2-q14',
    moduleId: 2,
    questionNumber: 14,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Qué diseño y horizonte temporal de investigación aplicaron Kewou et al. (2024)?',
    options: [
      { id: 'a', text: 'Un estudio etnográfico cualitativo longitudinal fundamentado en la observación participante en salas de urgencias médicas.' },
      { id: 'b', text: 'Un diseño cuasiexperimental de grupos no equivalentes con preprueba y posprueba separadas por un periodo de seis meses en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Un diseño cuantitativo, no experimental, explicativo y de corte transversal con levantamiento de encuestas estructuradas.' },
      { id: 'd', text: 'Un diseño de investigación-acción participativa con talleres interactivos de retroalimentación mensual a equipos médicos.' },
    ],
    correctOptionId: 'c',
    justification:
      'El trabajo utilizó un diseño cuantitativo, no experimental y transversal para recopilar datos sobre percepciones y conductas laborales en un momento único.',
  },
  {
    id: 'm2-q15',
    moduleId: 2,
    questionNumber: 15,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Quiénes conformaron la muestra objeto de estudio en la investigación de Kewou et al. (2024)?',
    options: [
      { id: 'a', text: '350 directores médicos y administradores de clínicas privadas metropolitanas de alta especialización quirúrgica en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: '575 enfermeros del sector de salud pública en Camerún seleccionados de diversos centros hospitalarios asistenciales.' },
      { id: 'c', text: '720 auxiliares de farmacia comunitaria y técnicos laboratoristas pertenecientes a redes de atención primaria ambulatoria en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: '210 médicos generales dedicados exclusivamente a la atención de emergencias en instituciones hospitalarias rurales.' },
    ],
    correctOptionId: 'b',
    justification:
      'La muestra estuvo conformada por 575 enfermeros activos pertenecientes a centros del sistema de salud pública de Camerún.',
  },
  {
    id: 'm2-q16',
    moduleId: 2,
    questionNumber: 16,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Cómo se recolectaron los datos de desempeño laboral para mitigar el sesgo de método común en Kewou et al. (2024)?',
    options: [
      { id: 'a', text: 'Mediante la recolección diádica de evaluaciones donde los supervisores directos calificaron el desempeño laboral de cada enfermero participante.' },
      { id: 'b', text: 'Mediante la revisión documental histórica de quejas y reclamos formales presentados por los usuarios de los servicios clínicos en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'A través de pruebas de conocimiento técnico estandarizadas administradas bajo supervisión externa en plataformas virtuales en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Mediante el registro biométrico y telemático de las horas efectivas de atención médica brindadas durante los turnos asistenciales en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'a',
    justification:
      'Para evitar la inflación artificial por autorreporte único, el desempeño laboral fue calificado por los supervisores inmediatos de los enfermeros, configurando una recopilación en díadas.',
  },
  {
    id: 'm2-q17',
    moduleId: 2,
    questionNumber: 17,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Qué herramientas de software y análisis estadístico se utilizaron para examinar el modelo de ecuaciones y la mediación en cadena?',
    options: [
      { id: 'a', text: 'El entorno estadístico Stata para estimar modelos econométricos de panel dinámico con corrección de endogeneidad por variables instrumentales.' },
      { id: 'b', text: 'Software R mediante la librería psych para análisis factorial exploratorio no supervisado con rotación ortogonal varimax.' },
      { id: 'c', text: 'SPSS versión 22 empleando exclusivamente análisis de correlación bivariada y tablas de contingencia cruzada de dos vías.' },
      { id: 'd', text: 'SmartPLS 4.0 para el modelado de ecuaciones estructurales y la macro PROCESS 4.2 para verificar los efectos indirectos en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'd',
    justification:
      'Los autores procesaron el modelo de medición y el modelo estructural con SmartPLS 4.0 y comprobaron la mediación encadenada mediante remuestreo con PROCESS 4.2.',
  },
  {
    id: 'm2-q18',
    moduleId: 2,
    questionNumber: 18,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Cuál fue el resultado estadístico respecto a la hipótesis de mediación en cadena en Kewou et al. (2024)?',
    options: [
      { id: 'a', text: 'Se rechazó la mediación secuencial debido a que el afrontamiento activo mostró una relación negativa con el engagement del personal asistencial en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'El efecto indirecto resultó nulo porque los recursos psicológicos no tuvieron vinculación estadística con el estilo de afrontamiento evaluado.' },
      { id: 'c', text: 'Se confirmó un efecto de mediación encadenada positivo y significativo: el capital psicológico incrementa el afrontamiento, este eleva el engagement y este mejora el desempeño.' },
      { id: 'd', text: 'La mediación no alcanzó significancia al comprobarse que el engagement docente actúa como variable supresora en el modelo estimado.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los resultados confirmaron la ruta secuencial significativa donde el PsyCap fomenta estrategias activas de afrontamiento centrado en el problema, lo que a su vez maximiza el engagement y repercute favorablemente en el desempeño calificado por supervisores.',
  },
  {
    id: 'm2-q19',
    moduleId: 2,
    questionNumber: 19,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Qué recomendación práctica de gestión hospitalaria proponen los autores a partir de sus hallazgos?',
    options: [
      { id: 'a', text: 'Implementar programas de desarrollo de recursos psicológicos y talleres de resolución de problemas para fortalecer la dedicación y el rendimiento asistencial.' },
      { id: 'b', text: 'Sustituir la formación continua en competencias emocionales por bonificaciones económicas individuales asociadas al volumen de pacientes atendidos en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Incrementar los mecanismos de supervisión punitiva y auditoría disciplinaria para reducir la variabilidad en los turnos de enfermería en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Establecer la rotación semanal obligatoria entre departamentos clínicos para evitar la habituación a las rutinas de trabajo en sala.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los autores recomiendan a la administración hospitalaria intervenir en el desarrollo del PsyCap y en habilidades de afrontamiento proactivo para fortalecer el compromiso laboral y la calidad de atención.',
  },
  {
    id: 'm2-q20',
    moduleId: 2,
    questionNumber: 20,
    authors: 'Kewou, Chen, Atingabili et al. (2024)',
    reference:
      'Copia de ANTECEDENTE 5.pdf · Estudio empírico sobre mediación en cadena en enfermeros del sector salud pública en Camerún.',
    question: '¿Qué limitación metodológica contextual reconocen los autores del estudio en Camerún?',
    options: [
      { id: 'a', text: 'La falta de validez convergente de las escalas utilizadas al presentar valores de varianza media extraída inferiores a punto treinta en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La discrepancia sistemática e irreconciliable entre los juicios emitidos por los supervisores y las métricas objetivas del hospital en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'La imposibilidad técnica de ejecutar remuestreos estadísticos debido a la reducida cantidad de sujetos participantes en el levantamiento en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'La circunscripción de la muestra al sector de salud pública en un único país, lo que sugiere precaución al extrapolar los hallazgos a otros entornos culturales.' },
    ],
    correctOptionId: 'd',
    justification:
      'El estudio se limitó al personal de enfermería del sector público de Camerún bajo un diseño transversal, por lo que los autores sugieren validar el modelo en otros sectores, culturas y con diseños longitudinales.',
  },

  // Módulo 3: Pontes, Zonatto, Frare y Werner (2025)
  {
    id: 'm3-q21',
    moduleId: 3,
    questionNumber: 21,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: 'En el estudio de Pontes et al. (2025), ¿cuál es el objetivo central formulado por los investigadores?',
    options: [
      { id: 'a', text: 'Identificar las discrepancias salariales de género en las juntas directivas corporativas del sector industrial manufacturero tradicional en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Examinar cómo influyen los sistemas informáticos ERP en la reducción de costos operativos en grandes consorcios mineros multinacionales en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Determinar el grado de cumplimiento normativo de las auditorías financieras externas ante cambios regulatorios en la bolsa de valores en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Analizar la influencia del capital psicológico sobre el desempeño gerencial de controllers, evaluando el rol mediador del engagement en el trabajo presupuestario.' },
    ],
    correctOptionId: 'd',
    justification:
      'La investigación buscó verificar los efectos del capital psicológico en el desempeño gerencial en el contexto presupuestario, mediado por el compromiso laboral de los controllers.',
  },
  {
    id: 'm3-q22',
    moduleId: 3,
    questionNumber: 22,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué marco teórico sustenta primordialmente las proposiciones formuladas por Pontes et al. (2025)?',
    options: [
      { id: 'a', text: 'La Teoría Institucional sociológica de DiMaggio y Powell sobre los mecanismos de isomorfismo coercitivo, mimético y normativo en corporaciones.' },
      { id: 'b', text: 'La Teoría Clásica de la Agencia económica formulada por Jensen y Meckling respecto a la asimetría informativa entre principal y agente.' },
      { id: 'c', text: 'La Teoría Social Cognitiva (Bandura), que articula la influencia de las creencias de autoeficacia y las capacidades psíquicas en la conducta efectiva.' },
      { id: 'd', text: 'El Enfoque de la Ecología Poblacional de organizaciones de Hannan y Freeman sobre la selección natural de entidades mercantiles.' },
    ],
    correctOptionId: 'c',
    justification:
      'El trabajo se fundamenta en la Teoría Social Cognitiva de Bandura para explicar cómo las capacidades psicológicas positivas impulsan a los profesionales a involucrarse activamente en la gestión presupuestaria.',
  },
  {
    id: 'm3-q23',
    moduleId: 3,
    questionNumber: 23,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Cuáles son las tres variables nucleares articuladas en el modelo estructural de Pontes et al. (2025)?',
    options: [
      { id: 'a', text: 'Liderazgo transaccional contingente (antecedente), rotación de personal calificado (mediador) y satisfacción salarial percibida.' },
      { id: 'b', text: 'Capital psicológico (antecedente), engagement en el trabajo (mediador) y desempeño gerencial (variable dependiente final).' },
      { id: 'c', text: 'Holgura presupuestaria intencional (antecedente), estrés de rol percibido (mediador) y eficacia auditora interna de procesos.' },
      { id: 'd', text: 'Presión presupuestaria externa (antecedente), cultura ética corporativa (mediador) y rentabilidad financiera neta sobre activos en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'El modelo estructural conecta el PsyCap como predictor, el engagement en el trabajo como variable mediadora, y el desempeño gerencial como resultado final.',
  },
  {
    id: 'm3-q24',
    moduleId: 3,
    questionNumber: 24,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué enfoque metodológico y alcance empírico caracterizan la investigación de Pontes et al. (2025)?',
    options: [
      { id: 'a', text: 'Enfoque cuantitativo, diseño no experimental, descriptivo, correlacional y transversal aplicado a profesionales en ejercicio activo.' },
      { id: 'b', text: 'Estudio cualitativo de casos múltiples comparados mediante entrevistas semiestructuradas y revisión documental de actas directivas en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Diseño experimental puro con asignación aleatoria a simuladores computarizados de negociación presupuestaria en tiempo real en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Investigación histórica documental sobre la evolución cronológica de las prácticas de contraloría en la industria latinoamericana.' },
    ],
    correctOptionId: 'a',
    justification:
      'Se trata de un estudio cuantitativo no experimental, correlacional y transversal que analizó datos recabados de controllers en activo.',
  },
  {
    id: 'm3-q25',
    moduleId: 3,
    questionNumber: 25,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Quiénes integran la muestra empírica y qué canal se utilizó para la recolección de los datos en Pontes et al. (2025)?',
    options: [
      { id: 'a', text: '500 directores financieros del sector bancario y bursátil convocados mediante el colegio oficial de contadores públicos certificados en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: '280 auditores fiscales gubernamentales seleccionados por muestreo aleatorio estratificado en agencias de recaudación tributaria en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: '95 gerentes de compras y logística de empresas comerciales minoristas encuestados de forma presencial en asambleas gremiales en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: '166 controllers de empresas industriales en Brasil contactados a través de la red profesional LinkedIn y encuestados vía Google Forms.' },
    ],
    correctOptionId: 'd',
    justification:
      'La muestra estuvo formada por 166 controllers que laboran en organizaciones industriales de Brasil, captados vía LinkedIn tras el envío de invitaciones personalizadas.',
  },
  {
    id: 'm3-q26',
    moduleId: 3,
    questionNumber: 26,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué escala consolidada se utilizó para operacionalizar y medir la variable dependiente de desempeño gerencial?',
    options: [
      { id: 'a', text: 'La escala de Mahoney et al. (1965), ampliamente validada en contabilidad de gestión para evaluar funciones clave de desempeño directivo.' },
      { id: 'b', text: 'El inventario MBI de Maslach para la medición del agotamiento profesional, despersonalización y realización personal en el trabajo.' },
      { id: 'c', text: 'La escala de Bienestar Psicológico Subjetivo de Ryff basada en dimensiones de autonomía, dominio ambiental y propósito de vida.' },
      { id: 'd', text: 'El cuestionario de Conductas de Ciudadanía Organizacional (OCB) de Podsakoff enfocado en altruismo, cortesía y virtud cívica.' },
    ],
    correctOptionId: 'a',
    justification:
      'El desempeño gerencial fue medido a través del instrumento clásico de Mahoney, Jerdee y Carroll (1965), compuesto por 9 indicadores tipo Likert adaptados al contexto de gestión.',
  },
  {
    id: 'm3-q27',
    moduleId: 3,
    questionNumber: 27,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué técnica de análisis multivariado emplearon los autores para contrastar las relaciones estructurales e indirectas?',
    options: [
      { id: 'a', text: 'Regresión por mínimos cuadrados ordinarios bivariada sin comprobación de propiedades psicométricas de las variables latentes.' },
      { id: 'b', text: 'Análisis de regresión discontinua no paramétrica complementado con modelos de emparejamiento por propensión (propensity score) en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Modelado de ecuaciones estructurales basado en mínimos cuadrados parciales (PLS-SEM) con remuestreo bootstrapping.' },
      { id: 'd', text: 'Análisis de series temporales autorregresivas integradas de medias móviles (ARIMA) sobre indicadores contables agregados.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los autores aplicaron PLS-SEM para validar tanto el modelo de medida como las hipótesis estructurales directas y de mediación.',
  },
  {
    id: 'm3-q28',
    moduleId: 3,
    questionNumber: 28,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Cuál es el hallazgo empírico fundamental respecto al papel del engagement en el trabajo en Pontes et al. (2025)?',
    options: [
      { id: 'a', text: 'El engagement ejerce una influencia moderadora negativa que neutraliza la relación entre los recursos psíquicos y la productividad en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'El engagement actúa como mediador significativo, canalizando el impacto positivo de las capacidades psicológicas hacia el desempeño gerencial.' },
      { id: 'c', text: 'El engagement no presentó vinculación empírica con las capacidades de autoeficacia ni con el desempeño en las tareas presupuestarias en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'El engagement demostró un efecto directo significativo pero no logró justificar la transmisión indirecta de las fortalezas del individuo.' },
    ],
    correctOptionId: 'b',
    justification:
      'La investigación demostró que los controllers con alto PsyCap se involucran más con vigor, dedicación y absorción en el proceso presupuestario, lo cual promueve elevados niveles de desempeño gerencial.',
  },
  {
    id: 'm3-q29',
    moduleId: 3,
    questionNumber: 29,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué recomendación directiva sobresale en las conclusiones del estudio para las áreas de recursos humanos en la industria?',
    options: [
      { id: 'a', text: 'Reemplazar por completo los instrumentos de evaluación cualitativa por auditorías algorítmicas de desempeño financiero automatizado en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Prescindir de las reuniones de planificación presupuestaria participativa para reducir la sobrecarga cognitiva en los profesionales en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Fijar metas presupuestarias inalcanzables bajo supuestos de que la presión extrema despierta la resiliencia innata del equipo en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Promover programas de desarrollo del capital psicológico y entornos laborales motivadores para potenciar el compromiso y la eficacia de los gestores.' },
    ],
    correctOptionId: 'd',
    justification:
      'Los autores sugieren que las empresas deben incentivar y capacitar las capacidades de autoeficacia, esperanza, optimismo y resiliencia en sus controllers para maximizar su engagement y eficiencia de gestión.',
  },
  {
    id: 'm3-q30',
    moduleId: 3,
    questionNumber: 30,
    authors: 'Pontes, Zonatto, Frare y Werner (2025)',
    reference:
      'gcg_vol19_n2-04.pdf · Investigación empírica sobre controllers en empresas industriales de Brasil, contexto presupuestario.',
    question: '¿Qué limitación metodológica explícita reconocen los autores respecto a la generalización de los resultados?',
    options: [
      { id: 'a', text: 'La carencia de pruebas de validez discriminante entre los constructos de engagement laboral y desempeño en las funciones directivas.' },
      { id: 'b', text: 'La imposibilidad matemática de alcanzar convergencia en el algoritmo de estimación por mínimos cuadrados en el modelo estructural.' },
      { id: 'c', text: 'La muestra focalizada exclusivamente en controllers de empresas industriales de Brasil, lo que exige cautela al extrapolar a otros sectores o países.' },
      { id: 'd', text: 'La inclusión de profesionales sin experiencia que alteró de forma artificial los coeficientes de fiabilidad compuesta del estudio.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los autores subrayan que la muestra se restringió a 166 controllers en Brasil y bajo un diseño transversal, recomendando ampliar las investigaciones a otros sectores económicos y contextos internacionales.',
  },

  // Módulo 4: Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)
  {
    id: 'm4-q31',
    moduleId: 4,
    questionNumber: 31,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: 'En el artículo de Yong-Chung et al. (2024), ¿cuál es el objetivo primordial establecido por los autores?',
    options: [
      { id: 'a', text: 'Determinar la influencia del balance trabajo-vida y de los premios e incentivos sobre el capital psicológico y analizar su relación con el estrés ocupacional.' },
      { id: 'b', text: 'Comprobar la efectividad de los incentivos no monetarios en la disminución de la rotación laboral en operarios de almacenes comerciales.' },
      { id: 'c', text: 'Analizar la relación entre los estilos de apego parental en la infancia y la elección de carreras universitarias en Lima Metropolitana.' },
      { id: 'd', text: 'Evaluar el impacto de la digitalización bancaria en la rentabilidad de las microfinanzas rurales en las regiones del sur andino del Perú en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'a',
    justification:
      'El estudio buscó determinar la influencia del balance trabajo-vida y los premios sobre el PsyCap en profesionales universitarios de Lima, así como la relación entre este y el estrés laboral.',
  },
  {
    id: 'm4-q32',
    moduleId: 4,
    questionNumber: 32,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué dos variables organizacionales externas son planteadas como determinantes o antecedentes directos del capital psicológico?',
    options: [
      { id: 'a', text: 'La ergonomía en el puesto operativo y el suministro regular de equipamiento tecnológico informático en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'El balance trabajo-vida (work-life balance) y el sistema de premios e incentivos laborales percibidos.' },
      { id: 'c', text: 'La antigüedad contractual del empleado y el tamaño físico de las instalaciones corporativas de la sede.' },
      { id: 'd', text: 'El estilo de liderazgo autoritario del jefe inmediato y la rotación departamental obligatoria de puestos en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'Yong-Chung et al. evaluaron empíricamente cómo el balance trabajo-vida y los premios/incentivos actúan como variables independientes explicativas del capital psicológico.',
  },
  {
    id: 'm4-q33',
    moduleId: 4,
    questionNumber: 33,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué variable consecuente fue contrastada para verificar si era mitigada por los recursos psicológicos en Yong-Chung et al. (2024)?',
    options: [
      { id: 'a', text: 'El compromiso de continuidad económica vinculado al temor de perder los beneficios salariales acumulados en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La tasa de ausentismo médico no justificado registrada en las planillas oficiales de recursos humanos en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'El estrés ocupacional de los trabajadores, examinado a través de factores como microgerencia, salud y tiempo.' },
      { id: 'd', text: 'La deshonestidad laboral evaluada mediante reportes confidenciales de auditoría interna de control en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'c',
    justification:
      'El modelo incluyó al estrés ocupacional (evaluado mediante sobrecarga/tiempo, problemas de salud y microgerencia) como variable consecuente hipotetizada.',
  },
  {
    id: 'm4-q34',
    moduleId: 4,
    questionNumber: 34,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué diseño de investigación y horizonte temporal adoptaron Yong-Chung et al. (2024)?',
    options: [
      { id: 'a', text: 'Revisión bibliométrica documental sobre el concepto de estrés ocupacional en bases de datos indexadas durante veinte años.' },
      { id: 'b', text: 'Estudio cualitativo fenomenológico sustentado en grupos focales participativos y análisis hermenéutico del discurso.' },
      { id: 'c', text: 'Diseño experimental de panel balanceado con mediciones antes y después de aplicar un programa de teletrabajo.' },
      { id: 'd', text: 'Enfoque cuantitativo, diseño no experimental, correlacional y transversal aplicado a una muestra de conveniencia en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'd',
    justification:
      'Los autores utilizaron un diseño cuantitativo, no experimental y transversal para aplicar un instrumento de encuesta en un único momento temporal.',
  },
  {
    id: 'm4-q35',
    moduleId: 4,
    questionNumber: 35,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué características sociodemográficas y tamaño muestral definen a los participantes de la investigación de Yong-Chung et al. (2024)?',
    options: [
      { id: 'a', text: '395 trabajadores profesionales activos con título universitario radicados en Lima Metropolitana, Perú.' },
      { id: 'b', text: '600 operarios de mantenimiento de maquinaria pesada en campamentos mineros de los Andes centrales peruanos en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: '250 estudiantes de posgrado en administración de empresas de universidades públicas sin experiencia laboral activa.' },
      { id: 'd', text: '150 directores generales de hospitales militares y clínicas privadas de salud del sistema metropolitano de Lima.' },
    ],
    correctOptionId: 'a',
    justification:
      'La muestra estuvo conformada por 395 profesionales universitarios activos en Lima Metropolitana que respondieron el cuestionario de investigación.',
  },
  {
    id: 'm4-q36',
    moduleId: 4,
    questionNumber: 36,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué software y metodología de ecuaciones estructurales se utilizaron para validar el modelo y contrastar hipótesis?',
    options: [
      { id: 'a', text: 'El paquete estadístico SAS aplicando exclusivamente modelos de regresión lineal por pasos y análisis de residuos ortogonales en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Software NVivo para la codificación axial y abierta de narrativas individuales sobre tensiones laborales cotidianas en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'El software SmartPLS para modelar ecuaciones estructurales basadas en componentes y estimar cargas, fiabilidad y relaciones.' },
      { id: 'd', text: 'EViews para estimación de modelos de cointegración multivariante y vectores autorregresivos en series de tiempo.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los autores reportan el procesamiento de datos con SmartPLS, evaluando cargas factoriales, Alfa de Cronbach, AVE, Fornell-Larcker y criterios HTMT.',
  },
  {
    id: 'm4-q37',
    moduleId: 4,
    questionNumber: 37,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué criterios psicométricos confirmaron la validez convergente y discriminante del instrumento en Yong-Chung et al. (2024)?',
    options: [
      { id: 'a', text: 'Criterios de información de Akaike y Bayesiana con valores negativos extremos sin evaluación de cargas factoriales en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Cargas factoriales superiores a 0.60, Alfa y C.R. mayores a 0.70, AVE superior a 0.50 y cumplimiento del criterio HTMT < 0.85.' },
      { id: 'c', text: 'Índices de correlación de Spearman menores a punto diez y pruebas de ji cuadrada con significancia superior a punto noventa en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Varianza explicada por el primer factor superior al ochenta por ciento bajo la prueba de un solo factor de Harman en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'El estudio reporta detalladamente en sus tablas que las cargas factoriales (>0.60), AVE (>0.50), Alfa de Cronbach y Fiabilidad Compuesta (>0.70) y Fornell-Larcker/HTMT cumplieron los estándares.',
  },
  {
    id: 'm4-q38',
    moduleId: 4,
    questionNumber: 38,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Cuál fue el resultado estadístico empírico más sorprendente respecto a la hipótesis que vinculaba el PsyCap con el estrés ocupacional?',
    options: [
      { id: 'a', text: 'El estrés ocupacional actuó como un potente catalizador que elevó de manera inmediata los niveles de resiliencia personal del empleado.' },
      { id: 'b', text: 'El capital psicológico incrementó drásticamente el estrés ocupacional debido a una sobreestimación patológica de las propias fuerzas.' },
      { id: 'c', text: 'La relación resultó negativa perfecta, indicando que el optimismo erradica por completo cualquier manifestación de cansancio físico.' },
      { id: 'd', text: 'No se comprobó una relación causal estadísticamente significativa entre el capital psicológico y el estrés ocupacional en esta muestra en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'd',
    justification:
      'A diferencia de lo esperado en la literatura tradicional, el análisis en la muestra de profesionales de Lima no halló una relación estadísticamente significativa entre PsyCap y estrés ocupacional.',
  },
  {
    id: 'm4-q39',
    moduleId: 4,
    questionNumber: 39,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué elementos concluyen los autores que actúan como determinantes clave en la relación positiva del balance y los premios con el PsyCap?',
    options: [
      { id: 'a', text: 'La eliminación total de los incentivos monetarios para privilegiar exclusivamente las sanciones disciplinarias formales.' },
      { id: 'b', text: 'El apoyo social y la autoconfianza individual promovidos mediante políticas de conciliación y esquemas de recompensas justas.' },
      { id: 'c', text: 'La imposición de jornadas laborales extensas con supervisión biométrica continua en las estaciones de trabajo en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'La sustitución del trabajo colaborativo por esquemas de competencia descarnada entre colegas de la misma oficina.' },
    ],
    correctOptionId: 'b',
    justification:
      'La investigación concluye que el apoyo social percibido y la autoconfianza son factores mediadores determinantes a través de los cuales el balance vida-trabajo y los incentivos fortalecen el capital psicológico.',
  },
  {
    id: 'm4-q40',
    moduleId: 4,
    questionNumber: 40,
    authors: 'Yong-Chung, García-Salirrosas, Bonilla-Bermeo y Medina de la Cruz (2024)',
    reference:
      'Copia de ANTECEDENTE 3.pdf · Estudio cuantitativo sobre antecedentes del capital psicológico y estrés ocupacional en profesionales de Lima Metropolitana, Perú.',
    question: '¿Qué limitación metodológica principal reconocen los autores respecto al ámbito de generalización de su estudio?',
    options: [
      { id: 'a', text: 'La circunscripción geográfica exclusiva a Lima Metropolitana y el diseño transversal, sugiriendo estudiar otras regiones y seguimientos temporales.' },
      { id: 'b', text: 'La presencia de multicolinealidad severa que invalidó todas las estimaciones de los coeficientes de las variables del modelo en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'El uso exclusivo de variables económicas macroeconómicas sin incorporar medidas psicológicas directas en la encuesta en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'La tasa de abandono de los participantes que redujo la muestra final a un número no representativo para el modelado multivariado.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los autores destacan que los resultados reflejan la realidad de profesionales de Lima Metropolitana bajo un enfoque transversal, requiriéndose estudios comparativos en otras provincias y con diseños longitudinales.',
  },

  // Módulo 5: Wardani y Anwar (2019)
  {
    id: 'm5-q41',
    moduleId: 5,
    questionNumber: 41,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: 'En la investigación de Wardani y Anwar (2019), ¿cuál es el objetivo central propuesto por los autores?',
    options: [
      { id: 'a', text: 'Evaluar el efecto de la automatización robótica en la reducción de costos logísticos y desperdicios de ensamblaje en plantas de autopartes.' },
      { id: 'b', text: 'Examinar la tasa de accidentes de trabajo según los años de experiencia operativa en operarios de fundición y estampado de metales.' },
      { id: 'c', text: 'Investigar el papel mediador de la calidad de vida laboral (Quality of Work-Life) en la relación entre el capital psicológico y el engagement de los trabajadores.' },
      { id: 'd', text: 'Determinar cómo las variaciones en las tasas de interés bancario impactan en las ventas minoristas de automóviles de pasajeros.' },
    ],
    correctOptionId: 'c',
    justification:
      'Wardani y Anwar (2019) evaluaron si la calidad de vida laboral actúa como mediador en el impacto del capital psicológico sobre el engagement de los empleados en una empresa de manufactura automotriz.',
  },
  {
    id: 'm5-q42',
    moduleId: 5,
    questionNumber: 42,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué teoría o marco conceptual fundamenta la conceptualización del capital psicológico en Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: 'El modelo de Luthans y Youssef (2004) y Luthans et al. (2007), que articula las capacidades de autoeficacia, esperanza, optimismo y resiliencia.' },
      { id: 'b', text: 'La Teoría de la Burocracia Organizacional de Max Weber basada en la jerarquía formal y división estricta del trabajo normado en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'El Enfoque de Sistemas Sociotécnicos del Tavistock Institute sobre la interacción de grupos autónomos de producción continua.' },
      { id: 'd', text: 'La Teoría del Aprendizaje Operante de B. F. Skinner centrada en esquemas de reforzamiento positivo y castigo contingente.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los autores se fundamentan explícitamente en las definiciones de Luthans y Youssef (2004) y Luthans, Youssef y Avolio (2007) para definir y evaluar el capital psicológico.',
  },
  {
    id: 'm5-q43',
    moduleId: 5,
    questionNumber: 43,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Cuáles son las tres variables principales analizadas en el modelo de mediación de Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: 'Capacitación técnica operativa (variable independiente), clima ético de taller (variable mediadora) y lealtad a la marca automotriz en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Seguridad e higiene industrial (variable independiente), salario emocional (variable mediadora) y rotación voluntaria de planta en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Presión de supervisión de turno (variable independiente), fatiga muscular (variable mediadora) y quejas de clientes por fallas.' },
      { id: 'd', text: 'Capital psicológico (variable independiente), calidad de vida laboral (variable mediadora) y engagement en el trabajo (variable dependiente).' },
    ],
    correctOptionId: 'd',
    justification:
      'El estudio plantea un modelo de mediación donde el capital psicológico influye en el engagement tanto de forma directa como indirecta a través de la calidad de vida laboral (QWL).',
  },
  {
    id: 'm5-q44',
    moduleId: 5,
    questionNumber: 44,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué enfoque metodológico y diseño de investigación se emplearon en Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: 'Metodología mixta con predominancia cualitativa de grupos de discusión y talleres participativos de diagnóstico sindical en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Enfoque cuantitativo, diseño no experimental de tipo correlacional y transversal aplicado en el entorno de trabajo fabril.' },
      { id: 'c', text: 'Diseño experimental de series temporales interrumpidas con manipulación controlada de los descansos y pausas activas en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'Diseño cualitativo con observación encubierta en líneas de ensamblaje e historias de vida laboral de operarios retirados en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'b',
    justification:
      'El estudio adoptó un enfoque cuantitativo no experimental y transversal para recopilar datos estadísticos de los trabajadores de la empresa mediante escalas validadas.',
  },
  {
    id: 'm5-q45',
    moduleId: 5,
    questionNumber: 45,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Quiénes conformaron la muestra y en qué contexto industrial se aplicó el estudio de Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: '240 tripulantes de cabina y personal de tierra de líneas aéreas comerciales que operan en terminales aeroportuarios de Bali.' },
      { id: 'b', text: '180 ingenieros de diseño de software y analistas de ciberseguridad en parques tecnológicos en la ciudad de Yakarta.' },
      { id: 'c', text: '356 empleados operarios pertenecientes a una empresa de manufactura de ensamblaje automotriz (PT X) en Indonesia en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: '520 trabajadores agrícolas y recolectores de plantaciones de palma aceitera en zonas rurales de la isla de Sumatra.' },
    ],
    correctOptionId: 'c',
    justification:
      'La investigación se realizó con una muestra de 356 trabajadores de una empresa automotriz (denominada PT X) en Indonesia.',
  },
  {
    id: 'm5-q46',
    moduleId: 5,
    questionNumber: 46,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué instrumentos se aplicaron para medir las variables de capital psicológico y calidad de vida laboral?',
    options: [
      { id: 'a', text: 'El cuestionario de Salud General de Goldberg (GHQ-12) y la escala de Desesperanza de Beck aplicada a operarios industriales en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La escala de PsyCap basada en las cuatro dimensiones HERO y el cuestionario de calidad de vida laboral estructurado bajo el modelo de Walton.' },
      { id: 'c', text: 'El inventario de Personalidad NEO-PI-R de Costa y McCrae y la escala de Ansiedad y Depresión Hospitalaria (HADS).' },
      { id: 'd', text: 'La escala de Clima Organizacional de Litwin y Stringer combinada con la medición de Fatiga Laboral de Yoshitake.' },
    ],
    correctOptionId: 'b',
    justification:
      'Se utilizaron instrumentos para medir PsyCap (autoeficacia, esperanza, resiliencia, optimismo), la escala de Walton para QWL (8 dimensiones) y la escala de engagement.',
  },
  {
    id: 'm5-q47',
    moduleId: 5,
    questionNumber: 47,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué análisis psicométrico y estadístico emplearon los autores para contrastar la validez de los instrumentos y las hipótesis?',
    options: [
      { id: 'a', text: 'Pruebas no paramétricas de Kruskal-Wallis combinadas con la prueba de rangos asignados de Wilcoxon para muestras independientes en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'Análisis de conglomerados jerárquicos de Ward y análisis factorial exploratorio con rotación oblicua promax sin estimación de ajuste en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'Modelos de supervivencia de Kaplan-Meier y regresión de riesgos proporcionales de Cox sobre la permanencia de los empleados.' },
      { id: 'd', text: 'Análisis Factorial Confirmatorio (CFA) para verificar la validez de las tres escalas y análisis de rutas/regresión para evaluar la mediación.' },
    ],
    correctOptionId: 'd',
    justification:
      'Los autores realizaron Análisis Factorial Confirmatorio (CFA) en tres fases para validar las tres escalas (mostrando índices RMSEA, GFI, AGFI adecuados) y evaluaron las relaciones estructurales de mediación.',
  },
  {
    id: 'm5-q48',
    moduleId: 5,
    questionNumber: 48,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Cuál fue el hallazgo empírico central sobre la calidad de vida laboral en el modelo de Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: 'La calidad de vida laboral actúa como un mediador parcial significativo en la relación entre el capital psicológico y el engagement de los trabajadores.' },
      { id: 'b', text: 'La calidad de vida laboral actuó como un mediador total absoluto, eliminando por completo cualquier impacto directo del capital psicológico en el marco de las actividades y procesos organizacionales.' },
      { id: 'c', text: 'La calidad de vida laboral no tuvo ninguna relación significativa con el capital psicológico ni con las conductas de dedicación laboral en el marco de las actividades y procesos organizacionales.' },
      { id: 'd', text: 'La calidad de vida laboral evidenció un efecto negativo sobre el engagement, sugiriendo que mejores condiciones reducen el esfuerzo de los operarios en el marco de las actividades y procesos organizacionales.' },
    ],
    correctOptionId: 'a',
    justification:
      'Los resultados indicaron que la calidad de vida laboral media parcialmente la relación entre el capital psicológico y el engagement, observándose impactos directos e indirectos significativos.',
  },
  {
    id: 'm5-q49',
    moduleId: 5,
    questionNumber: 49,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué implicancia práctica para el desarrollo de recursos humanos enfatizan los autores en la industria?',
    options: [
      { id: 'a', text: 'Concentrarse únicamente en aumentar los ritmos de las bandas transportadoras mecánicas para forzar la disciplina laboral en planta.' },
      { id: 'b', text: 'Eliminar los planes de beneficios de bienestar familiar para canalizar todo el presupuesto en propaganda corporativa externa.' },
      { id: 'c', text: 'Diseñar e implementar de manera coordinada estrategias de mejora de las condiciones de trabajo y programas de fortalecimiento de recursos psicológicos.' },
      { id: 'd', text: 'Reducir las pausas operativas de seguridad para maximizar el tiempo efectivo de uso de la maquinaria pesada en cada turno.' },
    ],
    correctOptionId: 'c',
    justification:
      'Los autores recomiendan a las empresas desarrollar estrategias tanto para potenciar los recursos psicológicos del personal como para asegurar una óptima calidad de vida laboral, logrando así un mayor engagement y productividad.',
  },
  {
    id: 'm5-q50',
    moduleId: 5,
    questionNumber: 50,
    authors: 'Wardani y Anwar (2019)',
    reference:
      'Copia de ANTECEDENTE 4.pdf · Investigación empírica en planta automotriz de Indonesia sobre calidad de vida laboral como mediador entre PsyCap y work engagement.',
    question: '¿Qué limitación metodológica principal puede señalarse respecto al alcance muestral del estudio de Wardani y Anwar (2019)?',
    options: [
      { id: 'a', text: 'La pérdida masiva de cuestionarios que impidió alcanzar el tamaño muestral mínimo calculado para el análisis confirmatorio en el marco de las actividades y procesos organizacionales.' },
      { id: 'b', text: 'La concentración de los datos en una única empresa manufacturera automotriz en Indonesia y el uso de diseño transversal con autorreportes.' },
      { id: 'c', text: 'El rechazo unánime de los índices de ajuste factorial en el análisis confirmatorio de la escala de capital psicológico.' },
      { id: 'd', text: 'La ausencia total de correlación bivariada entre cualquiera de las subdimensiones psicológicas y el compromiso de rol.' },
    ],
    correctOptionId: 'b',
    justification:
      'El estudio se desarrolló en una única compañía automotriz (PT X) bajo un diseño transversal, limitando la inferencia de causalidad y sugiriendo la necesidad de estudios en otras ramas productivas y con enfoques longitudinales.',
  },
];
