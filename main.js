(function () {
  /* ---------------------------------------------------------
     1. ヘッダー：KVを過ぎた状態を共通スタイルへ渡す
     --------------------------------------------------------- */
  var hd = document.getElementById('hd');
  var kv = document.querySelector('.kv');
  function onScroll() {
    hd.classList.toggle(
      'is-solid',
      scrollY > (kv.closest('.hero-journey') || kv).offsetHeight - 60
    );
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
