// Click a coordinate to copy it (handy for pasting into Google Earth).
const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.coords').forEach((el) => {
  if (el.closest('a')) return; // inside a link card: let the link work
  const m = el.textContent.match(/([\d.]+)°\s*([NS]),\s*([\d.]+)°\s*([EW])/);
  if (!m) return;
  const value = `${m[2] === 'S' ? '-' : ''}${m[1]}, ${m[4] === 'W' ? '-' : ''}${m[3]}`;
  el.classList.add('copyable');
  el.title = 'Copy coordinates';
  el.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = `Copied ${value}`;
    } catch {
      toast.textContent = value;
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
  });
});

// Respect reduced motion for the autoplay loop.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach((v) => { v.pause(); v.controls = true; });
}

// Great Meadow: swap the silent loop for the 3-minute excerpt (no audio track), with controls.
const playCut = document.getElementById('play-cut');
const loop = document.querySelector('video.loop');
if (playCut && loop) {
  playCut.addEventListener('click', () => {
    if (loop.dataset.mode !== 'cut') {
      loop.dataset.mode = 'cut';
      loop.loop = false;
      loop.muted = true;
      loop.controls = true;
      loop.src = 'assets/great-meadow-cut.mp4';
      loop.setAttribute('aria-label', 'Three-minute excerpt from the Great Meadow video');
      playCut.textContent = '↺ Back to the preview loop';
      loop.play();
      loop.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      loop.dataset.mode = 'loop';
      loop.src = 'assets/great-meadow-loop.mp4';
      loop.loop = true; loop.muted = true; loop.controls = false;
      playCut.textContent = '▶ Watch a 3-minute excerpt';
      loop.play();
    }
  });
}
