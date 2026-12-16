import type { CouplePage } from "../../types";

export const ideesCadeaux: CouplePage = {
  key: "idees-cadeaux-couple",
  slug: "regalos-para-parejas",
  label: "Regalos para parejas",
  h1: "Regalos para parejas: 16 ideas originales para disfrutar los dos",
  metaTitle: "Regalos para parejas: 16 ideas originales para dos | Bae",
  description:
    "16 regalos originales para tu novio, tu novia o tu pareja: para jugar, recordar, escaparse y mimarse. Para San Valentín, Navidad o vuestro aniversario.",
  cover: "coverGifts",
  intro: [
    "El regalo que se recuerda casi nunca es el más caro. Es el que dice «tengo ganas de pasar tiempo contigo».",
    "Aquí van 16 ideas para disfrutar en pareja, para Navidad, Reyes, San Valentín o porque sí. No los hemos probado todos: nosotros ponemos la idea y tú eliges el modelo.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "Para jugar",
      items: [
        { name: "Un juego de cartas con preguntas", why: "Una carta, una pregunta, y la noche arranca sola. Para dejarlo en la mesa a la hora de cenar, sin pantallas.", photo: "cards", partner: "amazon", query: "juego de cartas preguntas para parejas" },
        { name: "Un juego de mesa para dos", why: "La revancha de la semana pasada, velas incluidas. Elige uno pensado para dos jugadores, con partidas de menos de media hora.", photo: "boardGame", partner: "amazon", query: "juego de mesa 2 jugadores" },
        { name: "Un puzle con vuestra foto", why: "Vuestra mejor foto, en mil piezas. Varias noches de equipo y, al final, un marco en la pared.", photo: "puzzle", partner: "etsy", query: "puzzle personalizado foto pareja" },
        { name: "Un cuaderno de retos para parejas", why: "Un reto por página, para ir tachando durante el año. Se acabó el «a ver si un día lo hacemos».", photo: "notebook", partner: "amazon", query: "libro de retos para parejas" },
      ],
    },
    {
      type: "bae",
      title: "El regalo de cero euros: una partida de Bae",
      text: "Descarga Bae antes de dar el regalo y escribe en la tarjeta «esta noche jugamos». Más de 500 preguntas para acompañar cualquier otro detalle.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "Para recordar",
      items: [
        { name: "Un álbum de fotos en papel", why: "Vuestras fotos duermen en un teléfono. Impresas y con notas a mano, se hojean durante años.", photo: "album", partner: "amazon", query: "álbum de fotos pareja para rellenar" },
        { name: "El mapa estelar de la noche en que os conocisteis", why: "El cielo tal como estaba la noche en que empezó todo. Necesitarás la fecha y el lugar exactos.", photo: "stars", partner: "etsy", query: "mapa estelar personalizado pareja" },
        { name: "Una cámara instantánea", why: "Clic, sale la foto y acaba en la puerta de la nevera. Acuérdate de meter un paquete de película en el regalo.", photo: "camera", partner: "amazon", query: "cámara instantánea" },
        { name: "Un libro sobre vosotros para rellenar", why: "La primera impresión, el mejor recuerdo, lo que nunca os habéis dicho. Se rellena por separado y se relee dentro de diez años.", photo: "book", partner: "amazon", query: "libro para rellenar en pareja nuestra historia" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "Para escaparse",
      items: [
        { name: "Una escapada de fin de semana", why: "Dos días solo para vosotros, en un sitio elegido pensando en tu pareja. Mira las condiciones de cancelación antes de reservar.", photo: "weekend", partner: "booking", query: "" },
        { name: "Una noche en un alojamiento diferente", why: "Una cabaña, una casa en un árbol, un barco: años después se sigue contando. Reserva con tiempo si es para un fin de semana.", photo: "cabin", partner: "booking", query: "" },
        { name: "Una actividad con fecha", why: "Una cata, un taller, una visita en la ciudad de vuestro próximo viaje. Va en el sobre, junto a los billetes.", photo: "toast", partner: "getyourguide", query: "actividades para parejas" },
        { name: "Un mapamundi para rascar", why: "País visitado, país rascado. Colgado en la pared, da sobre todo ganas de reservar el siguiente.", photo: "pinMap", partner: "amazon", query: "mapa mundi para rascar" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "Para mimarse",
      items: [
        { name: "Un set de masaje", why: "Aceite, vela y veinte minutos para cada uno. Un regalo que se abre y se estrena la misma noche.", photo: "massage", partner: "amazon", query: "set masaje parejas aceite vela" },
        { name: "Una clase de cocina para dos", why: "Harina por todas partes y una receta para repetir en casa. Para quienes prefieren hacer cosas antes que acumularlas.", photo: "cooking", partner: "getyourguide", query: "clase de cocina" },
        { name: "Dos albornoces a juego", why: "Como en un hotel, pero todos los domingos por la mañana. Elige un algodón grueso, que dure años.", photo: "bathrobes", partner: "amazon", query: "albornoz pareja algodón" },
        { name: "Una joya grabada", why: "Una fecha, unas iniciales, unas coordenadas. Un secreto vuestro que se lleva puesto todos los días.", photo: "jewellery", partner: "etsy", query: "joya grabada personalizada pareja" },
      ],
    },
    {
      type: "tips",
      id: "bien-choisir",
      title: "Cómo acertar",
      items: [
        { title: "Parte de una frase que haya dicho", text: "«Ojalá viajáramos más» vale más que cualquier lista. Repasa vuestros últimos mensajes." },
        { title: "Regala tiempo con el objeto", text: "Un juego con una noche para estrenarlo, una escapada con la fecha ya puesta. Si no, el regalo se queda en un cajón." },
        { title: "Escribe la tarjeta", text: "Tres líneas sobre por qué lo has elegido. Muchas veces es lo que se guarda." },
      ],
    },
  ],
  faq: [
    {
      q: "¿Qué regalar a tu pareja por vuestro aniversario?",
      a: "Algo que hable de vuestra historia: el mapa estelar de la primera noche, un álbum del año o una vuelta al sitio de la primera cita.",
    },
    {
      q: "¿Qué regalo para parejas hay con poco presupuesto?",
      a: "Un juego de cartas con preguntas, un libro para rellenar o un álbum hecho a mano cuestan poco. Una noche organizada por ti de principio a fin solo cuesta tiempo.",
    },
    {
      q: "¿Qué regalar en San Valentín si lleváis muchos años de relación?",
      a: "Algo que no hayáis hecho nunca. Después de varios años, la novedad emociona más que un objeto: una noche fuera, una clase, un juego que cambie vuestras conversaciones.",
    },
  ],
  related: ["idees-de-date", "questions-relation-a-distance", "questions-pour-couple"],
  updated: "2026-12-16",
};
