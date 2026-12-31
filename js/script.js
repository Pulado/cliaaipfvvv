const telas = document.querySelectorAll('.tela');
const botaoProximo = document.getElementById('proximo');
const botaoSim = document.getElementById('sim');
const botaoNao = document.getElementById('nao');
const chuva = document.getElementById('chuva-coracoes');

function mostrarTela(id) {
  telas.forEach(tela => tela.classList.toggle('ativa', tela.id === id));
}

botaoProximo.addEventListener('click', () => mostrarTela('pergunta'));

// O botão "não" muda para uma posição aleatória dentro da janela.
botaoNao.addEventListener('click', fugir);
botaoNao.addEventListener('mouseenter', fugir);
function fugir() {
  const margem = 18;
  const largura = botaoNao.offsetWidth;
  const altura = botaoNao.offsetHeight;
  const x = margem + Math.random() * Math.max(0, window.innerWidth - largura - margem * 2);
  const y = margem + Math.random() * Math.max(0, window.innerHeight - altura - margem * 2);
  botaoNao.style.position = 'fixed';
  botaoNao.style.left = `${x}px`;
  botaoNao.style.top = `${y}px`;
  botaoNao.style.zIndex = '20';
}

botaoSim.addEventListener('click', () => {
  botaoNao.style.position = '';
  botaoNao.style.left = '';
  botaoNao.style.top = '';
  mostrarTela('final');
  criarCoracoes();
});

function criarCoracoes() {
  chuva.innerHTML = '';
  const simbolos = ['💗', '💖', '💕', '💘', '❤️', '💞'];
  for (let i = 0; i < 48; i++) {
    const coracao = document.createElement('span');
    coracao.className = 'coracao';
    coracao.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    coracao.style.left = `${Math.random() * 100}%`;
    coracao.style.fontSize = `${16 + Math.random() * 25}px`;
    coracao.style.animationDuration = `${4 + Math.random() * 6}s`;
    coracao.style.animationDelay = `${Math.random() * 5}s`;
    chuva.appendChild(coracao);
  }
}
