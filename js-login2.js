//LOGIN
// número máximo de tentativas até bloquear o utilizador
const tentativas = 3;

// Função para criar perfil de utilizador
function createUser(userID, userPass, userAvatar, userTentativas){
  if (!(userID in localStorage)) {
    // lê os dados preenchidos no formulário
    const user = {
      user: userID,
      pass: userPass,
      avatar: userAvatar,
      tentativas: userTentativas
    };
    //guarda os dados na locaçStorage usando como chave o nome do utilizador
    localStorage.setItem(userID, JSON.stringify(user));
  }
}
// Se ainda não existirem criar 2 perfis de utilizador e inicializa o número de tentativas
// se esgotar o número de tentativas o utilizador ficará bloqueado
createUser('Tomás', '1234', 'img/agua_viva_cabeluda2.jpg', tentativas);
createUser('bernardo', '0123', 'img/caravela_port1.jpg', tentativas);

// valida a existência de avatares, caso não existam inicializa o vector de avatares com a imgem inicial
if (!('avatarUser' in localStorage)) {
  // grava a JSON string com os avatares na sessionStorage
  var avatarUser = ["img/user3.png", "img/user3.png", "img/user3.png"]
  localStorage.setItem('avatarUser', JSON.stringify(avatarUser));
}

// valida login
function checkPassword() {
  const nomeUser = document.getElementById('nome').value;
  const passUser = document.getElementById('password').value;
  
  // se não tiver sido colocado nenhum nome de utilizador: erro insira nome de utilizador
  if(nomeUser == ""){
   document.getElementById('login-message').textContent = 'Tem de colocar o nome do utilizador.';
  }
  else{
    // se utilizador não existir: erro utilizador inexistente
    if (!(nomeUser in localStorage)){
      document.getElementById('login-message').textContent = 'Utilizador inexistente. Crie uma nova conta.';

    }
    else if (passUser == ""){
      document.getElementById('login-message').textContent = 'Tem de colocar a palavra-passe.';
    }
    else {
      // lê a informação guardada na sessionStorage
      const personData = JSON.parse(localStorage.getItem(nomeUser));
      // palavra-passe errada
      if (!(passUser == personData.pass)) {
        // reduz número de tentativas e grava a informação na sessionStorage
        personData.tentativas -= 1;
        localStorage.setItem(nomeUser, JSON.stringify(personData));
        if (personData.tentativas > 1) {
          document.getElementById('login-message').textContent = 'Palavra passe incorreta! Dispõe de mais '+personData.tentativas+' tentativas.';
        }
        else if (personData.tentativas > 0) {
          document.getElementById('login-message').textContent = 'Palavra passe incorreta! Dispõe de mais '+personData.tentativas+' tentativa.';
        }
        // Utilizador esgotou o número de tentativas. Conta bloqueada.
        else {
          document.getElementById('login-message').textContent = 'Utilizador Bloqueado. Fale com o Administrador.';
          window.location.replace("Site.html");
        }
      }
      // Utilizador e palavra-passe corretos.
      else {
        // se utilizador estiver bloqueado volta à pagina inicial
        if (personData.tentativas <= 0) {
          document.getElementById('login-message').textContent = 'Utilizador Bloqueado. Fale com o Administrador.';
          window.location.replace("Site.html");
        }
        else {
          // guarda o nome do utilizador ativo na sessionStorage
          localStorage.setItem('nome', nomeUser);
          // guarda o avatar do utilizador ativo na sessionStorage
          localStorage.setItem("avatarSrc", personData.avatar);
          // passa para a página do perfil do utilizador
          window.location.href = "login.html";
        }
      }
    }
  }
}

//ler informação do formulário e a sua validação
function newUserInfo() {
  const newUserInfoP = {
    user: document.getElementById('newUser').value,
    pass1: document.getElementById('newUserPass1').value,
    pass2: document.getElementById('newUserPass2').value
  };
  //valida o campo user está preenchido
  if (newUserInfoP.user=="") {
    document.getElementById('create-message').textContent = 'Preencha o nome de utilizador.';
  }
  //valida se já existe o nome do utilizador
  else if (newUserInfoP.user in localStorage){
   document.getElementById('create-message').textContent = 'Utilizador já existente. Escolha outro nome de utilizador.';
  }
  //valida se foi escolhida alguma palavra-passe
  else if (newUserInfoP.pass1 == "" && newUserInfoP.pass2 == ""  ){
    document.getElementById('create-message').textContent = 'Escolha uma palavra-passe.';
  }
  //valida as palavras-passe são iguais
  else if (!(newUserInfoP.pass1 == newUserInfoP.pass2)){
    document.getElementById('create-message').textContent = 'As palavras-passe não correspondem.';
  }
  //cria o novo utilizador;
  else {
    createUser(newUserInfoP.user, newUserInfoP.pass1, 'img/user3.png', tentativas);
    document.getElementById('create-message2').textContent = 'Utilizador criado. Faça login.';
    window.location.href = "login2.html";
  }
}
 

function process(e) {
    var code = (e.keyCode ? e.keyCode : e.which);
    if (code == 13) { //Código de Enter
       nome= checkPassword();
    }
}

//Alternar entre o fomrulário Login e Criar utilizador
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("#login");
    const createAccountForm = document.querySelector("#createAccount");

    //esconder o formulário de login e mostrar o de criar nova
    document.querySelector("#linkCreateAccount").addEventListener("click", e => {
        e.preventDefault();
        loginForm.classList.add("form--hidden");
        createAccountForm.classList.remove("form--hidden");
    });
    //mostrar o formulário de login esconder 
    document.querySelector("#linkLogin").addEventListener("click", e => {
        e.preventDefault();
        loginForm.classList.remove("form--hidden");
        createAccountForm.classList.add("form--hidden");
    });
});