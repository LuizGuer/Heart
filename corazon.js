// Lista de frases para mostrar
const phrases = [
    "Eres mi persona favorita ❤️.",
    "Cada día contigo es maravilloso.",
    "Tu sonrisa ilumina mis días.",
    "Me haces mejor persona.",
    "Siempre eres mi primer pensamiento al despertar ❤️.",
    "Eres el latido de mi corazón ❤️.",
    "A donde sea pero juntos ❤️.",
    "A tu laso soy la persona más feliz ❤️",
    "Me das ánimos para esforzarme cada día",
    "Eres mi lugar seguro",
    "Te amo ❤️",
    "Amo tus besos",
    "Amo tus abrazos",
    "Amo tu personalidad",
    "Adoró las platicas contigo ❤️",
    "Me encantan tus ojos ❤️",
    "No puedo dejar de enamorarme de ti corazón ❤️",

];
    
const heartContainer = document.getElementById('heart-container');
const heart = document.getElementById('heart');
const app = document.getElementById('app');

let lastClickTime = 0;
let firstClick = true;
const clickCooldown = 490; // 500ms de enfriamiento

heartContainer.addEventListener('click', () => {

    const currentTime = Date.now();
    if (currentTime - lastClickTime < clickCooldown) return;
    lastClickTime = currentTime;


    if (firstClick) {
        audioPlayer.play();     // empieza la música
        playIcon.style.display = 'none'; 
        pauseIcon.style.display = 'block';
        isPlaying = true;       // actualiza el estado del reproductor
        firstClick = false;     // ya no volverá a entrar aquí
    }


    
    heart.classList.add('clicked');
    setTimeout(() => heart.classList.remove('clicked'), 500);

    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    const phraseElement = document.createElement('div');
    phraseElement.textContent = phrase;
    phraseElement.classList.add('phrase');

    // Lo añadimos al contenedor principal (posicionado con `relative`)
    app.appendChild(phraseElement);

    // --- CALCULO ROBUSTO DEL CENTRO RELATIVO A #app ---
    const appRect   = app.getBoundingClientRect();
    const heartRect = heart.getBoundingClientRect();

    // centro del corazón en coordenadas de viewport menos coordenadas de #app
    const heartCenterX = heartRect.left + heartRect.width  / 2 - appRect.left;
    const heartCenterY = heartRect.top  + heartRect.height / 2 - appRect.top;

    phraseElement.style.left = `${heartCenterX}px`;
    phraseElement.style.top  = `${heartCenterY}px`;

    // desplazamiento final de la animación (en píxeles)
    const randomX = (Math.random() - 0.5) * window.innerWidth * 0.5;
    const randomY = window.innerHeight * 0.7;

    phraseElement.style.setProperty('--x', `${randomX}px`);
    phraseElement.style.setProperty('--y', `${randomY}px`);

    // Iniciar animación (usa la @keyframes corregida abajo)
    phraseElement.style.animationName = 'fallAndFade';

    // Debug (borra o comenta si no quieres ver logs)
    // console.log({ heartRect, appRect, heartCenterX, heartCenterY });

    phraseElement.addEventListener('animationend', () => phraseElement.remove());
});


// Lógica del reproductor de música
        const audioPlayer = document.getElementById('audio-player');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const playIcon = document.getElementById('play-icon');
        const pauseIcon = document.getElementById('pause-icon');
        const progressBar = document.getElementById('progress-bar');

        let isPlaying = false;

        function togglePlayPause() {
            if (isPlaying) {
                audioPlayer.pause();
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
            } else {
                audioPlayer.play();
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            }
            isPlaying = !isPlaying;
        }

        playPauseBtn.addEventListener('click', togglePlayPause);

        audioPlayer.addEventListener('timeupdate', () => {
            progressBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        });

        progressBar.addEventListener('input', () => {
            const newTime = (progressBar.value / 100) * audioPlayer.duration;
            audioPlayer.currentTime = newTime;
        });

        // Actualizar la barra de progreso cuando la canción se carga por primera vez
        audioPlayer.addEventListener('loadedmetadata', () => {
            progressBar.max = 100;
        });