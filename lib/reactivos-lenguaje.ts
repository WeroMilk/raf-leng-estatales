/** Prueba de despegue — Lenguaje. Reactivos 1 a 30 según el cuadernillo. */

export interface ReactivoLenguaje {
  numero: number;
  pregunta: string;
  opciones: { letra: string; texto: string }[];
  respuestaCorrecta: string;
}

const CLAVE = "ACCABABAACCCACCBABCAACAACBCBBA";

const TEXTOS: Record<number, { pregunta: string; opciones: string[] }> = {
  1: {
    pregunta: "¿Quién es Maarak?",
    opciones: ["un niño", "un robot", "un humanoide"],
  },
  2: {
    pregunta: "¿Quién es la abuela?",
    opciones: ["la madre biológica de la madre de Maarak", "una modelo", "un robot"],
  },
  3: {
    pregunta: "¿Dónde está Maarak?",
    opciones: ["en un hospital", "en un laboratorio", "en la casa familiar"],
  },
  4: {
    pregunta: "¿Qué hizo llorar a Maarak?",
    opciones: [
      "ver que su abuela se quedó inmóvil",
      "no comprender lo que su madre le explicaba",
      "presenciar que unos camilleros cargaran el cuerpo de su abuela",
    ],
  },
  5: {
    pregunta: "¿Qué le pasó primero a la abuela?",
    opciones: ["se quedó inmóvil", "le extrajeron el tubo de inserción", "fue cargada por unas máquinas"],
  },
  6: {
    pregunta: "¿Quién colocó un tubo en la abuela posteriormente a las escaladas y mejoras?",
    opciones: ["el diestro", "la madre", "un androide"],
  },
  7: {
    pregunta: "Por su contenido, ¿cuál es la finalidad del texto?",
    opciones: [
      "contar la historia de lo que hacen los diestros",
      "contar las experiencias de vida de un niño",
      "dar a conocer información científica a manera de relato",
    ],
  },
  8: {
    pregunta: "¿Dónde podrías encontrar este tipo de texto?",
    opciones: [
      "en una página de cuentos",
      "en una compilación de poemas",
      "en una sección de “Ciencia y tecnología” de un diario",
    ],
  },
  9: {
    pregunta: "¿Quién es el personaje principal del texto?",
    opciones: ["el niño", "la abuela", "la madre"],
  },
  10: {
    pregunta: "¿Quién cuenta la historia?",
    opciones: ["Maarak", "la madre", "un narrador"],
  },
  11: {
    pregunta: "Localiza la palabra subrayada en el primer párrafo. ¿Con cuál palabra la podrías sustituir?",
    opciones: ["secado", "vaciado", "retirado"],
  },
  12: {
    pregunta:
      "Por la temática y elementos que aparecen en el relato, un texto como este se podría encontrar en una biblioteca, en la sección de:",
    opciones: ["literatura realista", "literatura fantástica", "literatura de ciencia ficción"],
  },
  13: {
    pregunta: "¿Qué conflicto enfrenta Maarak?",
    opciones: [
      "no sabe qué le sucedió a su abuela",
      "le cuesta ver que su abuela ha cambiado mucho",
      "les tiene miedo a los robots",
    ],
  },
  14: {
    pregunta: "¿Por qué se queda inmóvil la abuela de Maarak al principio del relato?",
    opciones: ["porque se muere", "porque se desmaya", "porque la desactivan"],
  },
  15: {
    pregunta:
      "¿A quién se refiere “este” en el fragmento del segundo párrafo del texto que dice: Este miró al niño y le musitó sonriendo: “Tu abuela está de vuelta en casa”?",
    opciones: ["a Maarak", "a un robot", "a un técnico"],
  },
  16: {
    pregunta: "¿Qué sintió el niño cuando los indicadores del robot titilaron?",
    opciones: ["enojo", "alegría", "miedo"],
  },
  17: {
    pregunta: "¿Qué lazo sanguíneo tenía Maarak con la abuela?",
    opciones: ["ninguno", "era su nieto", "era su pariente lejano"],
  },
  18: {
    pregunta: "¿Con qué palabra sustituirías “titilaron”?",
    opciones: ["prendieron", "centellearon", "se apagaron"],
  },
  19: {
    pregunta: "¿A cuál de estas acepciones se refiere la palabra “modelo” en el texto?",
    opciones: [
      "persona que se dedica al modelaje",
      "persona que merece ser imitada por sus cualidades",
      "cosa que reúne las mismas cualidades del conjunto",
    ],
  },
  20: {
    pregunta: "¿Cuál de estos enunciados es verdadero?",
    opciones: [
      "Maarak ama mucho a su abuela",
      "Maarak sabe mucho de robots",
      "Maraak se parece mucho a su abuela",
    ],
  },
  21: {
    pregunta: "Según la lectura, ¿qué pieza es clave para que los robots “cobren vida”?",
    opciones: ["el tubo de inserción", "los cargadores eléctricos", "las baterías y fuentes solares"],
  },
  22: {
    pregunta: "¿Cómo crees que era la relación de Maarak con la abuela?",
    opciones: ["buena", "distante", "entrañable"],
  },
  23: {
    pregunta: "Por la reacción del niño, ¿cómo crees que se sintió al ver a su abuela inmóvil?",
    opciones: ["aterrado", "incrédulo", "sorprendido"],
  },
  24: {
    pregunta: "¿Dónde piensas que estuvo la abuela durante su ausencia?",
    opciones: ["en un taller", "en un hospital", "en un asilo"],
  },
  25: {
    pregunta: "¿Cuál de estos enunciados es verdadero con respecto a los robots, según el cuento?",
    opciones: ["tienen sentimientos", "pueden concebir hijos", "asumen funciones afectivas"],
  },
  26: {
    pregunta: "¿Qué otro título le pondrías al texto, que condensara el mensaje que comunica?",
    opciones: ["El gran susto", "Amor sin límites", "Los adelantos científicos"],
  },
  27: {
    pregunta: "Por su función, ¿a qué parte del cuerpo humano pudiera parecerse el tubo de inserción?",
    opciones: ["a un hueso", "a la tráquea", "al cerebro"],
  },
  28: {
    pregunta: "¿Qué se puede inferir sobre el mundo en el que viven Maarak y su familia?",
    opciones: [
      "es un mundo donde ya no existen los humanos",
      "es un mundo futurista en el que la tecnología permite recrear personas",
      "es un mundo medieval donde existen criaturas mágicas",
    ],
  },
  29: {
    pregunta: "¿Qué reflexión ética podría plantear este texto?",
    opciones: [
      "si los niños deben ser educados por robots en vez de por humanos",
      "si la tecnología puede reemplazar por completo los lazos afectivos humanos",
      "si los robots deberían tener emociones reales",
    ],
  },
  30: {
    pregunta: "Desde una perspectiva crítica, ¿qué podría simbolizar el abrazo final de Maarak a su abuela?",
    opciones: [
      "la aceptación emocional más allá de la apariencia física",
      "el error del niño al no distinguir entre humanos y máquinas",
      "el rechazo de Maarak a todo lo tecnológico",
    ],
  },
};

const LETRAS = ["a", "b", "c"];

export function getReactivoLenguaje(numero: number): ReactivoLenguaje | null {
  const texto = TEXTOS[numero];
  if (!texto) return null;
  const correcta = CLAVE[numero - 1] ?? "";
  return {
    numero,
    pregunta: texto.pregunta,
    opciones: texto.opciones.map((textoOpcion, i) => ({ letra: LETRAS[i], texto: textoOpcion })),
    respuestaCorrecta: correcta,
  };
}
