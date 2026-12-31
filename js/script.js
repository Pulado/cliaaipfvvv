
function proximaPagina() {
    document.getElementById('pagina1').classList.remove('ativa');
    document.getElementById('pagina2').classList.add('ativa');
}

function aceitou() {
    document.getElementById('pagina2').classList.remove('ativa');
    document.getElementById('pagina3').classList.add('ativa');

    iniciarCoracoes();
}

function fugir() {
    const botao = document.getElementById('botaoNao');

    // Coloca o botão em posição aleatória na tela
    botao.style.position = 'fixed';

    const margem = 15;

    const largura = botao.offsetWidth;
    const altura = botao.offsetHeight;

    const maxX = window.innerWidth - largura - margem;
    const maxY = window.innerHeight - altura - margem;

    const x = margem + Math.random() * Math.max(0, maxX - margem);
    const y = margem + Math.random() * Math.max(0, maxY - margem);

    botao.style.left = x + 'px';
    botao.style.top = y + 'px';
    botao.style.zIndex = '999';
}

function iniciarCoracoes() {
    const container = document.getElementById('coracoes');

    function criarCoracao() {
        const coracao = document.createElement('div');

        coracao.classList.add('coracao');
        coracao.innerHTML = '❤️';

        coracao.style.left = Math.random() * 100 + '%';
        coracao.style.fontSize = (15 + Math.random() * 25) + 'px';
        coracao.style.animationDuration = (3 + Math.random() * 4) + 's';

        container.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 7000);
    }

    // Corações iniciais
    for (let i = 0; i < 25; i++) {
        setTimeout(criarCoracao, i * 100);
    }

    // Continua criando corações
    setInterval(criarCoracao, 250);
}
