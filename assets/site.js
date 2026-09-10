/* Cedarline Tree Care — shared behavior (demo site by Rise Digital) */

// Mobile nav toggle.
(function () {
  var toggle = document.getElementById('navtoggle');
  var nav = document.getElementById('mainnav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Quote form is demo-only: swap it for the success card, no data goes anywhere.
(function () {
  var form = document.getElementById('quoteForm');
  var success = document.getElementById('quoteSuccess');
  if (!form || !success) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.style.display = 'none';
    success.classList.add('show');
  });
})();

// Scroll reveals (skipped if reduced motion).
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .15 });
  items.forEach(function (el) { io.observe(el); });
})();
