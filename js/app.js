const player = document.getElementById('player');
const toggle = document.getElementById('toggle');
const icon = document.getElementById('icon');

const playPath = '6,4 20,12 6,20';
const pausePath = ['6,4 10,4 10,20 6,20', '14,4 18,4 18,20 14,20'];

function render(isPlaying) {
  icon.innerHTML = isPlaying
    ? `<polygon points="${pausePath[0]}" fill="currentColor"></polygon><polygon points="${pausePath[1]}" fill="currentColor"></polygon>`
    : `<polygon points="${playPath}" fill="currentColor"></polygon>`;
  toggle.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
}

toggle.addEventListener('click', () => {
  if (player.paused) {
    player.play();
  } else {
    player.pause();
  }
});

player.addEventListener('play', () => render(true));
player.addEventListener('pause', () => render(false));
