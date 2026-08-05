const music = document.getElementById('background-music');
const toggleButton = document.getElementById('toggle-music');

if (toggleButton && music) {
    toggleButton.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            toggleButton.textContent = 'Pause Music';
        } else {
            music.pause();
            toggleButton.textContent = 'Play Music';
        }
    });
}
