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
