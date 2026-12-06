/* ==================== HERO JS ==================== */
(function () {
  /* H1 word-by-word animation */
  var words = document.querySelectorAll('.hero-title .word');
  words.forEach(function (w, i) {
    setTimeout(function () { w.classList.add('animate'); }, 300 + i * 100);
  });

  /* Image Slider + Curtain Reveal — GSAP */
  var col = document.getElementById('heroImageCol');
  if (col && typeof gsap !== 'undefined') {
    var slides  = col.querySelectorAll('.slide-img');
    var current = 0;

    gsap.to(col, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power3.inOut', delay: 0.3 });
    gsap.to(slides[0], { scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.3 });

    function nextSlide() {
      var prev = current;
      current  = (current + 1) % slides.length;
      gsap.set(slides[current], { opacity: 0, scale: 1.08 });
      slides[current].classList.add('active');
      var tl = gsap.timeline();
      tl.to(col, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power3.inOut' })
        .call(function () {
          slides[prev].classList.remove('active');
          gsap.set(slides[prev], { opacity: 0, scale: 1.08 });
          gsap.set(slides[current], { opacity: 1 });
        })
        .to(col, { clipPath: 'inset(0 0% 0 0)', duration: 1.0, ease: 'power3.out' })
        .to(slides[current], { scale: 1, duration: 1.2, ease: 'power3.out' }, '<');
    }

    setInterval(nextSlide, 4000);
  }
}());
