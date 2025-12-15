// Deteta o movimento do rato na página
document.querySelector("body").addEventListener("mouseover", function (event) {
  // Se o rato estiver sobre body
  if (event.target.closest("body")) {
    document.body.style.cursor = "default";
}});

// Array com todas as perguntas do quiz e as possíveis respostas
const questions = [
  {
    question: "Como preferes passar o teu tempo livre?",
    answers: [
      { text: "Calmo e a flutuar sem pressas", type: "medusa_lua" }, // Cada resposta tem um texto e um tipo associado
      { text: "Sempre em movimento", type: "agua_viva_cabeluda" },
      { text: "Gosto de observar tudo à minha volta", type: "ovo_estrelado" },
      { text: "Sou independente e resiliente", type: "caravela" }
    ]
  },
  // As restantes perguntas seguem o mesmo formato
  {
    question: "Qual ambiente combina mais contigo?",
    answers: [
      { text: "Águas tranquilas", type: "medusa_lua" },
      { text: "Oceanos profundos", type: "agua_viva_cabeluda" },
      { text: "Águas costeiras", type: "ovo_estrelado" },
      { text: "Mar aberto", type: "caravela" }
    ]
  },
  {
    question: "Como reages a desafios?",
    answers: [
      { text: "Com calma", type: "medusa_lua" },
      { text: "Com energia", type: "agua_viva_cabeluda" },
      { text: "Com curiosidade", type: "ovo_estrelado" },
      { text: "Com estratégia", type: "caravela" }
    ]
  },
  {
    question: "Qual destas características te define melhor?",
    answers: [
      { text: "Sereno", type: "medusa_lua" },
      { text: "Imponente", type: "agua_viva_cabeluda" },
      { text: "Elegante", type: "ovo_estrelado" },
      { text: "Resistente", type: "caravela" }
    ]
  },
  {
    question: "O que valorizas mais?",
    answers: [
      { text: "Equilíbrio", type: "medusa_lua" },
      { text: "Força", type: "agua_viva_cabeluda" },
      { text: "Beleza", type: "ovo_estrelado" },
      { text: "Sobrevivência", type: "caravela" }
    ]
  },
  {
    question: "Como trabalhas em grupo?",
    answers: [
      { text: "Sigo o fluxo", type: "medusa_lua" },
      { text: "Assumo a liderança", type: "agua_viva_cabeluda" },
      { text: "Observo e ajudo", type: "ovo_estrelado" },
      { text: "Prefiro trabalhar sozinho", type: "caravela" }
    ]
  },
  {
    question: "Qual palavra combina mais contigo?",
    answers: [
      { text: "Paz", type: "medusa_lua" },
      { text: "Energia", type: "agua_viva_cabeluda" },
      { text: "Harmonia", type: "ovo_estrelado" },
      { text: "Resistência", type: "caravela" }
    ]
  },
  {
    question: "O que fazes quando algo não corre bem?",
    answers: [
      { text: "Espero e adapto-me", type: "medusa_lua" },
      { text: "Insisto até conseguir", type: "agua_viva_cabeluda" },
      { text: "Analiso a situação", type: "ovo_estrelado" },
      { text: "Protejo-me e avanço", type: "caravela" }
    ]
  }
];

let currentQuestion = 0; // Guarda o índice da pergunta atual

// Objeto que guarda a pontuação de cada tipo de alforreca
const score = {
  medusa_lua: 0,
  agua_viva_cabeluda: 0,
  ovo_estrelado: 0,
  caravela: 0
};

// Seleciona os elementos HTML onde a pergunta e as respostas vão aparecer
const questionElement = document.getElementById("question");
const questionNumberElement = document.getElementById("question-number");
const answersElement = document.getElementById("answers");

