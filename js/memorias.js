document.addEventListener('DOMContentLoaded', () => {
    const visualizador = document.querySelector('.visualizador-foto');
    const fotoAmpliada = visualizador.querySelector('.foto-ampliada');
    const legendaAmpliada = visualizador.querySelector('.legenda-ampliada');
    const botaoFechar = visualizador.querySelector('.fechar-visualizador');
    const audio = document.querySelector('#audio-memorias');
    const botaoMusica = document.querySelector('#botao-musica');
    const statusMusica = document.querySelector('#status-musica');

    document.querySelectorAll('.foto-ampliavel').forEach(botao => {
        botao.addEventListener('click', () => {
            const foto = botao.querySelector('img');
            const legenda = botao.closest('.polaroid').querySelector('.legenda');

            fotoAmpliada.src = foto.src;
            fotoAmpliada.alt = foto.alt;
            legendaAmpliada.textContent = legenda.textContent;
            visualizador.showModal();
        });
    });

    botaoFechar.addEventListener('click', () => visualizador.close());
    visualizador.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') {
            visualizador.close();
        }
    });
    visualizador.addEventListener('click', evento => {
        if (evento.target === visualizador) {
            visualizador.close();
        }
    });

    botaoMusica.addEventListener('click', async () => {
        if (audio.paused) {
            statusMusica.textContent = 'Carregando Morena...';

            try {
                await audio.play();
            } catch (erro) {
                statusMusica.textContent = 'Não foi possível reproduzir Morena. Tente novamente.';
                console.error('Falha ao reproduzir Morena:', erro);
            }
        } else {
            audio.pause();
        }
    });

    audio.addEventListener('play', () => {
        botaoMusica.textContent = '❚❚ Pausar Morena';
        botaoMusica.setAttribute('aria-label', 'Pausar Morena');
        statusMusica.textContent = 'Morena está tocando.';
    });

    audio.addEventListener('pause', () => {
        botaoMusica.textContent = '▶ Tocar Morena';
        botaoMusica.setAttribute('aria-label', 'Tocar Morena');
        statusMusica.textContent = 'Música pausada.';
    });

    audio.addEventListener('error', () => {
        statusMusica.textContent = 'Não foi possível carregar Morena. Verifique se o arquivo está disponível.';
        console.error('Não foi possível carregar ../assets/audio/Morena.mp3.');
    });
});
