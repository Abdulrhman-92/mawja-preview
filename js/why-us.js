/* ===================== WHY US =====================
   The testimonial feed is CSS-only; this file owns the before/after drag —
   pointer and touch, with the horizontal gesture locked to the plate. */
(function () {
  'use strict';

  var wrap    = document.getElementById('baWrap');
  var divider = document.getElementById('baDivider');
  var after   = document.getElementById('baAfter');
  if (!wrap || !divider || !after) return;

  var drag = false;

  /* Touch gesture state — see the touch handlers below. */
  var touching = false, axis = null, startX = 0, startY = 0;

  function setPos(x) {
    var rect = wrap.getBoundingClientRect();
    var pct  = Math.max(0, Math.min(100, (x - rect.left) / rect.width * 100));
    after.style.clipPath = 'inset(0 ' + (100 - pct).toFixed(1) + '% 0 0)';
    divider.style.left   = pct.toFixed(1) + '%';
  }

  wrap.addEventListener('mousedown', function (e) {
    drag = true;
    setPos(e.clientX);
    e.preventDefault();
  });
  document.addEventListener('mousemove', function (e) {
    if (drag) setPos(e.clientX);
  });
  document.addEventListener('mouseup', function () {
    drag = false;
  });

  wrap.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    touching = true;
    axis      = null;
    startX    = e.touches[0].clientX;
    startY    = e.touches[0].clientY;
    drag      = true;
    /* No setPos here: touching the plate to scroll the page must not jump the
       divider. The drag is applied once the gesture declares itself horizontal. */
  }, { passive: true });
  /* Bound to the plate, not the document: touch events retarget to the element
     the gesture started on, so there is no reason to make the whole page's
     touchmove non-passive. */
  wrap.addEventListener('touchmove', function (e) {
    if (!touching || !e.touches.length) return;
    var dx = Math.abs(e.touches[0].clientX - startX);
    var dy = Math.abs(e.touches[0].clientY - startY);
    /* Axis lock with a 6px threshold: the first decisive movement decides. */
    if (axis === null && (dx > 6 || dy > 6)) axis = dx > dy ? 'x' : 'y';
    if (axis !== 'x') return; /* vertical: the page keeps scrolling normally */
    if (e.cancelable) e.preventDefault();
    setPos(e.touches[0].clientX);
  }, { passive: false });
  function endTouch() { touching = false; axis = null; drag = false; }
  wrap.addEventListener('touchend', endTouch);
  wrap.addEventListener('touchcancel', endTouch);
}());
