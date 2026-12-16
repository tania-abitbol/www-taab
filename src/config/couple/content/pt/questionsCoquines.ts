import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "perguntas-picantes-para-casal",
  label: "Perguntas picantes para casal",
  h1: "30 perguntas picantes para casal esquentar o clima",
  metaTitle: "30 perguntas picantes para casal esquentar o clima | Bae",
  description:
    "30 perguntas picantes para casal em três níveis: paquera, desejo e confidências. Com regras simples para ninguém ficar sem graça.",
  cover: "coverSpicy",
  intro: [
    "Falar de desejo é mais fácil quando a pergunta vem de fora. Uma lista, um jogo: vocês respondem, dão risada e descobrem coisas que não teriam coragem de perguntar.",
    "As 30 perguntas estão divididas em três níveis. Subam de nível quando os dois tiverem vontade, não antes.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Nível 1: a paquera",
      items: [
        "Qual foi a primeira coisa que você reparou em mim?",
        "Que roupa fica melhor em mim, na sua opinião?",
        "Qual beijo nosso você lembra até hoje?",
        "Que gesto meu, sem querer, te dá vontade de me beijar?",
        "Em que lugar foi mais difícil se comportar perto de mim?",
        "Que mensagem minha faria você corar no meio de uma reunião?",
        "O que eu costumo usar que você prefere tirar?",
        "Que perfume ou cheiro te faz pensar em mim?",
        "Quem de nós tem as piores cantadas?",
        "Que elogio você nunca teve coragem de me fazer?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Nível 2: o desejo",
      items: [
        "Em que hora do dia você tem mais vontade de mim?",
        "O que sempre coloca você no clima?",
        "Qual é a nossa melhor lembrança, daquelas que a gente não conta para ninguém?",
        "De que parte do meu corpo você mais gosta?",
        "Onde você queria me beijar e a gente nunca se beijou?",
        "Você prefere sem pressa nenhuma ou sem conseguir esperar?",
        "O que eu faço e deveria fazer mais vezes?",
        "Que música você colocaria para uma noite só nossa?",
        "Quem de nós costuma tomar a iniciativa?",
        "Em que momento você sente que eu mais te desejo?",
      ],
    },
    {
      type: "bae",
      title: "Os temas ousados do Bae continuam daqui",
      text: "Perguntas e desafios que vão esquentando ao longo da partida, com a opção de tirar os assuntos que vocês não querem.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Nível 3: as confidências",
      intro: "Só para lembrar: contar uma vontade não obriga ninguém a realizar.",
      items: [
        "Tem alguma vontade que você nunca me contou?",
        "O que você queria que a gente experimentasse?",
        "Que cena não sai da sua cabeça?",
        "O que você não tem coragem de me pedir?",
        "Qual é o lugar mais improvável onde você queria ficar a sós comigo?",
        "O que mudou no seu desejo desde o nosso começo?",
        "Que limite seu você quer que eu conheça?",
        "O que você gosta que eu diga nessas horas?",
        "Como seria a nossa noite perfeita, do começo ao fim?",
        "Por onde a gente começa hoje?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Três regras para continuar gostoso",
      items: [
        { title: "“Passo”, sem explicação", text: "Qualquer pergunta pode ser recusada. Quem passa não precisa se justificar, e o outro não insiste." },
        { title: "Nada de julgar as respostas", text: "Uma vontade confessada não é cobrança nem crítica. Acolha primeiro, dê a sua opinião depois." },
        { title: "O que se diz aqui fica aqui", text: "Nada de print, nada de contar para os amigos. Só assim as respostas são sinceras." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Para criar o clima",
      intro: "Para preparar antes da primeira pergunta.",
      items: [
        { name: "Um kit de massagem", why: "Óleo, vela, vinte minutos para cada um. O presente que se abre e se usa na mesma noite.", photo: "massage", partner: "amazon", query: "kit massagem casal óleo vela" },
        { name: "Um jogo de cartas picante", why: "As perguntas e os desafios já vêm prontos, é só tirar uma carta. Escolha um jogo em que dê para separar as cartas que não combinam com vocês.", photo: "toast", partner: "amazon", query: "jogo de cartas picante casal" },
      ],
    },
  ],
  faq: [
    {
      q: "Como fazer perguntas picantes sem passar vergonha?",
      a: "Comece pelo primeiro nível, que é só paquera, e responda você também a cada pergunta. A vergonha passa quando os dois se abrem no mesmo ritmo.",
    },
    {
      q: "Dá para mandar essas perguntas por mensagem?",
      a: "Dá. As do primeiro nível funcionam bem e deixam um gostinho de expectativa durante o dia. Para as confidências, é melhor estar juntos.",
    },
    {
      q: "E se uma resposta me incomodar?",
      a: "Diga isso com calma, sem culpar a outra pessoa por ter respondido. Vocês podem mudar de nível ou parar: o jogo só tem graça se for bom para os dois.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
