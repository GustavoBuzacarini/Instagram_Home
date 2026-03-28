const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const htmlElement = document.documentElement;

function applyTheme(tema) {
  htmlElement.setAttribute('data-theme', tema);
  if (tema === 'dark') {
    themeIcon.textContent = '☀️'; 
  } else {
    themeIcon.textContent = '🌙'; 
  }
  localStorage.setItem('tema', tema);
}

const temaSalvo = localStorage.getItem('tema');

if (temaSalvo) {
  applyTheme(temaSalvo);
} else {
  applyTheme('light');
}

themeToggleBtn.addEventListener('click', function() {
  const temaAtual = htmlElement.getAttribute('data-theme');

  if (temaAtual === 'light') {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
});


const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');


loginForm.addEventListener('submit', function(evento) {


  evento.preventDefault();


  const usuario = usernameInput.value.trim();
  const senha = passwordInput.value.trim();


  if (usuario === '' || senha === '') {

    errorMessage.classList.add('visible');

    return;
  }

  errorMessage.classList.remove('visible');

  alert('Login realizado! (simulação) \nUsuário: ' + usuario);
});

usernameInput.addEventListener('input', function() {
  errorMessage.classList.remove('visible');
});

passwordInput.addEventListener('input', function() {
  errorMessage.classList.remove('visible');
});