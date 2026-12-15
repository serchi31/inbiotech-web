// Efectos visuales: aparición al desplazarse, brillo del vidrio que sigue al cursor, cabecera al hacer scroll.
(function () {
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.rev, .rev-grupo > li');
  if (reducir || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('visto'); });
  } else {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('visto'); io.unobserve(i.target); } });
    }, { threshold: 0.15 });
    els.forEach(function (e) { io.observe(e); });
  }
  document.querySelectorAll('.vidrio').forEach(function (v) {
    v.addEventListener('pointermove', function (ev) {
      var r = v.getBoundingClientRect();
      v.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      v.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });
  var h = document.querySelector('header.top');
  if (h) {
    var osc = document.getElementById('valores');
    var f = function () {
      h.classList.toggle('scroll', window.scrollY > 10);
      if (osc) { var r = osc.getBoundingClientRect(), y = h.offsetHeight / 2; h.classList.toggle('sobre-oscuro', r.top < y && r.bottom > y); }
    };
    window.addEventListener('scroll', f, { passive: true }); f();
  }
})();
