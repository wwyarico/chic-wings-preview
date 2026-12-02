function startSequence(section) {
  const stage = section.querySelector('.sequence-stage');
  const photos = [...stage.querySelectorAll(':scope > img')];
  const controls = section.querySelector('.sequence-controls');
  if (photos.length < 2 || !controls) return;
  const caption = section.querySelector('[data-current-caption]');
  const playback = controls.querySelector('[data-action=playback]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = section.hasAttribute('data-sequence-auto') && !motion.matches;
  let visible = false;
  let active = 0;
  let requested = 0;
  let revision = 0;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (playing && visible && !document.hidden) {
      timer = setTimeout(() => advance(1), 2000);
    }
  }
  function labelPlayback() {
    if (!playback) return;
    const zh = document.documentElement.lang.startsWith('zh');
    playback.textContent = playing ? (zh ? '暂停' : 'Pause') : (zh ? '播放' : 'Play');
  }
  async function advance(step) {
    clearTimeout(timer);
    const ticket = ++revision;
    requested = (requested + step + photos.length) % photos.length;
    const next = requested;
    const photo = photos[next];
    photo.loading = 'eager';
    try {
      await photo.decode();
      if (ticket !== revision) return;
      photos[active].hidden = true;
      photo.hidden = false;
      active = next;
      if (caption) caption.textContent = photo.dataset.caption;
    } catch {
      if (ticket !== revision) return;
    }
    schedule();
  }
  function setPlaying(value) {
    playing = value;
    ++revision;
    requested = active;
    labelPlayback();
    schedule();
  }
  controls.addEventListener('click', event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'playback') setPlaying(!playing);
    if (action === 'next' || action === 'previous') advance(action === 'next' ? 1 : -1);
  });
  if (playback) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(stage);
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('cw:langchange', labelPlayback);
    motion.addEventListener('change', () => setPlaying(!motion.matches));
    labelPlayback();
  }
  controls.hidden = false;
}
document.querySelectorAll('[data-sequence]').forEach(startSequence);

