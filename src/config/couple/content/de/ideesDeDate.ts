import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "date-ideen",
  label: "Date-Ideen für Paare",
  h1: "24 Date-Ideen für Paare, zu Hause oder unterwegs",
  metaTitle: "24 Date-Ideen für Paare, mit Date-Generator | Bae",
  description:
    "24 Date-Ideen für Paare, sortiert nach Budget und Ort, von kostenlos bis „Wir gönnen uns was“. Der Generator nimmt euch die Entscheidung ab.",
  cover: "coverDates",
  intro: [
    "„Was machen wir heute Abend?“ „Weiß nicht, und du?“ Das Schwierigste an einem Date ist, sich für eins zu entscheiden.",
    "Wählt euer Budget und ob ihr rauswollt. Der Generator schlägt euch etwas vor, die komplette Liste steht direkt darunter.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "Der Generator für Date-Ideen",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "Die einfachste Idee steckt in eurer Hosentasche",
      text: "Eine Runde Bae dauert so lange wie ein Getränk. Thema aussuchen, Handy zwischen euch legen, und der Abend läuft.",
    },
    {
      type: "products",
      id: "reserver",
      title: "Wenn ihr lieber etwas bucht",
      intro: "Für Abende, an denen keiner planen will, oder als Date zum Verschenken.",
      items: [
        { name: "Ein Dinner-Erlebnis für zwei", why: "Eine Schifffahrt mit Abendessen, eine kulinarische Tour, ein Menü mit Programm: ein Termin, zwei Plätze, kein Abwasch.", photo: "dinner", partner: "getyourguide", query: "Dinner" },
        { name: "Ein Wochenende zu zweit", why: "Eine Nacht weit weg von zu Hause verändert eure Gespräche mehr als zehn Abendessen. Am besten mit Frühstück buchen, dann muss keiner früh raus.", photo: "lake", partner: "booking", query: "" },
        { name: "Ein Workshop oder eine Führung", why: "Kochen, ein Tasting, eine Tour durch die eigene Stadt: ein Termin, eine Aktivität, und um den Rest kümmern sich andere.", photo: "workshop", partner: "getyourguide", query: "Workshop" },
        { name: "Ein Rubbelposter mit 100 Dates", why: "Hundert Ideen, versteckt unter einer Rubbelschicht. Jede Woche legt ihr eine frei, Schummeln ausgeschlossen.", photo: "cheers", partner: "amazon", query: "100 dates poster zum rubbeln paare" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "Was ein gutes Date ausmacht",
      items: [
        { title: "Ein Termin im Kalender", text: "„Demnächst mal“ kommt nie. Legt den Tag fest, wie bei einer Verabredung mit Freunden." },
        { title: "Immer abwechselnd", text: "Diesen Monat plant der eine, nächsten Monat der andere. Wer nicht plant, darf auch nicht meckern." },
        { title: "Eine Sache ist neu", text: "Ein Ort, ein Gericht, eine Aktivität: Eine einzige Unbekannte reicht, damit der Abend nicht wie alle anderen wird." },
        { title: "Handys außer Reichweite", text: "Ausschalten muss nicht sein. Nicht auf dem Tisch und nicht in der Hand, das macht schon einen anderen Abend." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Date-Ideen kosten nichts?",
      a: "Der Spaziergang ohne Ziel, der Frageabend, die Playlist eurer Geschichte oder der Sonnenaufgang kosten keinen Cent. Wählt im Generator „Kostenlos“, dann seht ihr alle.",
    },
    {
      q: "Was kann man als Paar unter der Woche zu Hause machen?",
      a: "Etwas Kurzes mit Anfang und Ende: ein Blind-Tasting, ein Turnier mit drei Spielen, ein Abend ohne Bildschirm. Der Rahmen zählt mehr als die Dauer.",
    },
    {
      q: "Wie oft sollte man als Paar Dates planen?",
      a: "So oft, wie ihr es wirklich durchhaltet. Ein fester Abend alle zwei Wochen ist besser als ein wöchentlicher Vorsatz, der nach einem Monat einschläft.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
