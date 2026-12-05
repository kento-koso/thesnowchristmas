// キッチンカーを出店日で切り替える。日付はカードの「出店日」から拾うので、日が増えればボタンも増える。
(() => {
  const grid = document.getElementById('kitchen-car-grid');
  const nav = document.querySelector('.shop-days');
  if (!grid || !nav) return;

  const cards = [...grid.querySelectorAll('.shop-card')];
  const daysOf = (card) =>
    [...card.querySelectorAll('.shop-card__days span')].map((s) => s.textContent.trim());
  const days = [...new Set(cards.flatMap(daysOf))].sort();
  if (days.length < 2) return;

  const buttons = [];
  const select = (day) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.day === day)));
    cards.forEach((card) => {
      card.hidden = day !== 'all' && !daysOf(card).includes(day);
    });
  };
  const add = (day, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.day = day;
    b.textContent = label;
    b.addEventListener('click', () => select(day));
    nav.append(b);
    buttons.push(b);
  };

  add('all', 'すべて');
  days.forEach((d) => add(d, d));
  nav.hidden = false;
  select('all');
})();
