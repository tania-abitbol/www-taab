import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "domanda-del-giorno",
  label: "La domanda del giorno per coppie",
  h1: "La domanda del giorno per coppie",
  metaTitle: "Domanda del giorno per coppie: ogni giorno una nuova | Bae",
  description:
    "Una nuova domanda di coppia ogni giorno, la stessa per entrambi. Da farsi a cena o da mandarsi per messaggio, gratis e senza registrazione.",
  cover: "coverDaily",
  intro: [
    "Una domanda al giorno, uguale per tutti. Aprite la pagina ognuno per conto suo: troverete la stessa, e la sera potrete confrontare le risposte.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "La vostra domanda di oggi",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "Fatene un rito",
      intro: "Una domanda al giorno sembra poco. In un anno sono 365 conversazioni che non avreste avuto.",
      items: [
        { title: "Sempre allo stesso momento", text: "Al caffè del mattino, a cena, prima di dormire: un rito resiste quando ha un orario fisso." },
        { title: "Si risponde in due", text: "Anche chi legge la domanda risponde. Comincia chi ha avuto la giornata più tranquilla." },
        { title: "A distanza, per messaggio", text: "Copiate la domanda e mandatela al mattino. La risposta arriva con calma, e la sera ne riparlate." },
        { title: "Conservate le migliori", text: "Segnatevi la risposta che vi ha sorpreso. Riletta tra un anno, varrà quanto una foto." },
      ],
    },
    {
      type: "bae",
      title: "Ricevete la domanda del giorno su Bae",
      text: "L'app propone una sua domanda del giorno, con un promemoria per non dimenticarla, e più di 500 altre domande con cui giocare.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Per lasciare una traccia",
      intro: "Le vostre risposte meritano qualcosa di meglio di una chat.",
      items: [
        { name: "Un libro «Noi due» da compilare", why: "La prima impressione, il ricordo più bello, le cose mai dette. Da riempire ognuno per conto suo e rileggere tra dieci anni.", photo: "book", partner: "amazon", query: "libro da compilare coppia la nostra storia" },
        { name: "Un libro di sfide di coppia", why: "Una sfida per pagina, da spuntare insieme tutto l'anno. Per dire addio a «prima o poi dovremmo farlo».", photo: "notebook", partner: "amazon", query: "libro sfide di coppia" },
      ],
    },
  ],
  faq: [
    {
      q: "La domanda cambia davvero ogni giorno?",
      a: "Sì. Cambia a mezzanotte, e nello stesso giorno tutti vedono la stessa. Se quella di oggi non vi ispira, il pulsante «Un'altra domanda» ne propone una diversa.",
    },
    {
      q: "Bisogna registrarsi?",
      a: "No. La pagina funziona senza account e non chiede né nome né indirizzo e-mail.",
    },
    {
      q: "Da dove vengono le domande?",
      a: "Le scrive il team di Bae, il gioco di coppia, e sono prese dalle liste pubblicate su questo sito. Quelle piccanti sono escluse: potete aprire la pagina ovunque.",
    },
  ],
  related: ["questions-pour-couple", "questions-relation-a-distance", "tu-preferes-couple"],
  updated: "2026-12-16",
};
