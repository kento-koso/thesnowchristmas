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

/* Snow Fund live photos: media/snowfund/live/photos.json decides what appears (scripts/snowfund_photos.py adds to it). */
(function () {
  'use strict';
  const slots = Array.from(document.querySelectorAll('[data-live]'));
  if (!slots.length || !window.fetch) return;
  fetch('media/snowfund/live/photos.json', { cache: 'no-cache' })
    .then((response) => (response.ok ? response.json() : {}))
    .then((data) => {
      for (const slot of slots) {
        const photos = Array.isArray(data[slot.dataset.live]) ? data[slot.dataset.live] : [];
        if (!photos.length) continue;
        const box = slot.querySelector('.rec-live__photos, .rec-days__grid');
        for (const photo of photos) {
          const figure = document.createElement('figure');
          const img = document.createElement('img');
          img.src = 'media/snowfund/live/' + photo.src;
          img.alt = photo.alt || '';
          img.loading = 'lazy';
          img.decoding = 'async';
          if (photo.width && photo.height) {
            img.width = photo.width;
            img.height = photo.height;
          }
          figure.appendChild(img);
          box.appendChild(figure);
        }
        slot.hidden = false;
      }
    })
    .catch(() => {});
})();
