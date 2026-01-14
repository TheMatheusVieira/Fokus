const html = document.querySelector('html')

// Captura dos botões de contexto
const focoBt = document.querySelector('.app__card-button--foco')
const duracaoFoco = 1500;

const curtoBt = document.querySelector('.app__card-button--curto')
const duracaoCurto = 300;

const longoBt = document.querySelector('.app__card-button--longo')
const duracaoLongo = 900;

const botoes = document.querySelectorAll('.app__card-button')

// Alterar elementos da tela
const banner = document.querySelector('.app__image')
const titulo = document.querySelector('.app__title')

//Temporizador
const startTemp = document.getElementById('start-pause')
let tempoDecorridoSegundos = 5;

// Eventos de clique nos botões de contexto
focoBt.addEventListener('click', () => {
    alterarContexto('foco')

    focoBt.classList.add('active')
})

curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-curto')

    curtoBt.classList.add('active')
})

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo')

    longoBt.classList.add('active')
})

function alterarContexto(contexto) {
    botoes.forEach(function (contexto) {
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `./imagens/${contexto}.png`)
    switch (contexto) {
        case 'foco':
            titulo.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case 'descanso-curto':
            titulo.innerHTML = `Que tal dar uma respirada?<br>
            <strong class="app__title-strong">Faça uma pausa curta!</strong>`
            break;
        case 'descanso-longo':
            titulo.innerHTML = `Hora de voltar à superfície.<br>
            <strong class="app__title-strong">Faça uma pausa longa.</strong>`
            break;
        default:
            break;
    }
}

// Evento de música de fundo
const musicaFundo = document.querySelector('#alternar-musica')
const musica = new Audio('./sons/luna-rise-part-one.mp3')
musica.loop = true;

musicaFundo.addEventListener('change', () => {
 if(musicaFundo.checked) {
    musica.play();
 } else {
    musica.pause();
 }
})

console.log(musica)

// Evento de clique no botão iniciar
startTemp.addEventListener('click', () => {
    console.log('Iniciar temporizador')
    contagemRegressiva();
})

// Temporizador
const contagemRegressiva = () => {
    // iniciarTemporizador();
    tempoDecorridoSegundos -= 1;
    console.log('Temporizador:' + tempoDecorridoSegundos)
}

function iniciarTemporizador() {
    let timer = null;
    timer = setInterval(contagemRegressiva, 1000);
}



