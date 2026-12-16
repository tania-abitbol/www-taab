import type { CouplePage } from "../../types";

export const ideesCadeaux: CouplePage = {
  key: "idees-cadeaux-couple",
  slug: "geschenkideen-fuer-paare",
  label: "Geschenkideen für Paare",
  h1: "Geschenkideen für Paare: 16 Geschenke, die ihr zusammen erlebt",
  metaTitle: "Geschenkideen für Paare: 16 Geschenke für zwei | Bae",
  description:
    "16 Geschenkideen für deinen Freund oder deine Freundin: zum Spielen, Erinnern, Wegfahren und Kuscheln. Für Valentinstag, Weihnachten oder den Jahrestag.",
  cover: "coverGifts",
  intro: [
    "Das Geschenk, das in Erinnerung bleibt, ist selten das teuerste. Es ist das, das sagt: „Ich will Zeit mit dir verbringen.“",
    "Hier sind 16 Ideen für zwei, zu Weihnachten, zum Valentinstag oder einfach so. Wir haben nicht alle selbst ausprobiert: Von uns kommt die Idee, das passende Modell suchst du aus.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "Zum Spielen",
      items: [
        { name: "Ein Kartenspiel mit Fragen", why: "Eine Karte, eine Frage, und der Abend läuft von selbst. Gehört auf den Esstisch, ganz ohne Bildschirm.", photo: "cards", partner: "amazon", query: "fragen kartenspiel für paare" },
        { name: "Ein Brettspiel für zwei", why: "Die Revanche für letzte Woche, Kerzenlicht inklusive. Nimm ein Spiel, das wirklich für zwei gedacht ist und keine halbe Stunde dauert.", photo: "boardGame", partner: "amazon", query: "brettspiel für 2 personen" },
        { name: "Ein Puzzle mit eurem Foto", why: "Euer schönstes Foto in tausend Teilen. Erst ein paar Abende zu zweit, dann ein Rahmen an der Wand.", photo: "puzzle", partner: "etsy", query: "fotopuzzle personalisiert paar" },
        { name: "Ein Challenge-Buch für Paare", why: "Pro Seite eine Aufgabe, das ganze Jahr über zum Abhaken. Schluss mit „Das müssten wir mal machen“.", photo: "notebook", partner: "amazon", query: "challenge buch für paare" },
      ],
    },
    {
      type: "bae",
      title: "Das Geschenk für null Euro: eine Runde Bae",
      text: "Lade Bae vorher herunter und schreib in die Karte: „Heute Abend wird gespielt.“ Mehr als 500 Fragen, die zu jedem anderen Geschenk passen.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "Zum Erinnern",
      items: [
        { name: "Ein gedrucktes Fotoalbum", why: "Eure Fotos schlummern im Handy. Ausgedruckt und von Hand beschriftet blättert ihr noch in Jahren darin.", photo: "album", partner: "amazon", query: "fotoalbum zum selbstgestalten paar" },
        { name: "Die Sternenkarte eures Kennenlernens", why: "Der Himmel genau an dem Abend, an dem alles anfing. Du brauchst dafür das exakte Datum und den Ort.", photo: "stars", partner: "etsy", query: "sternenkarte personalisiert kennenlernen" },
        { name: "Eine Sofortbildkamera", why: "Klick, das Foto kommt raus und landet am Kühlschrank. Pack am besten gleich einen Ersatzfilm dazu.", photo: "camera", partner: "amazon", query: "sofortbildkamera" },
        { name: "Ein Ausfüllbuch über euch zwei", why: "Der erste Eindruck, die schönste Erinnerung, das nie Gesagte. Jeder füllt seinen Teil aus, in zehn Jahren lest ihr es wieder.", photo: "book", partner: "amazon", query: "ausfüllbuch für paare unsere geschichte" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "Zum Wegfahren",
      items: [
        { name: "Ein Wochenende zu zweit", why: "Zwei Tage nur für euch. Achte auf kostenlose Stornierung, falls die Überraschung nicht in den Kalender passt.", photo: "weekend", partner: "booking", query: "" },
        { name: "Eine besondere Übernachtung", why: "Baumhaus, Tiny House oder Hausboot: Davon erzählt ihr noch Jahre später. Fürs Wochenende früh buchen.", photo: "cabin", partner: "booking", query: "" },
        { name: "Ein Erlebnis zum Buchen", why: "Ein Tasting, ein Kurs, eine Führung in der Stadt eurer nächsten Reise. Passt perfekt in den Umschlag zum Zugticket.", photo: "toast", partner: "getyourguide", query: "Weinprobe" },
        { name: "Eine Weltkarte zum Rubbeln", why: "Land bereist, Land freigerubbelt. An der Wand macht sie vor allem Lust, das nächste zu buchen.", photo: "pinMap", partner: "amazon", query: "weltkarte zum rubbeln" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "Für mehr Nähe",
      items: [
        { name: "Ein Massage-Set", why: "Öl, Kerze, zwanzig Minuten für jeden. Ein Geschenk, das noch am selben Abend zum Einsatz kommt.", photo: "massage", partner: "amazon", query: "massage set für paare öl kerze" },
        { name: "Ein Kochkurs für zwei", why: "Überall Mehl und ein Rezept, das ihr zu Hause nachkochen könnt. Für alle, die lieber etwas machen als etwas bekommen.", photo: "cooking", partner: "getyourguide", query: "Kochkurs" },
        { name: "Zwei Bademäntel im Partnerlook", why: "Hotelgefühl, aber jeden Sonntagmorgen. Nimm dicke Baumwolle, davon habt ihr jahrelang etwas.", photo: "bathrobes", partner: "amazon", query: "bademantel set paar baumwolle" },
        { name: "Schmuck mit Gravur", why: "Ein Datum, Initialen, Koordinaten. Ein Geheimnis zu zweit, das ihr jeden Tag tragt.", photo: "jewellery", partner: "etsy", query: "schmuck mit gravur personalisiert paar" },
      ],
    },
    {
      type: "tips",
      id: "bien-choisir",
      title: "So findest du das Richtige",
      items: [
        { title: "Fang mit einem Satz an, der gefallen ist", text: "„Wir müssten öfter mal wegfahren“ schlägt jede Liste. Lies eure letzten Nachrichten noch einmal durch." },
        { title: "Schenk die Zeit gleich mit", text: "Das Spiel samt Spieleabend, den Ausflug samt Termin. Sonst verschwindet das Geschenk in der Schublade." },
        { title: "Schreib eine Karte", text: "Drei Zeilen darüber, warum es genau das sein sollte. Oft ist sie das, was aufgehoben wird." },
      ],
    },
  ],
  faq: [
    {
      q: "Was schenkt man zum Jahrestag?",
      a: "Etwas, das von euch erzählt: die Sternenkarte vom ersten Abend, ein Album des Jahres oder ein Ausflug an den Ort eures ersten Dates.",
    },
    {
      q: "Welches Geschenk für Paare kostet wenig?",
      a: "Ein Kartenspiel mit Fragen, ein Ausfüllbuch oder ein selbst gemachtes Fotoalbum kosten nicht viel. Ein Abend, den du komplett planst, kostet nur Zeit.",
    },
    {
      q: "Was schenkt man zum Valentinstag, wenn man schon lange zusammen ist?",
      a: "Etwas, das ihr noch nie zusammen gemacht habt. Nach ein paar Jahren berührt Neues mehr als ein Gegenstand: eine Nacht woanders, ein Kurs, ein Spiel, das eure Gespräche verändert.",
    },
  ],
  related: ["idees-de-date", "questions-relation-a-distance", "questions-pour-couple"],
  updated: "2026-12-16",
};
