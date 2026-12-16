import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "preguntas-picantes-para-parejas",
  label: "Preguntas picantes para parejas",
  h1: "30 preguntas picantes para parejas que suben la temperatura",
  metaTitle: "30 preguntas picantes para parejas, en tres niveles | Bae",
  description:
    "30 preguntas picantes para hacerle a tu pareja, en tres niveles: coqueteo, deseo y confidencias. Con las reglas para que nadie se sienta incómodo.",
  cover: "coverSpicy",
  intro: [
    "Hablar de deseo es más fácil cuando la pregunta viene de fuera. Una lista, un juego: respondes, te ríes y descubres cosas que nunca habrías preguntado.",
    "Las 30 preguntas están en tres niveles. Subid al siguiente cuando los dos tengáis ganas, no antes.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Nivel 1: el coqueteo",
      items: [
        "¿Qué fue lo primero en lo que te fijaste de mí?",
        "¿Qué ropa crees que me queda mejor?",
        "¿Qué beso nuestro recuerdas mejor?",
        "¿Qué gesto mío, de lo más normal, te da ganas de besarme?",
        "¿En qué sitio te ha costado más portarte bien conmigo?",
        "¿Qué mensaje mío te haría sonrojar en plena reunión?",
        "¿Qué prenda mía te gusta más quitarme que verme puesta?",
        "¿Qué perfume u olor te recuerda a mí?",
        "¿Quién de los dos liga peor?",
        "¿Qué piropo no te atreves nunca a decirme?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Nivel 2: el deseo",
      items: [
        "¿A qué hora del día me tienes más ganas?",
        "¿Qué es lo que nunca falla para ponerte a tono?",
        "¿Cuál es nuestro mejor recuerdo, de los que no se cuentan?",
        "¿Qué parte de mi cuerpo te gusta más?",
        "¿Dónde te gustaría que nos besáramos y todavía no lo hemos hecho?",
        "¿Prefieres que nos tomemos todo el tiempo del mundo o que sea aquí y ahora?",
        "¿Qué hago que debería hacer más a menudo?",
        "¿Qué música pondrías para una noche a solas?",
        "¿Quién de los dos da el primer paso más veces?",
        "¿Qué hace que te sientas más irresistible?",
      ],
    },
    {
      type: "bae",
      title: "Los temas atrevidos de Bae toman el relevo",
      text: "Preguntas y retos que suben de intensidad a lo largo de la partida, con la opción de dejar fuera los temas que no queráis.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Nivel 3: las confidencias",
      intro: "Conviene recordarlo: decir lo que te apetece no obliga a nadie a hacerlo.",
      items: [
        "¿Hay alguna fantasía de la que nunca me hayas hablado?",
        "¿Qué te gustaría que probáramos?",
        "¿Qué escena te ronda la cabeza?",
        "¿Qué no te atreves a pedirme?",
        "¿Cuál es el lugar más inesperado donde te gustaría quedarte a solas conmigo?",
        "¿Qué ha cambiado en tu deseo desde que empezamos?",
        "¿Qué límite quieres que conozca?",
        "¿Qué te gustaría que te dijera en esos momentos?",
        "¿Cómo sería nuestra noche perfecta, de principio a fin?",
        "¿Por dónde empezamos esta noche?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Tres reglas para que siga siendo un placer",
      items: [
        { title: "Un «paso» sin explicaciones", text: "Cualquiera puede saltarse una pregunta. Quien pasa no tiene que explicar nada, y el otro no insiste." },
        { title: "Nada de juzgar las respuestas", text: "Contar un deseo no es ni una petición ni un reproche. Recíbelo antes de decir lo que piensas." },
        { title: "Lo que se dice queda entre vosotros", text: "Ni capturas de pantalla ni detalles a los amigos. Solo así se responde de verdad." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Para crear ambiente",
      intro: "Para tener a mano antes de la primera pregunta.",
      items: [
        { name: "Un set de masaje", why: "Aceite, vela y veinte minutos para cada uno. Un regalo que se abre y se estrena la misma noche.", photo: "massage", partner: "amazon", query: "set masaje parejas aceite vela" },
        { name: "Un juego de cartas picante", why: "Las preguntas y los retos ya están escritos, solo queda sacar una carta. Elige uno que permita apartar las que no os convenzan.", photo: "toast", partner: "amazon", query: "juego de cartas picante para parejas" },
      ],
    },
  ],
  faq: [
    {
      q: "¿Cómo hacer preguntas picantes sin pasar vergüenza?",
      a: "Empieza por el primer nivel, que es puro coqueteo, y responde tú también a cada pregunta. La vergüenza se va cuando los dos os abrís al mismo ritmo.",
    },
    {
      q: "¿Se pueden enviar estas preguntas por WhatsApp?",
      a: "Sí, las del primer nivel funcionan muy bien y mantienen la chispa durante el día. Para las confidencias, mejor en persona.",
    },
    {
      q: "¿Qué hago si una respuesta me incomoda?",
      a: "Dilo sin más, sin reprochar a tu pareja que haya contestado. Podéis cambiar de nivel o parar: el juego solo tiene gracia si los dos estáis a gusto.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
