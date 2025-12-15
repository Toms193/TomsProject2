//menu dropdown
//faz com que a passar por cima do icon o menu desça
function toggleDropdown() {
  document.getElementById("dropdown-menu").style.display =
    document.getElementById("dropdown-menu").style.display === "block"
      ? "none"
      : "block";
}

// Fecha o menu ao passar o cursor para fora do icon
window.onmouseout = function (event) {
  if (!event.target.matches('.dropdown-btn') || !event.target.matches('.dropdown-content')){
    const menu = document.getElementById("dropdown-menu");
    if (menu.style.display === "block") {
      menu.style.display = "none";
    }
  }
}

//data&hora
function atualizarDataHoraPT() {
  const agora = new Date();

  // Formatar com fuso horário de Portugal
  const opcoes = {
    timeZone: "Europe/Lisbon",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };

  const formato = new Intl.DateTimeFormat("pt-PT", opcoes);
  document.getElementById("data-hora").textContent =
    formato.format(agora);
}

// Atualiza imediatamente e depois a cada 1 segundo
let localHora = document.getElementById("data-hora");
if(localHora){
  atualizarDataHoraPT();
  setInterval(atualizarDataHoraPT, 1000);
}


document.addEventListener("DOMContentLoaded", () => {
  if ('nome' in localStorage) {
    document.getElementById('nome_barra').textContent =
      localStorage.getItem('nome');
  }
});

//AVATARES
//função para escolher a imagem do Avatar e para gravar o caminho na zona do lolcalStorage
//para passar a apresentar essa imagem em todas as páginas e sempre que utilizador volta 
//ao site
function changeAvatar(img) {
  // apaga imagens anteriormente gravadas
  if ("avatarSrc" in localStorage) {
    localStorage.removeItem('avatarSrc');
  }
  const avatarSel=img.src
  // guarda o avatar do utilizador ativo na sessionStorage
  localStorage.setItem("avatarSrc", avatarSel);
  // altera a source das imagens com o avatar
  document.getElementById("avatar").src=avatarSel; 
  document.getElementById("avatarLogin").src=avatarSel; 
  // lê os dados do utilizador ativo guardados na sessionStorage
  const nomeUser = localStorage.getItem('nome');
  const personData = JSON.parse(localStorage.getItem(nomeUser));
  // altera o avatar
  personData.avatar = avatarSel;
  // guarda os dados do utilizador  na sessionStorage
  localStorage.setItem(nomeUser, JSON.stringify(personData));
}

// Valida se há algum utilizador ativo, se houver apresenta a imagem do avatar
function displayAvatar() {
  if ('nome' in localStorage) {
    const nomeUser = sessionStorage.getItem('nome');
    const personData = JSON.parse(sessionStorage.getItem(nomeUser));
    const avatarSel = personData.avatar;
    document.getElementById("avatar").src=avatarSel;
    let avatarLogin = document.getElementById("avatarLogin");
    if(avatarLogin){
      document.getElementById("avatarLogin").src=avatarSel;
    }
  }
}
displayAvatar();

// apaga o avatar e coloca a imagem inicial
function clearAvatar(img) {
  // apaga imagens anteriormente gravadas
  sessionStorage.removeItem('avatarSrc');
  document.getElementById("avatar").src="img/user3.png";
  let avatarLogin = document.getElementById("avatarLogin");
  if(avatarLogin){
    document.getElementById("avatarLogin").src="img/user3.png";
  }
  // lê os dados do utilizador ativo guardados na sessionStorage
  const nomeUser = sessionStorage.getItem('nome');
  const personData = JSON.parse(sessionStorage.getItem(nomeUser));
  // altera o avatar
  personData.avatar = "img/user3.png";
  // guarda os dados do utilizador  na sessionStorage
  sessionStorage.setItem(nomeUser, JSON.stringify(personData));
}




