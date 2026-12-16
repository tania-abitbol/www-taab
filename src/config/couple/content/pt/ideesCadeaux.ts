import type { CouplePage } from "../../types";

export const ideesCadeaux: CouplePage = {
  key: "idees-cadeaux-couple",
  slug: "presentes-para-casal",
  label: "Presentes para casal",
  h1: "Presentes para casal: 16 ideias para aproveitar a dois",
  metaTitle: "Presentes para casal: 16 ideias criativas a dois | Bae",
  description:
    "16 ideias de presente para namorado ou namorada: para jogar, lembrar, viajar e relaxar. Para o Dia dos Namorados, o Natal ou o aniversário de namoro.",
  cover: "coverGifts",
  intro: [
    "O presente que fica na memória raramente é o mais caro. É aquele que diz “quero passar mais tempo com você”.",
    "Aqui vão 16 ideias para aproveitar a dois, no Natal, no Dia dos Namorados ou sem motivo nenhum. Não testamos os produtos: a ideia é nossa, a escolha do modelo é sua.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "Para jogar juntos",
      items: [
        { name: "Um jogo de cartas com perguntas", why: "Uma carta, uma pergunta, e a noite engata sozinha. Para deixar na mesa do jantar, sem nenhuma tela.", photo: "cards", partner: "amazon", query: "jogo de cartas perguntas para casal" },
        { name: "Um jogo de tabuleiro para dois", why: "A revanche da semana passada, com direito a velas. Procure um jogo pensado para duas pessoas, com partidas de menos de meia hora.", photo: "boardGame", partner: "amazon", query: "jogo de tabuleiro 2 jogadores" },
        { name: "Um quebra-cabeça com a foto de vocês", why: "A foto mais bonita de vocês, em mil peças. Rende várias noites a dois e, depois, um quadro na parede.", photo: "puzzle", partner: "etsy", query: "quebra-cabeça personalizado foto casal" },
        { name: "Um caderno de desafios a dois", why: "Um desafio por página, para riscar juntos o ano inteiro. É o fim do “a gente precisa fazer isso um dia”.", photo: "notebook", partner: "amazon", query: "livro de desafios para casal" },
      ],
    },
    {
      type: "bae",
      title: "O presente que custa zero: uma partida de Bae",
      text: "Baixe o Bae antes de entregar o presente e escreva no cartão: “hoje à noite a gente joga”. São mais de 500 perguntas, que combinam com qualquer outro presente.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "Para guardar lembranças",
      items: [
        { name: "Um álbum de fotos impresso", why: "As fotos de vocês estão esquecidas no celular. Impressas e com legendas escritas à mão, dá para folhear por muitos anos.", photo: "album", partner: "amazon", query: "álbum de fotos casal scrapbook" },
        { name: "O mapa do céu do dia em que se conheceram", why: "O céu exatamente como estava na noite em que tudo começou. Você vai precisar da data e do lugar certinhos.", photo: "stars", partner: "etsy", query: "mapa das estrelas personalizado casal" },
        { name: "Uma câmera instantânea", why: "Clicou, a foto sai na hora e vai direto para a geladeira. Lembre de colocar um pacote de filme junto.", photo: "camera", partner: "amazon", query: "câmera instantânea" },
        { name: "Um livro “Nós dois” para preencher", why: "A primeira impressão, a melhor lembrança, o que nunca foi dito. Cada um preenche a sua parte, e vocês releem daqui a dez anos.", photo: "book", partner: "amazon", query: "livro para preencher casal nossa história" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "Para viajar",
      items: [
        { name: "Um fim de semana fora", why: "Dois dias só de vocês, na serra, na praia ou onde der vontade. Confira as regras de cancelamento antes de reservar.", photo: "weekend", partner: "booking", query: "" },
        { name: "Uma noite em um lugar diferente", why: "Um chalé, uma cabana, uma casa na árvore: anos depois, vocês ainda vão falar disso. Para fim de semana, reserve com antecedência.", photo: "cabin", partner: "booking", query: "" },
        { name: "Um passeio já reservado", why: "Uma degustação, uma aula, um tour na cidade da próxima viagem. Para colocar no envelope junto com a passagem.", photo: "toast", partner: "getyourguide", query: "passeio para casal" },
        { name: "Um mapa-múndi de raspar", why: "País visitado, país raspado. Na parede, ele dá mesmo é vontade de marcar a próxima viagem.", photo: "pinMap", partner: "amazon", query: "mapa mundi raspadinha" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "Para ficar juntinho",
      items: [
        { name: "Um kit de massagem", why: "Óleo, vela, vinte minutos para cada um. O presente que se abre e se usa na mesma noite.", photo: "massage", partner: "amazon", query: "kit massagem casal óleo vela" },
        { name: "Uma aula de culinária a dois", why: "Farinha por todo lado e uma receita para repetir em casa. Para quem prefere fazer a ganhar coisas.", photo: "cooking", partner: "getyourguide", query: "aula de culinária" },
        { name: "Dois roupões combinando", why: "Clima de hotel, só que todo domingo de manhã. Escolha um algodão bem encorpado, que dura mais.", photo: "bathrobes", partner: "amazon", query: "roupão casal algodão" },
        { name: "Uma joia gravada", why: "Uma data, as iniciais, as coordenadas de um lugar. Um segredo a dois para usar todo dia.", photo: "jewellery", partner: "etsy", query: "joia personalizada gravada casal" },
      ],
    },
    {
      type: "tips",
      id: "bien-choisir",
      title: "Como acertar na escolha",
      items: [
        { title: "Comece por uma frase que você ouviu", text: "“Queria que a gente viajasse mais” vale mais que qualquer lista. Releia as últimas mensagens de vocês." },
        { title: "Dê o tempo junto com o objeto", text: "Um jogo com a noite já marcada para jogar, uma viagem com a data escolhida. Senão, o presente acaba na gaveta." },
        { title: "Escreva o cartão", text: "Três linhas contando por que você escolheu aquilo. Muitas vezes, é o que fica guardado." },
      ],
    },
  ],
  faq: [
    {
      q: "O que dar de presente no aniversário de namoro?",
      a: "Algo que fale da história de vocês: o mapa do céu da primeira noite, um álbum do ano ou uma volta ao lugar do primeiro encontro.",
    },
    {
      q: "Qual é um bom presente barato para casal?",
      a: "Um jogo de cartas com perguntas, um livro para preencher ou um álbum de fotos feito à mão pesam pouco no bolso. Uma noite toda planejada por você só custa tempo.",
    },
    {
      q: "O que dar no Dia dos Namorados quando o casal está junto há muito tempo?",
      a: "Algo que vocês nunca fizeram juntos. Depois de alguns anos, a novidade costuma emocionar mais que um objeto: uma noite fora, uma aula, um jogo que muda o rumo das conversas.",
    },
  ],
  related: ["idees-de-date", "questions-relation-a-distance", "questions-pour-couple"],
  updated: "2026-12-16",
};
