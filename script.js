/* =========================================================
   NEUROMETRIC — script.js
   Todo o funcionamento do site está neste arquivo:
   banco de questões, navegação, cronômetros, respostas,
   resultados, gráficos e botões.
   ========================================================= */


/* ---------------------------------------------------------
   1. CONFIGURAÇÕES (altere aqui os contatos verdadeiros)
   --------------------------------------------------------- */
const CONFIG = {
  // Endereço completo do perfil no Instagram.
  instagramUrl: "https://www.instagram.com/",

  // Número do WhatsApp: 55 + DDD + número, só dígitos. Ex.: "5515999998888"
  whatsappNumero: "5500000000000",

  // Mensagem que aparece preenchida ao abrir o WhatsApp.
  whatsappMensagem: "Olá! Gostaria de saber mais sobre o NeuroMetric."
};



/* ---------------------------------------------------------
   2. BANCO COM AS 34 QUESTÕES
   - "correta" é o ÍNDICE da alternativa certa:
     0 = A, 1 = B, 2 = C, 3 = D, 4 = E
   - "imagem" é a figura principal (ou null quando não existe)
   - "imagensAlternativas" são as figuras das alternativas
   - "sequencia", "grade" e "cartoes" são elementos visuais
     extras que existiam no design original
   --------------------------------------------------------- */

// Pequena função que monta os 5 caminhos das imagens das alternativas.
// Exemplo: imagensDaQuestao(7) -> ["imagens/imagens_das_alternativas/Q7_A.png", ... "Q7_E.png"]
function imagensDaQuestao(numero) {
  return ["A", "B", "C", "D", "E"].map(function (letra) {
    return "imagens/imagens_das_alternativas/Q" + numero + "_" + letra + ".png";
  });
}

// Texto das alternativas das questões visuais
const FIGURAS = ["Figura A", "Figura B", "Figura C", "Figura D", "Figura E"];

