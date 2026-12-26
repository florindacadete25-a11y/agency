const janela = document.getElementById('janela');

janela.addEventListener('show.bs.modal', function (evento) {
  const cartao = evento.relatedTarget;
  document.getElementById('janelaTitulo').textContent = cartao.dataset.titulo;
  document.getElementById('janelaImagem').src = cartao.dataset.imagem;
});

const menu = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  menu.classList.toggle('escura', window.scrollY > 50);
});

const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  document.getElementById('aviso').textContent = 'Formulário preenchido! (demonstração, não envia)';
  formulario.reset();
});