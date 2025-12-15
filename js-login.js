
//login
//Extrai a referência da página do url
const url = window.location.pathname.split("/").pop(-1);
// lê o nome do utilizador que está gravado na sessionStorage
const userID = localStorage.getItem('nome');

//Valida se o utilizador está com sessão iniciada, se não estiver redirerectiona para a página de login
// se já tiver a sessão iniciada redireciona da página do login para a do perfil/ área restrita
if ('nome' in localStorage && url == 'login2.html'){
  window.location.replace('login.html');
}
else if (!('nome' in localStorage) && (url == 'quiz.html' | url == 'login.html')) {
  window.location.replace('login2.html');
}
//aparecer username na página de dados de utilizador
document.getElementById('coiso').innerHTML = localStorage.getItem('nome');

//butão logout e reencaminhar para página de log in
function handleLogout() {
  // apaga imagens do avatar e coloca o avatar por defeito
  localStorage.removeItem('avatarSrc');
  document.getElementById("avatar").src="img/user3.png";
  document.getElementById("avatarLogin").src="img/user3.png";  
  // apaga o registo de utilizador ativo
  localStorage.removeItem('nome');
  // volta para a página de login
  window.location.replace('login2.html')
};

//grava os dados do perfil do utilizador na sessionStorage
function writeUserData(){
  // lê os dados preenchidos no formulário
  const person = {
    nome: document.getElementById('nome_comp').value,
    email: document.getElementById('email').value,
    datanasc: document.getElementById('data_nasc').value,
    sexo: document.getElementById('sexo').value,
  };
  //guarda os dados na sessionStorage usando como chave o nome do utilizador
  localStorage.setItem(userID+'P', JSON.stringify(person));
}

//lê os dados do perfil do utilizador que estão guardados na sessionStorage
function readUserData(){
  //se existirem dados do perfil do utilizador guardados na sessionStorage apresenta essa informação no formulário
  if (userID+'P' in localStorage){
    // lê a informação guardada na sessionStorage
    const personData = JSON.parse(localStorage.getItem(userID+'P'));
    // apresenta a informação no formulário html
    document.getElementById('nome_comp').value = personData.nome;
    document.getElementById('email').value = personData.email;
    document.getElementById('data_nasc').value = personData.datanasc;
    document.getElementById('sexo').value = personData.sexo;
  }
}
readUserData()