import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "planes-en-pareja",
  label: "Planes en pareja",
  h1: "24 planes en pareja, en casa o fuera",
  metaTitle: "24 planes en pareja, en casa o fuera (con generador) | Bae",
  description:
    "24 planes en pareja e ideas para citas, por presupuesto y lugar, con un generador que elige por vosotros. Desde planes gratis hasta algún capricho.",
  cover: "coverDates",
  intro: [
    "«¿Qué hacemos hoy?» «No sé, ¿y tú?» Lo más difícil de un plan en pareja es elegirlo.",
    "Decid cuánto queréis gastar y si os apetece salir. El generador propone una idea, y tenéis la lista completa justo debajo.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "El generador de planes en pareja",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "El plan más fácil cabe en el bolsillo",
      text: "Una partida de Bae dura lo que dura una copa. Elegid un tema, poned el teléfono entre los dos y ya tenéis plan.",
    },
    {
      type: "products",
      id: "reserver",
      title: "Cuando preferís reservar",
      intro: "Para las noches en que nadie quiere organizar, o para regalar la cita.",
      items: [
        { name: "Una cena especial", why: "Con espectáculo, en un barco o con vistas: la mesa y el plan van en la misma reserva. Ideal para una fecha señalada.", photo: "dinner", partner: "getyourguide", query: "cena romántica" },
        { name: "Un fin de semana para dos", why: "Una noche lejos de casa cambia más la conversación que diez cenas. Busca un sitio con desayuno incluido y sin prisa por la mañana.", photo: "lake", partner: "booking", query: "" },
        { name: "Un taller o una visita", why: "Cocina, una cata, una ruta por vuestra propia ciudad: una fecha, una actividad y nada más que organizar.", photo: "workshop", partner: "getyourguide", query: "taller de cocina" },
        { name: "Un póster de 100 citas para rascar", why: "Cien ideas escondidas bajo una capa. Rascáis una por semana, sin hacer trampas.", photo: "cheers", partner: "amazon", query: "póster rascar 100 citas pareja" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "Qué hace buena una cita",
      items: [
        { title: "Una fecha en el calendario", text: "«Un día de estos» nunca llega. Fijad el día, como haríais para cenar con amigos." },
        { title: "Por turnos", text: "Este mes organiza uno y el siguiente, el otro. Quien no organiza no tiene derecho a quejarse." },
        { title: "Algo nuevo", text: "Un sitio, un plato, una actividad: basta un solo elemento desconocido para que la noche no se parezca a las demás." },
        { title: "Los teléfonos, lejos", text: "No hace falta apagarlos. Fuera de la mesa y fuera de la mano, ya es otra noche." },
      ],
    },
  ],
  faq: [
    {
      q: "¿Qué planes en pareja se pueden hacer gratis?",
      a: "El paseo sin destino, la noche de preguntas, la playlist de vuestra historia o el amanecer no cuestan nada. Elegid «Gratis» en el generador para verlos todos.",
    },
    {
      q: "¿Qué hacer en pareja en casa entre semana?",
      a: "Algo corto, con principio y final: una cata a ciegas, un torneo de tres juegos, una noche sin pantallas. Importa más el formato que la duración.",
    },
    {
      q: "¿Cada cuánto conviene tener una cita en pareja?",
      a: "El buen ritmo es el que de verdad cumplís. Una noche fija cada dos semanas vale más que una promesa semanal abandonada al mes.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
