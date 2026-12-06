/* MAWJA — reveal-once motion.
   One IntersectionObserver, one class, no dependencies, no loops.
   Reduced motion: nothing is observed, everything is simply shown. */
(function () {
  var targets = document.querySelectorAll('.reveal, .reveal-media, .chart-draw');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var show = function (node) { node.classList.add('is-in'); };
  var i;

  if (reduced || !('IntersectionObserver' in window)) {
    for (i = 0; i < targets.length; i++) show(targets[i]);
    return;
  }

  // CSS may hide a target only after this line: no script, no blank band.
  document.documentElement.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    for (var n = 0; n < entries.length; n++) {
      if (!entries[n].isIntersecting) continue;
      show(entries[n].target);
      io.unobserve(entries[n].target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  var vh = window.innerHeight || document.documentElement.clientHeight;

  for (i = 0; i < targets.length; i++) {
    var box = targets[i].getBoundingClientRect();
    // Already in the first screen (the hero): show now, never observe.
    if (box.top < vh && box.bottom > 0) show(targets[i]);
    else io.observe(targets[i]);
  }
})();