// Função que mostra a pergunta atual e cria os botões de respostas
function showQuestion() {
  const q = questions[currentQuestion]; // Pega a pergunta atual
  questionElement.textContent = q.question; // Mostra o texto da pergunta
  questionNumberElement.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;   // Mostra o contador de perguntas
  answersElement.innerHTML = ""; // Limpa respostas antigas

  // Cria botões para cada resposta
  q.answers.forEach(answer => {
    const button = document.createElement("button"); // Cria botão
    button.textContent = answer.text; // Define o texto do botão
    // Quando o botão é clicado, chama selectAnswer passando o tipo da resposta
    button.addEventListener("click", function () {
      selectAnswer(answer.type);
    });
    answersElement.appendChild(button); // Adiciona botão ao HTML
  });
}
// Função que processa a resposta escolhida
function selectAnswer(type) {
  score[type]++; // Adiciona 1 ponto ao tipo selecionado
  currentQuestion++; // Passa para a próxima pergunta

  if (currentQuestion < questions.length) {
    showQuestion(); // Mostra a próxima pergunta se houver
  } else {
    showResult(); // Mostra resultado final se não houver mais perguntas
  }
}

// Variável de controle
let audiotocado = false; // indica se o áudio já tocou
const audio = new Audio("som.mp3");

function tocaraudio(){
   if (!audiotocado) {
    audio.play(); // toca o áudio
    audiotocado = true; // marca que já tocou
}}

// Função que calcula e mostra o resultado final do quiz
function showResult() {

  questionElement.textContent = "Resultado"; // Altera o título
  questionNumberElement.textContent = ""; // Remove contador
  answersElement.innerHTML = `<img src="img/p_int.png" style="display:block; margin:30px auto; max-width:300px;">`; // Remove respostas e coloca ?

  tocaraudio();

  setTimeout(() => {
  
  let finalType = "medusa_lua"; // Assume medusa_lua como maior pontuação

  // Percorre todos os tipos para descobrir qual tem mais pontos
  for (let type in score) {
    if (score[type] > score[finalType]) {
      finalType = type; // Atualiza finalType se encontrar mais pontos
    }
  }

  // Mensagens finais para cada tipo de alforreca
  const resultsText = {
    medusa_lua: "És uma Medusa-da-lua: calmo, equilibrado e adaptável.",
    agua_viva_cabeluda: "És uma Água-viva Cabeluda: imponente e cheia de energia.",
    ovo_estrelado: "És uma Medusa Ovo Estrelado: elegante e curiosa.",
    caravela: "És uma Caravela Portuguesa: resistente e independente."
  };

  answersElement.innerHTML = `<p>${resultsText[finalType]}</p>`; // Mostra resultado final

  // Mostra a imagem correspondente ao resultado
  const resultImage = document.getElementById("result-image");
  if (finalType == "medusa_lua") {
    resultImage.innerHTML = ` 
    <img src="img/medusa_lua-1.png" 
    style="display:block; margin:30px auto; max-width:300px; padding: 30px 0px;">
  `; // Medusa Lua
  } else if (finalType == "agua_viva_cabeluda") {
    resultImage.innerHTML = `
    <img src="img/agua_viva_cabeluda-1.png" 
    style="display:block; margin:30px auto; max-width:300px; padding: 30px 0px;">
  `; // Agua Viva Cabeluda
  } else if (finalType == "ovo_estrelado") {
    resultImage.innerHTML = `
    <img src="img/ovo_estrelado-1.png" 
    style="display:block; margin:30px auto; max-width:300px; padding: 30px 0px;">
  `; // Ovo Estrelado
  } else {
    resultImage.innerHTML = `
    <img src="img/caravela_port-1.png" 
    style="display:block; margin:30px auto; max-width:300px; padding: 30px 0px;">
  `; // Caravela Portuguesa
  }
  }, 5500);
}


showQuestion(); // Chama a função para mostrar a primeira pergunta quando a página carrega

// Seleciona todos os elementos com a class 'alf_rest'
const restartButtons = document.querySelectorAll(".titleq");

// Adiciona evento de clique no alf_rest
restartButtons.forEach(button => {
  button.addEventListener("click", function() {
    location.reload(); // reinicia a página
  });
});

const elementos = document.querySelectorAll(".alf_rest"); // Seleciona todos os elementos com a classe (Quiz Title)
elementos.forEach(el => {
  // Quando o mouse entra no elemento
  el.addEventListener("mouseenter", () => {
    el.addEventListener("click", () => {
      window.location.href = "Site.html"; // Retorna Site.html
    })
  });
});



