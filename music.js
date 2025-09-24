const backgroundMusic = new Audio('Adventures in Adventureland.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.1; // Juster volum hvis du vil
backgroundMusic.play();
document.getElementById('startButton').addEventListener('click', () => {
  backgroundMusic.play();
});