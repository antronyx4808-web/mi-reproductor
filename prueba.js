// Referencias a los elementos del DOM
const audio = document.getElementById('audio-element');
const statusText = document.getElementById('status');
const trackName = document.getElementById('track-name');
const upload = document.getElementById('upload');

const btnPlay = document.getElementById('btn-play');
const btnPause = document.getElementById('btn-pause');
const btnStop = document.getElementById('btn-stop');

// Escuchar cuando el usuario sube un archivo
upload.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        audio.src = url;
        trackName.innerText = file.name;
        statusText.innerText = "LISTO PARA SONAR";
    }
});

// Funciones de control
btnPlay.onclick = () => {
    if (audio.src) {
        audio.play();
        statusText.innerText = "REPRODUCIENDO...";
    }
};

btnPause.onclick = () => {
    audio.pause();
    statusText.innerText = "PAUSADO";
};

btnStop.onclick = () => {
    audio.pause();
    audio.currentTime = 0; // Reinicia la canción
    statusText.innerText = "DETENIDO";
};