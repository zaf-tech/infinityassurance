(function () {
  'use strict';

  /* ---- Mobile menu toggle ---- */
  var toggle = document.getElementById('mobile-toggle');
  var nav    = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ---- Slider ---- */
  var slides = document.querySelectorAll('.et_pb_slide');
  var dots   = document.querySelectorAll('#slider-dots a');
  var prev   = document.getElementById('slider-prev');
  var next   = document.getElementById('slider-next');

  if (slides.length) {
    var current  = 0;
    var timer    = null;
    var INTERVAL = 5500;

    function goTo(idx) {
      slides[current].classList.remove('et-pb-active-slide');
      dots[current].classList.remove('et-pb-active-control');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('et-pb-active-slide');
      dots[current].classList.add('et-pb-active-control');
    }

    function startAuto() {
      timer = setInterval(function () { goTo(current + 1); }, INTERVAL);
    }

    function stopAuto() {
      clearInterval(timer);
    }

    if (prev) {
      prev.addEventListener('click', function (e) {
        e.preventDefault();
        stopAuto();
        goTo(current - 1);
        startAuto();
      });
    }

    if (next) {
      next.addEventListener('click', function (e) {
        e.preventDefault();
        stopAuto();
        goTo(current + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        stopAuto();
        goTo(i);
        startAuto();
      });
    });

    var sliderEl = document.querySelector('.et_pb_slider');
    if (sliderEl) {
      sliderEl.addEventListener('mouseenter', stopAuto);
      sliderEl.addEventListener('mouseleave', startAuto);
    }

    startAuto();
  }

  /* ---- Partners accordion ---- */
  var accHeader = document.getElementById('partners-toggle');
  var accBody   = document.getElementById('partners-body');
  var accArrow  = accHeader ? accHeader.querySelector('.acc-arrow') : null;

  if (accHeader && accBody) {
    accHeader.addEventListener('click', function () {
      var closed = accBody.classList.toggle('closed');
      if (accArrow) accArrow.textContent = closed ? '▼' : '▲';
    });
  }

})();
