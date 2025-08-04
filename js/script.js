const texto = "Olá, sou Camila Andrade!";
const elemento = document.getElementById("typewriter");
let i = 0;

function digitar() {
  if (i < texto.length) {
    elemento.innerHTML += texto.charAt(i);
    i++;
    setTimeout(digitar, 100);
  }
}

window.addEventListener("load", digitar);

// Mostrar/esconder botão ao rolar
const topoBtn = document.getElementById("topoBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topoBtn.classList.add("show");
  } else {
    topoBtn.classList.remove("show");
  }
});

// Scroll suave ao topo ao clicar
topoBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//envio formulario
const form = document.getElementById("form-contato");
const botao = form.querySelector("button");
const sucesso = document.getElementById("mensagem-sucesso");
sucesso.style.display = 'none'; 

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Impede o envio padrão

  botao.disabled = true;
  botao.innerText = "Enviando...";

  const formData = new FormData(form);

  fetch(form.action, {
    method: 'POST',
    body: formData,
  })
  .then(response => {
    if (response.ok) {
      form.reset(); // limpa o formulário
      sucesso.style.display = 'block'; // mostra a mensagem de sucesso
      sucesso.style.color = 'green';
      sucesso.innerText = "Mensagem enviada com sucesso! 💌";
    } else {
      sucesso.style.display = 'block';
      sucesso.style.color = 'red';
      sucesso.innerText = "Erro ao enviar. Tente novamente.";
    }
  })
  .catch(error => {
    sucesso.style.display = 'block';
    sucesso.style.color = 'red';
    sucesso.innerText = "Erro ao conectar com o servidor.";
  })
  .finally(() => {
    botao.disabled = false;
    botao.innerText = "Enviar";
  });
});

const checkboxTema = document.getElementById('toggle-tema-checkbox');

// Aplica tema salvo
if (localStorage.getItem('tema') === 'claro') {
  document.body.classList.add('light-theme');
  checkboxTema.checked = true;
}

checkboxTema.addEventListener('change', () => {
  document.body.classList.add('tema-transicao'); // aplica transição suave

  setTimeout(() => {
    document.body.classList.toggle('light-theme'); // troca o tema

    const temaAtual = document.body.classList.contains('light-theme') ? 'claro' : 'escuro';
    localStorage.setItem('tema', temaAtual);

    setTimeout(() => {
      document.body.classList.remove('tema-transicao'); // remove a classe após a transição
    }, 1500); // deve coincidir com o CSS de transition: 1.5s
  }, 10); // leve atraso para permitir aplicar a transição
});



// JS no final do script.js ou dentro de window.onload

window.addEventListener("load", function () {
const imagensCarrossel = [
  'assets/images/fio1.jpg',
  'assets/images/fio2.jpg',
  'assets/images/fio3.jpg',
  'assets/images/fio4.jpg'
];

  let indiceAtual = 0;
  const imagemElemento = document.getElementById('carousel-projeto-1');

  function trocarImagem() {
    indiceAtual = (indiceAtual + 1) % imagensCarrossel.length;
    imagemElemento.src = imagensCarrossel[indiceAtual];
  }

  setInterval(trocarImagem, 3000); // Troca a cada 3 segundos
});