const questoes = [
  {
    numero: 1, categoria: "Raciocínio Dedutivo",
    enunciado: "Um fazendeiro tem 50 galinhas. Todas morrem, menos 37. Quantas sobram?",
    alternativas: ["23", "20", "30", "13", "37"],
    correta: 4,
    explicacao: "\"Todas morrem, menos 37\" significa que 37 galinhas continuam vivas.",
    imagem: "imagens/Q1.png"
  },
  {
    numero: 2, categoria: "Raciocínio Dedutivo",
    enunciado: "Joana está em uma competição de natação e ultrapassa a pessoa em 2º lugar. Em que lugar Joana está?",
    alternativas: ["1º lugar", "2º lugar", "3º lugar", "4º lugar", "5º lugar"],
    correta: 1,
    explicacao: "Quem ultrapassa o 2º colocado ocupa a posição dele: Joana passa a estar em 2º lugar.",
    imagem: "imagens/Q2.png"
  },
  {
    numero: 3, categoria: "Raciocínio Espacial",
    enunciado: "Quantos vértices tem uma pirâmide quadrangular equilátera?",
    alternativas: ["3", "4", "5", "6", "8"],
    correta: 2,
    explicacao: "A base quadrada tem 4 vértices e o topo (ápice) é mais 1: total de 5 vértices.",
    imagem: "imagens/Q3.png"
  },
  {
    numero: 4, categoria: "Sequências Numéricas",
    enunciado: "Qual é o próximo número desta sequência?",
    sequencia: ["3", "6", "12", "24", "?"],
    alternativas: ["48", "36", "16", "64", "92"],
    correta: 0,
    explicacao: "Cada número é o dobro do anterior: 24 × 2 = 48.",
    imagem: null
  },
  {
    numero: 5, categoria: "Sequências Numéricas",
    enunciado: "Qual número está faltando?",
    sequencia: ["6", "12", "18", "24", "?", "36"],
    alternativas: ["28", "32", "34", "30", "36"],
    correta: 3,
    explicacao: "A sequência aumenta de 6 em 6: 24 + 6 = 30 (e 30 + 6 = 36).",
    imagem: null
  },
  {
    numero: 6, categoria: "Memória de Trabalho",
    enunciado: "Qual era o 4º dígito da sequência mostrada anteriormente?",
    descricao: "Selecione a única alternativa correta com base na sua recordação imediata.",
    alternativas: ["9", "3", "7", "2", "1"],
    correta: 0,
    explicacao: "A sequência memorizada após a Questão 3 foi 2 3 1 9 7. O 4º dígito é 9.",
    imagem: null
  },
  {
    numero: 7, categoria: "Raciocínio Visual / Padrões e Matrizes",
    enunciado: "Qual célula completa a grade?",
    alternativas: FIGURAS,
    correta: 1,
    explicacao: "A figura B mantém o mesmo tamanho de célula e a mesma espessura de linha da grade (cerca de 7 colunas por 6 linhas no espaço azul).",
    imagem: "imagens/Q7.png",
    imagensAlternativas: imagensDaQuestao(7)
  },
  {
    numero: 8, categoria: "Raciocínio Visual / Padrões e Matrizes",
    enunciado: "Qual figura completa a imagem?",
    alternativas: FIGURAS,
    correta: 2,
    explicacao: "A figura C mantém a inclinação, o tamanho e o espaçamento diagonal das cruzes, e continua a cruz que aparece cortada no canto superior direito.",
    imagem: "imagens/Q8.png",
    imagensAlternativas: imagensDaQuestao(8)
  },
  {
    numero: 9, categoria: "Raciocínio Lógico / Padrões Numéricos",
    enunciado: "Qual figura continua a rotação?",
    grade: ["2", "4", "6", "4", "6", "8", "6", "8", "?"],
    alternativas: ["4", "6", "8", "10", "12"],
    correta: 3,
    explicacao: "Em cada linha e em cada coluna os números aumentam de 2 em 2: 6, 8, 10.",
    imagem: null
  },
  {
    numero: 10, categoria: "Memória de Trabalho",
    enunciado: "Qual era o 5º dígito?",
    alternativas: ["4", "9", "3", "6", "8"],
    correta: 4,
    explicacao: "A sequência memorizada após a Questão 6 foi 9 6 2 0 8 4. O 5º dígito é 8.",
    imagem: null
  },
  {
    numero: 11, categoria: "Raciocínio Visual / Padrões e Matrizes",
    enunciado: "Qual figura mantém a alternância?",
    alternativas: FIGURAS,
    correta: 0,
    explicacao: "Todos os losangos têm um ponto no centro. A figura A mostra a metade inferior dos dois losangos cobertos, com o ponto central no lugar certo e as pontas da linha de baixo.",
    imagem: "imagens/Q11.png",
    imagensAlternativas: imagensDaQuestao(11)
  },
  {
    numero: 12, categoria: "Raciocínio Visual / Padrões e Matrizes",
    enunciado: "Qual célula completa a grade?",
    descricao: "Analise a progressão lógica das linhas e colunas para identificar o elemento correspondente ao espaço em azul.",
    alternativas: FIGURAS,
    correta: 2,
    explicacao: "As linhas da grade são acrescentadas ou alteradas de acordo com a progressão estabelecida, correspondendo ao padrão sistemático.",
    imagem: "imagens/Q12.svg",
    imagensAlternativas: imagensDaQuestao(12)
  }
];

const LETRAS = ["A", "B", "C", "D", "E"];
const TOTAL = questoes.length; // 34


/* ---------------------------------------------------------
   4. ATALHOS PARA OS ELEMENTOS DO HTML
   --------------------------------------------------------- */
function el(id) { return document.getElementById(id); }

function mostrar(elemento) { elemento.classList.remove("escondido"); }
function esconder(elemento) { elemento.classList.add("escondido"); }

// Reinicia a animação de "fade" de um elemento
function animar(elemento) {
  elemento.classList.remove("animar");
  void elemento.offsetWidth; // força o navegador a reiniciar a animação
  elemento.classList.add("animar");
}
