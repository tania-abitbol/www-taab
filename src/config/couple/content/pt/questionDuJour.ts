import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "pergunta-do-dia-para-casal",
  label: "Pergunta do dia para casal",
  h1: "Pergunta do dia para casal",
  metaTitle: "Pergunta do dia para casal: uma nova todo dia | Bae",
  description:
    "Uma nova pergunta para casal todo dia, a mesma para vocês dois. Para o jantar ou para mandar por mensagem, de graça e sem cadastro.",
  cover: "coverDaily",
  intro: [
    "Uma pergunta por dia, a mesma para todo mundo. Abram a página cada um no seu canto: a pergunta vai ser igual, e à noite vocês comparam as respostas.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "A pergunta de hoje",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "Como virar um ritual",
      intro: "Uma pergunta por dia parece pouco. Em um ano, são 365 conversas que vocês não teriam tido.",
      items: [
        { title: "Sempre no mesmo horário", text: "No café da manhã, no jantar, antes de dormir: ritual que dura tem hora marcada." },
        { title: "Todo mundo responde", text: "Quem lê a pergunta também responde. Comecem por quem teve o dia mais tranquilo." },
        { title: "À distância, por mensagem", text: "Copiem a pergunta e mandem de manhã. A resposta vem quando der, e à noite vocês conversam sobre ela." },
        { title: "Guardem as melhores", text: "Anotem a resposta que surpreendeu. Daqui a um ano, ela vai valer tanto quanto uma foto." },
      ],
    },
    {
      type: "bae",
      title: "Receba a pergunta do dia no Bae",
      text: "O aplicativo tem a sua própria pergunta do dia, com um lembrete para não passar batido, e mais de 500 outras perguntas para jogar.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Para guardar as respostas",
      intro: "As respostas de vocês merecem mais que um histórico de WhatsApp.",
      items: [
        { name: "Um livro “Nós dois” para preencher", why: "A primeira impressão, a melhor lembrança, o que nunca foi dito. Cada um preenche a sua parte, e vocês releem daqui a dez anos.", photo: "book", partner: "amazon", query: "livro para preencher casal nossa história" },
        { name: "Um caderno de desafios a dois", why: "Um desafio por página, para riscar juntos o ano inteiro. É o fim do “a gente precisa fazer isso um dia”.", photo: "notebook", partner: "amazon", query: "livro de desafios para casal" },
      ],
    },
  ],
  faq: [
    {
      q: "A pergunta muda mesmo todo dia?",
      a: "Muda. A troca acontece à meia-noite, e todo mundo vê a mesma pergunta no mesmo dia. Se a de hoje não inspirar, o botão “Outra pergunta” mostra uma diferente.",
    },
    {
      q: "Precisa fazer cadastro?",
      a: "Não. A página funciona sem conta e não pede nome nem e-mail.",
    },
    {
      q: "De onde vêm as perguntas?",
      a: "Elas são escritas pela equipe do Bae, o jogo para casal, e saem das listas publicadas neste site. As perguntas picantes ficam de fora: dá para abrir a página em qualquer lugar.",
    },
  ],
  related: ["questions-pour-couple", "questions-relation-a-distance", "tu-preferes-couple"],
  updated: "2026-12-16",
};
