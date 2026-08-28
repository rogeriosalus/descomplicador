export interface TaskExample {
  title: string;
  category: string;
  steps: [string, string, string];
}

export const TASK_EXAMPLES: TaskExample[] = [
  {
    title: 'Fazer trabalho de História',
    category: 'História / Geo',
    steps: [
      'Ler a página indicada e grifar 3 fatos importantes',
      'Escrever os pontos principais no rascunho',
      'Passar a limpo a resposta final com capricho',
    ],
  },
  {
    title: 'Lição de Matemática',
    category: 'Exatas',
    steps: [
      'Separar folha de rascunho, lápis e borracha',
      'Resolver os primeiros exercícios (1 ao 4)',
      'Conferir as contas e fazer os últimos exercícios',
    ],
  },
  {
    title: 'Redação de Português',
    category: 'Língua Portuguesa',
    steps: [
      'Anotar 3 ideias criativas no rascunho',
      'Escrever o parágrafo de começo e do meio',
      'Escrever o final da história e corrigir a pontuação',
    ],
  },
  {
    title: 'Estudo para Prova de Ciências',
    category: 'Ciências',
    steps: [
      'Revisar os desenhos e resumos do caderno',
      'Fazer 3 cartões de perguntas e respostas (Flashcards)',
      'Explicar o assunto em voz alta como se fosse o professor',
    ],
  },
];
