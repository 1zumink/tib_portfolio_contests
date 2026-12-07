// Появление блоков по скроллу: [data-reveal] получает .is-in, когда входит в экран.
// Соседи в одном ряду (карточки команды, плитки, пары фото) — с небольшой задержкой друг за другом.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  // задержка по порядку среди соседей с data-reveal
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (s) {
      return s.hasAttribute('data-reveal');
    });
    var i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--delay', (i * 0.08) + 's');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0% 0% -8% 0%', threshold: 0.01 });

  items.forEach(function (el) { io.observe(el); });
})();
