// ponytail: vanilla JS, sin librerías. Cuenta atrás + toggle de música.

(function () {
  const cd = document.getElementById('countdown');
  if (cd) {
    const target = new Date(cd.dataset.target).getTime();
    const $d = document.getElementById('cd-days');
    const $h = document.getElementById('cd-hours');
    const $m = document.getElementById('cd-mins');
    const $s = document.getElementById('cd-secs');

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        $d.textContent = $h.textContent = $m.textContent = $s.textContent = '0';
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      $d.textContent = days;
      $h.textContent = String(hours).padStart(2, '0');
      $m.textContent = String(mins).padStart(2, '0');
      $s.textContent = String(secs).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (audio && btn) {
    const setPlaying = (on) => {
      btn.classList.toggle('playing', on);
      btn.setAttribute('aria-label', on ? 'Silenciar música' : 'Reproducir música');
    };
    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch((err) => console.error('audio play failed', err));
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    });
    // ponytail: por si algo externo pausa el audio (fin de pestaña, etc.), resincroniza.
    audio.addEventListener('pause', () => setPlaying(false));

    if (audio.dataset.autoplay === 'true') {
      const tryPlay = () => audio.play().then(() => setPlaying(true));
      tryPlay().catch(() => {
        // ponytail: navegadores bloquean autoplay con sonido; arrancar al primer gesto.
        const onGesture = () => { tryPlay().catch(() => {}); };
        window.addEventListener('pointerdown', onGesture, { once: true });
        window.addEventListener('keydown', onGesture, { once: true });
      });
    }
  }
})();
