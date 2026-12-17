/* Snow Fund: play the silent snow clips only while visible and while motion is allowed. */
(function () {
  'use strict';
  const videos = Array.from(document.querySelectorAll('.rec-video'));
  if (!videos.length) return;
  const visible = new Set();
  const stopped = () => Boolean(window.SnowMotion && window.SnowMotion.paused);
  function update(video) {
    if (visible.has(video) && !stopped()) {
      const play = video.play();
      if (play) play.catch(() => {});
    } else {
      video.pause();
    }
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        update(entry.target);
      }
    },
    { threshold: 0.25 }
  );
  videos.forEach((video) => {
    video.muted = true;
    observer.observe(video);
  });
  document.addEventListener('snow-motion-change', () => videos.forEach(update));
  document.addEventListener('visibilitychange', () => videos.forEach(update));
})();

/* Snow Fund map: draw the route from Numata to MEGURO MARC once it comes into view. */
(function () {
  'use strict';
  const map = document.querySelector('.rec-map');
  if (!map) return;
  const run = document.getElementById('rec-run');
  const stopped = () => Boolean(window.SnowMotion && window.SnowMotion.paused);
  function draw() {
    if (stopped() || !run || typeof run.beginElement !== 'function') {
      map.classList.add('is-static', 'is-drawn');
      return;
    }
    map.classList.add('is-drawn', 'is-running');
    run.beginElement();
    window.setTimeout(() => map.classList.remove('is-running'), 2500);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        draw();
      }
    },
    { threshold: 0.45 }
  );
  observer.observe(map);
})();
