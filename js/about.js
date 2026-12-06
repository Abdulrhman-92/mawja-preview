/* ==================== ABOUT JS — GSAP ScrollTrigger ==================== */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var img1 = document.getElementById('aboutImg1');
  if (img1) {
    gsap.set(img1, { visibility: 'visible', clipPath: 'inset(0 100% 0 0)' });
    gsap.to(img1, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.2,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: img1, start: 'top 80%', once: true }
    });
  }

  var img2 = document.getElementById('aboutImg2');
  if (img2) {
    gsap.set(img2, { visibility: 'visible', clipPath: 'inset(0 0 0 100%)' });
    gsap.to(img2, {
      clipPath: 'inset(0 0 0 0%)',
      duration: 1.2,
      ease: 'power3.inOut',
      delay: 0.3,
      scrollTrigger: { trigger: img2, start: 'top 85%', once: true }
    });
  }
}());
