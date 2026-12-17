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
