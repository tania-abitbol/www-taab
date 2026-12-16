import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "ideias-de-date",
  label: "Ideias de date para casal",
  h1: "24 ideias de date para casal, em casa ou fora",
  metaTitle: "24 ideias de date para casal, em casa ou fora | Bae",
  description:
    "24 ideias de date para casal separadas por orçamento e lugar, com um gerador que escolhe por vocês. Do date de graça à noite especial.",
  cover: "coverDates",
  intro: [
    "“O que a gente faz hoje?” “Sei lá, e você?” A parte mais difícil de um date é escolher o date.",
    "Digam quanto querem gastar e se querem sair de casa. O gerador sugere uma ideia, e a lista completa vem logo abaixo.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "Gerador de ideias de date",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "A ideia mais simples cabe no bolso",
      text: "Uma partida de Bae dura o tempo de um drink. Escolham um tema, deixem o celular entre vocês e pronto, a noite começou.",
    },
    {
      type: "products",
      id: "reserver",
      title: "Quando vocês preferem reservar",
      intro: "Para as noites em que ninguém quer organizar nada, ou para dar o date de presente.",
      items: [
        { name: "Um jantar especial", why: "Um jantar com vista, um passeio de barco, uma mesa diferente da de sempre. Data marcada, e a agenda não tem mais desculpa.", photo: "dinner", partner: "getyourguide", query: "jantar romântico" },
        { name: "Um fim de semana a dois", why: "Uma noite longe de casa muda mais a conversa do que dez jantares. Procurem um quarto com café da manhã incluso e acordem sem pressa.", photo: "lake", partner: "booking", query: "" },
        { name: "Uma oficina ou um tour", why: "Culinária, degustação, um tour pela própria cidade: uma data, uma atividade e mais nada para organizar.", photo: "workshop", partner: "getyourguide", query: "oficina para casal" },
        { name: "Um pôster de 100 dates para raspar", why: "Cem ideias escondidas, como numa raspadinha. Vocês raspam uma por semana, sem espiar as outras.", photo: "cheers", partner: "amazon", query: "pôster raspadinha 100 dates casal" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "O que faz um date dar certo",
      items: [
        { title: "Data na agenda", text: "“Vamos marcar” nunca chega. Escolham o dia, como fariam para um jantar com amigos." },
        { title: "Um de cada vez", text: "Um organiza este mês, o outro organiza o próximo. Quem não organiza não tem direito de reclamar." },
        { title: "Uma coisa nova", text: "Um lugar, um prato, uma atividade: basta uma novidade para a noite não ser igual às outras." },
        { title: "Celulares longe", text: "Não precisa desligar. Fora da mesa e fora da mão, a noite já é outra." },
      ],
    },
  ],
  faq: [
    {
      q: "Qual date fazer sem gastar nada?",
      a: "O passeio sem destino, a noite de perguntas, a playlist da história de vocês e o nascer do sol não custam nada. Escolham “De graça” no gerador para ver todas as opções.",
    },
    {
      q: "O que fazer a dois em casa em dia de semana?",
      a: "Algo curto, com começo e fim: uma degustação às cegas, um campeonato de três jogos, uma noite sem tela. O formato importa mais que a duração.",
    },
    {
      q: "De quanto em quanto tempo o casal deve ter um date?",
      a: "O ritmo certo é aquele que vocês conseguem manter. Uma noite fixa a cada duas semanas vale mais que uma promessa semanal abandonada em um mês.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
