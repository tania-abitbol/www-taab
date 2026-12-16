import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "idee-appuntamenti-di-coppia",
  label: "Idee per appuntamenti di coppia",
  h1: "24 idee per appuntamenti di coppia, a casa o fuori",
  metaTitle: "24 idee per appuntamenti di coppia, per ogni budget | Bae",
  description:
    "24 idee per un appuntamento di coppia, divise per budget e luogo, con un generatore che sceglie per voi. Dalle serate gratis a quelle speciali.",
  cover: "coverDates",
  intro: [
    "«Che facciamo stasera?» «Boh, tu?» La parte più difficile di un appuntamento è decidere quale.",
    "Scegliete il budget e se avete voglia di uscire. Il generatore vi propone un'idea, e la lista completa è subito sotto.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "Il generatore di idee per la serata",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "L'idea più semplice vi sta in tasca",
      text: "Una partita a Bae dura quanto un aperitivo. Scegliete un tema, mettete il telefono in mezzo, e la serata è partita.",
    },
    {
      type: "products",
      id: "reserver",
      title: "Quando preferite prenotare",
      intro: "Per le sere in cui nessuno ha voglia di organizzare, o per regalare l'appuntamento.",
      items: [
        { name: "Una cena diversa dal solito", why: "Una cena con vista, un tour gastronomico, una tavolata a casa di chi cucina. Voi dovete solo arrivare con la fame giusta.", photo: "dinner", partner: "getyourguide", query: "cena romantica" },
        { name: "Un weekend in due", why: "Una notte lontano da casa cambia le conversazioni più di dieci cene. Cercate una camera con colazione, al resto si pensa dopo.", photo: "lake", partner: "booking", query: "" },
        { name: "Un laboratorio o una visita", why: "Cucina, degustazione, visita della vostra stessa città: una data, un'attività, e nient'altro da organizzare.", photo: "workshop", partner: "getyourguide", query: "laboratorio artigianale" },
        { name: "Un poster da grattare con 100 appuntamenti", why: "Cento idee nascoste sotto una patina. Ne grattate una a settimana, senza poter barare.", photo: "cheers", partner: "amazon", query: "poster da grattare 100 appuntamenti coppia" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "Cosa rende bello un appuntamento",
      items: [
        { title: "Una data in agenda", text: "«Una di queste sere» non arriva mai. Fissate il giorno, come per una cena con gli amici." },
        { title: "Una volta a testa", text: "Un mese organizzi tu, il mese dopo si fa cambio. Chi non organizza non ha diritto di critica." },
        { title: "Una cosa nuova", text: "Un posto, un piatto, un'attività: basta una sola novità perché la serata non somigli alle altre." },
        { title: "Telefoni a distanza", text: "Non serve spegnerli. Basta tenerli lontani dal tavolo e dalle mani, ed è già un'altra serata." },
      ],
    },
  ],
  faq: [
    {
      q: "Cosa fare in coppia senza spendere soldi?",
      a: "La passeggiata senza meta, la serata domande, la playlist della vostra storia o l'alba non costano niente. Scegliete «Gratis» nel generatore per vederle tutte.",
    },
    {
      q: "Cosa fare in coppia a casa una sera in settimana?",
      a: "Un'attività breve, con un inizio e una fine: una degustazione alla cieca, un torneo di tre giochi, una serata senza schermi. Conta più la formula della durata.",
    },
    {
      q: "Ogni quanto organizzare una serata di coppia?",
      a: "Il ritmo giusto è quello che riuscite a mantenere. Una sera fissa ogni due settimane vale più di una promessa settimanale abbandonata dopo un mese.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
