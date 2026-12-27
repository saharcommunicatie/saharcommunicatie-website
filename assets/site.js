// Mobiel menu. Zonder JavaScript blijft de navigatie gewoon zichtbaar.
(function () {
  var knop = document.querySelector('.menuknop');
  var nav = document.getElementById('hoofdnavigatie');
  if (!knop || !nav) return;
  knop.hidden = false;

  function zet(open) {
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }

  knop.addEventListener('click', function () {
    zet(knop.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && knop.getAttribute('aria-expanded') === 'true') {
      zet(false);
      knop.focus();
    }
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) zet(false);
  });
})();

// Cijfers tellen op zodra ze in beeld komen. Zonder JavaScript staat het eindgetal er gewoon.
(function () {
  var els = document.querySelectorAll('[data-tel]');
  if (!els.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function tel(el) {
    var doel = parseFloat(el.getAttribute('data-tel'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var start = null;
    function stap(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / 1100, 1);
      var v = doel * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toLocaleString('nl-NL', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (p < 1) requestAnimationFrame(stap);
    }
    requestAnimationFrame(stap);
  }

  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      if (i.isIntersecting) { tel(i.target); io.unobserve(i.target); }
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(els, function (el) { io.observe(el); });
})();
