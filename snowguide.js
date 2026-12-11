(() => {
  const dialog = document.getElementById('snowguide-dialog');
  const opener = document.querySelector('.snowguide-open');
  if (!dialog || !opener || typeof dialog.showModal !== 'function') return;
  const close = dialog.querySelector('.snowguide-close');
  opener.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  let pressedOutside = false;
  const outside = (event) => {
    const r = dialog.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  };
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = event.target === dialog && outside(event);
  });
  dialog.addEventListener('click', (event) => {
    if (pressedOutside && event.target === dialog && outside(event)) dialog.close();
    pressedOutside = false;
  });
  dialog.addEventListener('close', () => opener.focus());
})();
