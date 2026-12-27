// Vídeo e prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  4: {
    video: {
      arquivo: "media/fusao.mp4",
      capa: "media/fusao.jpg",
      titulo: "A máquina de fusão em ação",
      duracao: "30 segundos",
      observe: "que valor aparece na tela quando a fusão termina?"
    },
    atividades: [
      {
        id: "t568b",
        tipo: "ordenar",
        colunas: true,
        titulo: "Monte o conector no padrão T568B",
        enunciado: "Coloque os oito fios na ordem, do pino 1 ao pino 8.",
        itens: [
          { texto: "Branco-laranja", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#f07f13 6px 10px)" },
          { texto: "Laranja", cor: "#f07f13" },
          { texto: "Branco-verde", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#1f9a4b 6px 10px)" },
          { texto: "Azul", cor: "#2563c9" },
          { texto: "Branco-azul", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#2563c9 6px 10px)" },
          { texto: "Verde", cor: "#1f9a4b" },
          { texto: "Branco-marrom", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#7a4a26 6px 10px)" },
          { texto: "Marrom", cor: "#7a4a26" }
        ],
        explicacao: "No T568A, os pares laranja e verde trocam de lugar. Os pares azul e marrom ficam iguais nos dois padrões."
      },
      {
        id: "fusao",
        tipo: "ordenar",
        titulo: "Prepare a emenda de fibra",
        enunciado: "Coloque as etapas na ordem em que são feitas.",
        itens: ["Decapar a fibra", "Limpar a fibra", "Clivar a ponta", "Fundir as duas pontas", "Proteger a emenda"],
        explicacao: "Pular ou inverter etapas aumenta a perda da emenda. A limpeza vem antes da clivagem, e o corte precisa ficar a 90° do eixo da fibra."
      },
      {
        id: "limites",
        tipo: "completar",
        titulo: "Complete os limites do enlace",
        enunciado: "Sobram duas peças.",
        frases: [
          "Um enlace de cobre em par trançado pode ter até [100 metros].",
          "O PoE 802.3af fornece até [15,4 W] por porta, e o 802.3at, até [30 W].",
          "A fibra [monomodo] tem o núcleo mais fino e serve para longas distâncias. A [multimodo] é usada em distâncias menores."
        ],
        extras: ["300 metros", "90 W"],
        explicacao: "Os 90 W aparecem no padrão mais novo, o 802.3bt. O orçamento de potência do switch é a soma que ele consegue entregar em todas as portas."
      },
      {
        id: "falhas",
        tipo: "escolher",
        titulo: "Descubra o que aconteceu",
        enunciado: "Escolha a melhor explicação para cada caso.",
        perguntas: [
          {
            texto: "No teste de continuidade, todos os pinos acendem, menos o 2. Qual é a causa mais provável?",
            opcoes: ["O fio do pino 2 não fez contato em uma das pontas", "O cabo passou de 100 metros", "As duas pontas usam o mesmo padrão"],
            certa: "O fio do pino 2 não fez contato em uma das pontas",
            porque: "Um único pino apagado indica circuito aberto. Descubra qual ponta falhou antes de refazer."
          },
          {
            texto: "Uma ponta foi feita em T568A e a outra em T568B. O que você montou?",
            opcoes: ["Um cabo direto", "Um cabo cruzado (crossover)", "Um cabo que não funciona em nenhum caso"],
            certa: "Um cabo cruzado (crossover)",
            porque: "Os pares laranja e verde ficam trocados. No cabeamento do laboratório, use o mesmo padrão nas duas pontas."
          },
          {
            texto: "No vídeo, a máquina mostra 0,01 no fim da fusão. O que esse número indica?",
            opcoes: ["O comprimento da fibra, em metros", "A perda estimada da emenda, em dB", "O tempo de fusão, em segundos"],
            certa: "A perda estimada da emenda, em dB",
            porque: "Quanto menor a perda, melhor a emenda. Abaixo de 0,05 dB, ela é considerada ótima no material da disciplina."
          }
        ]
      }
    ]
  }
};
