import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "frage-des-tages-fuer-paare",
  label: "Frage des Tages für Paare",
  h1: "Die Frage des Tages für Paare",
  metaTitle: "Frage des Tages für Paare: jeden Tag eine neue | Bae",
  description:
    "Jeden Tag eine neue Frage für Paare, dieselbe für euch beide. Fürs Abendessen oder als Nachricht zwischendurch, kostenlos und ohne Anmeldung.",
  cover: "coverDaily",
  intro: [
    "Eine Frage am Tag, für alle dieselbe. Öffnet die Seite jeder für sich: Ihr seht dieselbe Frage und könnt abends eure Antworten vergleichen.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "Eure Frage für heute",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "Macht ein Ritual daraus",
      intro: "Eine Frage am Tag klingt nach wenig. In einem Jahr sind das 365 Gespräche, die ihr sonst nicht geführt hättet.",
      items: [
        { title: "Immer zur gleichen Zeit", text: "Beim ersten Kaffee, beim Abendessen, vor dem Einschlafen: Ein Ritual hält, wenn es eine feste Uhrzeit hat." },
        { title: "Beide antworten", text: "Wer die Frage vorliest, antwortet auch. Es beginnt, wer den ruhigeren Tag hatte." },
        { title: "Aus der Ferne per Nachricht", text: "Kopiert die Frage und verschickt sie morgens. Die Antwort kommt, wenn Zeit ist, und abends redet ihr darüber." },
        { title: "Hebt die besten auf", text: "Schreibt die Antwort auf, die euch überrascht hat. In einem Jahr ist sie so viel wert wie ein Foto." },
      ],
    },
    {
      type: "bae",
      title: "Die Frage des Tages gibt es auch in Bae",
      text: "Die App hat ihre eigene Frage des Tages, mit Erinnerung, damit ihr sie nicht vergesst. Dazu kommen mehr als 500 weitere Fragen zum Spielen.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Damit etwas bleibt",
      intro: "Eure Antworten haben mehr verdient als einen Chatverlauf.",
      items: [
        { name: "Ein Ausfüllbuch über euch zwei", why: "Der erste Eindruck, die schönste Erinnerung, das nie Gesagte. Jeder füllt seinen Teil aus, in zehn Jahren lest ihr es wieder.", photo: "book", partner: "amazon", query: "ausfüllbuch für paare unsere geschichte" },
        { name: "Ein Challenge-Buch für Paare", why: "Pro Seite eine Aufgabe, das ganze Jahr über zum Abhaken. Schluss mit „Das müssten wir mal machen“.", photo: "notebook", partner: "amazon", query: "challenge buch für paare" },
      ],
    },
  ],
  faq: [
    {
      q: "Gibt es wirklich jeden Tag eine neue Frage?",
      a: "Ja. Sie wechselt um Mitternacht, und am selben Tag sehen alle dieselbe. Wenn euch die Frage nicht anspricht, bekommt ihr über „Andere Frage“ eine neue.",
    },
    {
      q: "Muss man sich anmelden?",
      a: "Nein. Die Seite funktioniert ohne Konto und fragt weder nach Namen noch nach E-Mail-Adresse.",
    },
    {
      q: "Woher kommen die Fragen?",
      a: "Das Team hinter Bae, dem Spiel für Paare, schreibt sie. Sie stammen aus den Listen auf dieser Website. Die heißen Fragen sind nicht dabei: Ihr könnt die Seite also überall öffnen.",
    },
  ],
  related: ["questions-pour-couple", "questions-relation-a-distance", "tu-preferes-couple"],
  updated: "2026-12-16",
};
