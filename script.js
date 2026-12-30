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

// Great Meadow: swap the silent preview loop for the full video on Vimeo.
const playFull = document.getElementById('play-full');
const loopVideo = document.querySelector('video.loop');
if (playFull && loopVideo) {
  playFull.addEventListener('click', () => {
    const media = loopVideo.closest('.feature-media');
    media.innerHTML = '<div style="padding:56.26% 0 0 0;position:relative;">' +
      '<iframe src="https://player.vimeo.com/video/1258660113?autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1&amp;loop=1" ' +
      'frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" ' +
      'referrerpolicy="strict-origin-when-cross-origin" ' +
      'style="position:absolute;top:0;left:0;width:100%;height:100%;" ' +
      'title="The Great Meadow: water across time"></iframe></div>';
    playFull.remove();
    media.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
