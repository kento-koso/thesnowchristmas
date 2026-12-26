/* 開催写真：上段は左へ、下段は右へゆっくり流れるギャラリー。指やホイールでも動かせる。 */
document.querySelectorAll('.memories__flow').forEach((flow) => {
  'use strict';
  const track = flow.querySelector('.memories__track');
  if (!track) return;
  const direction = flow.dataset.direction === 'reverse' ? -1 : 1;
  const SPEED = 36; // px / 秒
  const originals = Array.from(track.children);
  // 端で途切れないよう、同じ並びをもう一組つなげる
  originals.forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelector('img').alt = '';
    track.append(copy);
  });
  let position = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let hover = false;
  let holdUntil = 0;
  const loopWidth = () =>
    track.children[originals.length].offsetLeft - track.children[0].offsetLeft;

  function step(now) {
    const elapsed = Math.min(now - last, 100);
    last = now;
    if (hover || now < holdUntil) {
      position = flow.scrollLeft;
    } else {
      const width = loopWidth();
      position += (direction * SPEED * elapsed) / 1000;
      if (width > 0 && position >= width) position -= width;
      if (width > 0 && position <= 0) position += width;
      flow.scrollLeft = position;
    }
    frame = requestAnimationFrame(step);
  }
  function update() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!visible || document.hidden || window.SnowMotion.paused) return;
    position = flow.scrollLeft;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }
  const hold = () => {
    holdUntil = performance.now() + 2500;
  };
  ['touchstart', 'touchmove', 'touchend', 'wheel', 'keydown'].forEach((type) =>
    flow.addEventListener(type, hold, { passive: true })
  );
  flow.addEventListener('pointerenter', (event) => {
    hover = event.pointerType === 'mouse';
  });
  flow.addEventListener('pointerleave', () => {
    hover = false;
  });
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    update();
  }).observe(flow);
  document.addEventListener('visibilitychange', update);
  document.addEventListener('snow-motion-change', update);
});
