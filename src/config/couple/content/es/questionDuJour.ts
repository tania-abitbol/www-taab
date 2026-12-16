import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "pregunta-del-dia-para-parejas",
  label: "La pregunta del día para parejas",
  h1: "La pregunta del día para parejas",
  metaTitle: "Pregunta del día para parejas: una nueva cada día | Bae",
  description:
    "Una pregunta nueva para parejas cada día, la misma para los dos. Para la cena o para enviarla por mensaje, gratis y sin registro.",
  cover: "coverDaily",
  intro: [
    "Una pregunta al día, la misma para todo el mundo. Abrid la página cada uno por su lado: os saldrá la misma y por la noche podréis comparar respuestas.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "Vuestra pregunta de hoy",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "Cómo convertirla en un ritual",
      intro: "Una pregunta al día parece poco. En un año son 365 conversaciones que no habríais tenido.",
      items: [
        { title: "Siempre en el mismo momento", text: "Con el café de la mañana, en la cena, al acostaros: un ritual dura cuando tiene hora fija." },
        { title: "Responden los dos", text: "Quien lee la pregunta también contesta. Que empiece quien haya tenido el día más tranquilo." },
        { title: "A distancia, por mensaje", text: "Copia la pregunta y envíala por la mañana. Tu pareja responde cuando pueda y por la noche lo habláis." },
        { title: "Guardad las mejores", text: "Apuntad la respuesta que os haya sorprendido. Leída dentro de un año, valdrá tanto como una foto." },
      ],
    },
    {
      type: "bae",
      title: "Recibe la pregunta del día en Bae",
      text: "La aplicación tiene su propia pregunta del día, con un recordatorio para que no se os pase, y más de 500 preguntas para seguir jugando.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Para dejar huella",
      intro: "Vuestras respuestas merecen algo mejor que un historial de mensajes.",
      items: [
        { name: "Un libro sobre vosotros para rellenar", why: "La primera impresión, el mejor recuerdo, lo que nunca os habéis dicho. Se rellena por separado y se relee dentro de diez años.", photo: "book", partner: "amazon", query: "libro para rellenar en pareja nuestra historia" },
        { name: "Un cuaderno de retos para parejas", why: "Un reto por página, para ir tachando durante el año. Se acabó el «a ver si un día lo hacemos».", photo: "notebook", partner: "amazon", query: "libro de retos para parejas" },
      ],
    },
  ],
  faq: [
    {
      q: "¿La pregunta cambia de verdad todos los días?",
      a: "Sí. Cambia a medianoche y ese día todo el mundo ve la misma. Si la de hoy no os inspira, el botón «Otra pregunta» os propone una distinta.",
    },
    {
      q: "¿Hay que registrarse?",
      a: "No. La página funciona sin cuenta y no pide ni nombre ni correo electrónico.",
    },
    {
      q: "¿De dónde salen las preguntas?",
      a: "Las escribe el equipo de Bae, el juego para parejas, y salen de las listas publicadas en esta web. Las picantes no están incluidas: podéis abrir la página en cualquier sitio.",
    },
  ],
  related: ["questions-pour-couple", "questions-relation-a-distance", "tu-preferes-couple"],
  updated: "2026-12-16",
};
