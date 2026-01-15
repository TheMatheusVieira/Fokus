const html = document.querySelector('html')

// Captura dos botões de contexto
const focoBt = document.querySelector('.app__card-button--foco')
const duracaoFoco = 1500;

const curtoBt = document.querySelector('.app__card-button--curto')
const duracaoCurto = 300;

const longoBt = document.querySelector('.app__card-button--longo')
const duracaoLongo = 900;

const botoes = document.querySelectorAll('.app__card-button')
const playBt = document.querySelector("span")

const iconBt = document.querySelector('.app__card-primary-butto-icon')

const tempoNaTela = document.getElementById('timer')

// Alterar elementos da tela
const banner = document.querySelector('.app__image')
const titulo = document.querySelector('.app__title')

//Temporizador
let timer = null;
const startTemp = document.getElementById('start-pause')
let tempoDecorridoSegundos = 1500;

// Eventos de clique nos botões de contexto
focoBt.addEventListener('click', () => {
    tempoDecorridoSegundos = 1500
    alterarContexto('foco')
    focoBt.classList.add('active')
})

curtoBt.addEventListener('click', () => {
    tempoDecorridoSegundos = 300
    alterarContexto('descanso-curto')
    curtoBt.classList.add('active')
})

longoBt.addEventListener('click', () => {
    tempoDecorridoSegundos = 900
    alterarContexto('descanso-longo')
    longoBt.classList.add('active')
})

function alterarContexto(contexto) {
    mostrarTempoNaTela()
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
const somInicio = new Audio('./sons/play.wav')
const somPause = new Audio('./sons/pause.mp3')
const somFim = new Audio('./sons/beep.mp3')

// Temporizador
const contagemRegressiva = () => {
    if(tempoDecorridoSegundos <= 0) {
        somFim.play();
        // alert('O tempo acabou!')
        pausarTemporizador()
        return;
    }
    tempoDecorridoSegundos -= 1;
    mostrarTempoNaTela()
}

startTemp.addEventListener('click', iniciarOuPausarTemporizador)

function iniciarOuPausarTemporizador() {
    if(timer) {
        pausarTemporizador()
        return;
    }
    somFim.pause();
    somInicio.play();
    playBt.innerHTML = "Pause";
    timer = setInterval(contagemRegressiva, 1000);
    iconBt.setAttribute('src', './imagens/pause.png')
}

function pausarTemporizador() {
    somPause.play();
    playBt.innerHTML = "Começar";
    clearInterval(timer);
    iconBt.setAttribute('src', './imagens/play_arrow.png')
    timer = null;
}

// Evento tempo na tela
function mostrarTempoNaTela() {
    const tempo = new Date(tempoDecorridoSegundos * 1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-BR', {
        minute: '2-digit',
        second: '2-digit',})
    tempoNaTela.innerHTML = `${tempoFormatado}`
}

mostrarTempoNaTela()
