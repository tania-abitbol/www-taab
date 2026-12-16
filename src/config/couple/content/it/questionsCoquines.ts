import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "domande-piccanti-coppia",
  label: "Domande piccanti per coppie",
  h1: "30 domande piccanti per coppie, per alzare la temperatura",
  metaTitle: "30 domande piccanti per coppie: dal flirt in su | Bae",
  description:
    "30 domande piccanti da farsi in coppia, su tre livelli: flirt, desiderio, confidenze. Con le regole per stare bene in due, senza imbarazzi.",
  cover: "coverSpicy",
  intro: [
    "Parlare di desiderio è più facile quando la domanda arriva da fuori. Una lista, un gioco: si risponde, si ride, e si scopre quello che non si sarebbe mai chiesto.",
    "Le 30 domande sono divise in tre livelli. Salite quando ne avete voglia entrambi, non prima.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Livello 1: il flirt",
      items: [
        "Qual è la prima cosa che hai notato di me?",
        "Secondo te, con quale vestito sto meglio?",
        "Quale nostro bacio ricordi meglio?",
        "Quale mio gesto qualunque ti fa venire voglia di baciarmi?",
        "In quale posto hai fatto più fatica a comportarti bene con me?",
        "Quale mio messaggio ti farebbe arrossire in piena riunione?",
        "Cosa indosso che preferiresti togliermi?",
        "Quale profumo o odore ti fa pensare a me?",
        "Chi dei due è una frana a flirtare?",
        "Quale complimento non osi mai farmi?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Livello 2: il desiderio",
      items: [
        "In quale momento della giornata hai più voglia di me?",
        "Cosa ti crea l'atmosfera giusta a colpo sicuro?",
        "Qual è il nostro ricordo più bello, di quelli che non si raccontano?",
        "Quale parte del mio corpo preferisci?",
        "Dove vorresti baciarmi, tra i posti in cui non è ancora successo?",
        "Preferisci fare le cose con calma o non aspettare un secondo?",
        "Cosa faccio già che dovrei fare più spesso?",
        "Che musica metteresti per una serata solo nostra?",
        "Chi dei due fa più spesso il primo passo?",
        "Cosa ti fa sentire più desiderabile?",
      ],
    },
    {
      type: "bae",
      title: "Da qui in poi ci pensano i temi audaci di Bae",
      text: "Domande e sfide che diventano più intense durante la partita, con la possibilità di escludere gli argomenti che non vi vanno.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Livello 3: le confidenze",
      intro: "Da ricordare: dire cosa si desidera non obbliga nessuno a farlo.",
      items: [
        "C'è un desiderio di cui non mi hai mai parlato?",
        "Cosa ti piacerebbe provare insieme?",
        "Quale scenario ti gira per la testa?",
        "Cosa non hai il coraggio di chiedermi?",
        "Qual è il posto più improbabile in cui vorresti un appuntamento con me?",
        "Cosa è cambiato nel tuo desiderio dai nostri inizi?",
        "Quale limite vuoi che io conosca?",
        "Cosa ti piacerebbe sentirmi dire, in quei momenti?",
        "Come sarebbe la nostra serata perfetta, dall'inizio alla fine?",
        "Da cosa cominciamo stasera?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Tre regole perché resti un piacere",
      items: [
        { title: "Un «passo» senza spiegazioni", text: "Ognuno può rifiutare una domanda. Chi passa non deve spiegare niente, e nessuno insiste." },
        { title: "Nessun giudizio sulle risposte", text: "Un desiderio confidato non è una richiesta né un rimprovero. Accoglilo, prima di dire cosa ne pensi." },
        { title: "Quello che vi dite resta tra voi", text: "Niente screenshot, niente racconti agli amici. Solo così si risponde davvero." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Per l'atmosfera",
      intro: "Da preparare prima della prima domanda.",
      items: [
        { name: "Un set per massaggi", why: "Olio, candela, venti minuti a testa. Il regalo che si apre e si usa la sera stessa.", photo: "massage", partner: "amazon", query: "set massaggio coppia olio candela" },
        { name: "Un gioco di carte piccante", why: "Domande e sfide sono già scritte, basta pescare. Scegline uno che permetta di mettere da parte alcune carte.", photo: "toast", partner: "amazon", query: "gioco di carte piccante coppia" },
      ],
    },
  ],
  faq: [
    {
      q: "Come iniziare con le domande piccanti senza imbarazzo?",
      a: "Parti dal primo livello, che è puro flirt, e rispondi anche tu a ogni domanda. L'imbarazzo sparisce quando ci si apre in due, allo stesso ritmo.",
    },
    {
      q: "Si possono fare queste domande per messaggio?",
      a: "Sì, quelle del primo livello sono perfette e tengono viva l'attesa durante la giornata. Per le confidenze, meglio essere insieme.",
    },
    {
      q: "Cosa fare se una risposta mi mette a disagio?",
      a: "Dillo con semplicità, senza far pesare la risposta a chi l'ha data. Potete cambiare livello o fermarvi: il gioco ha senso solo se state bene entrambi.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
