/* ==================== WHY CHOOSE US ==================== */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Image 1 — fade + slide up
  gsap.from('#whyImg1', {
    opacity: 0,
    y: 50,
    duration: 1.0,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#why-choose',
      start: 'top 80%',
    }
  });

  // Image 2 — fade + slide up, slight delay
  gsap.from('#whyImg2', {
    opacity: 0,
    y: 70,
    duration: 1.0,
    ease: 'power3.out',
    delay: 0.2,
    scrollTrigger: {
      trigger: '#why-choose',
      start: 'top 80%',
    }
  });
})();
