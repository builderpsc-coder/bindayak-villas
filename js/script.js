/* ==================== PSC BUILDER - BINDAYAK VILLAS ==================== */

(function () {
  'use strict';

  /* ---------- DOM READY ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initHeroSlider();
    initMobileNav();
    initSmoothScroll();
    initScrollReveal();
    initCounterAnimation();
    initGalleryFilter();
    initLightbox();
    initBackToTop();
    initContactForm();
    initActiveNavHighlight();
    initSectionSeparator();
    initSectionTagReveal();
    initParallaxEffect();
    initTiltEffect();
    initCursorGlow();
    initPriceReveal();
  });

  /* ==================== NAVBAR SCROLL EFFECT ==================== */
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) { navbar.classList.add('scrolled'); }
      else { navbar.classList.remove('scrolled'); }
    });
  }

  /* ==================== HERO SLIDER ==================== */
  function initHeroSlider() {
    var slides = document.querySelectorAll('.hero-slide');
    var dots = document.querySelectorAll('.hero-dots .dot');
    if (!slides.length) return;
    var currentIndex = 0;
    var totalSlides = slides.length;
    var slideInterval;

    function goToSlide(index) {
      slides.forEach(function (s) { s.classList.remove('active'); });
      dots.forEach(function (d) { d.classList.remove('active'); });
      slides[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
      currentIndex = index;
    }

    function nextSlide() { goToSlide((currentIndex + 1) % totalSlides); }
    function startAutoSlide() { slideInterval = setInterval(nextSlide, 5000); }
    function stopAutoSlide() { clearInterval(slideInterval); }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var index = parseInt(this.getAttribute('data-index'));
        goToSlide(index); stopAutoSlide(); startAutoSlide();
      });
    });

    var heroElement = document.querySelector('.hero');
    var touchStartX = 0;
    if (heroElement) {
      heroElement.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; });
      heroElement.addEventListener('touchend', function (e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          stopAutoSlide();
          goToSlide(diff > 0 ? (currentIndex + 1) % totalSlides : (currentIndex - 1 + totalSlides) % totalSlides);
          startAutoSlide();
        }
      });
    }
    startAutoSlide();
  }

  /* ==================== MOBILE NAV ==================== */
  function initMobileNav() {
    var toggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ==================== SMOOTH SCROLL ==================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
      });
    });
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.villa-detail-card, .quality-card, .why-card, .location-item, .gallery-item, .about-image-wrap, .about-content, .contact-card, .contact-form-wrap');
    elements.forEach(function (el) { el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ==================== COUNTER ANIMATION ==================== */
  function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;
    var hasAnimated = false;
    function animateCounters() {
      if (hasAnimated) return;
      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-count'));
        var current = 0;
        var timer = setInterval(function () {
          current += Math.ceil(target / 40);
          if (current >= target) { current = target; clearInterval(timer); }
          counter.textContent = current;
        }, 30);
      });
      hasAnimated = true;
    }
    var observer = new IntersectionObserver(function (entries) { if (entries[0].isIntersecting) animateCounters(); }, { threshold: 0.3 });
    var statElement = counters[0].closest('.about-stats') || counters[0];
    observer.observe(statElement);
  }

  /* ==================== GALLERY FILTER ==================== */
  function initGalleryFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var galleryItems = document.querySelectorAll('.gallery-item');
    if (!filterBtns.length || !galleryItems.length) return;
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = this.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        galleryItems.forEach(function (item) {
          item.classList.toggle('hidden', filter !== 'all' && item.getAttribute('data-category') !== filter);
        });
      });
    });
  }

  /* ==================== LIGHTBOX ==================== */
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxCaption = document.getElementById('lightboxCaption');
    if (!lightbox || !lightboxImg) return;
    document.querySelectorAll('.gallery-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var img = this.querySelector('img');
        var caption = this.querySelector('.gallery-overlay span');
        if (img) {
          lightboxImg.src = img.src;
          if (lightboxCaption && caption) lightboxCaption.textContent = caption.textContent;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('active'); document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active'); document.body.style.overflow = '';
      }
    });
  }

  /* ==================== BACK TO TOP ==================== */
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) { btn.classList.add('visible'); }
      else { btn.classList.remove('visible'); }
    });
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ==================== CONTACT FORM ==================== */
  function initContactForm() {
    var form = document.getElementById('inquiryForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var message = document.getElementById('message').value.trim();

      if (!name || !phone) {
        showFormMessage('Please fill in your name and phone number.', 'error');
        return;
      }
      if (!/^\d{10}$/.test(phone.replace(/[\s+\-]/g, ''))) {
        showFormMessage('Please enter a valid 10-digit phone number.', 'error');
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      /* Fire Web3Forms silently - don't wait for response */
      var fd = new FormData(form);
      fd.append('redirect', '');
      var xhr = new XMLHttpRequest();
      xhr.open('POST', 'https://api.web3forms.com/submit', true);
      xhr.send(fd);

      /* Show success + reveal prices */
      setTimeout(function () {
        showThankYou(name, phone);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 600);
    });
  }

  function showThankYou(name, phone) {
    var form = document.getElementById('inquiryForm');
    var formWrap = form.closest('.contact-form-wrap');
    form.style.display = 'none';

    var div = document.createElement('div');
    div.className = 'form-success active';
    div.innerHTML =
      '<i class="fas fa-check-circle"></i>' +
      '<h4>Thank You, ' + escapeHTML(name) + '!</h4>' +
      '<p>We have received your enquiry. Our team will contact you shortly at <strong>' + escapeHTML(phone) + '</strong>.</p>' +
      '<button class="btn btn-primary" style="margin-top:20px;" id="formResetBtn">Send Another Inquiry</button>';
    formWrap.appendChild(div);

    div.querySelector('#formResetBtn').addEventListener('click', function () {
      form.reset();
      form.style.display = 'block';
      div.remove();
    });

    /* Reveal prices */
    document.querySelectorAll('.villa-full-details').forEach(function (el) { el.classList.add('revealed'); });
    document.querySelectorAll('.villa-locked-content').forEach(function (el) { el.classList.add('revealed'); });
    document.querySelectorAll('.villa-locked-note').forEach(function (el) { el.classList.add('hidden'); });
    document.querySelectorAll('.spec-price-row').forEach(function (row) { row.classList.add('price-revealed'); });

    /* Scroll to villas */
    setTimeout(function () {
      var vs = document.getElementById('villas');
      if (vs) {
        var top = vs.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }, 300);
  }

  function showFormMessage(msg, type) {
    var existing = document.querySelector('.form-message');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'form-message';
    el.style.cssText =
      'padding:10px 14px;margin-bottom:12px;border-radius:4px;font-size:0.85rem;' +
      (type === 'error' ? 'background:#fdecea;color:#c0392b;border:1px solid #f5c6cb;' : 'background:#e8f5e9;color:#2e7d32;border:1px solid #c8e6c9;');
    el.textContent = msg;
    var form = document.getElementById('inquiryForm');
    form.querySelector('.form-group').parentNode.insertBefore(el, form.querySelector('.form-group'));
    setTimeout(function () { el.remove(); }, 4000);
  }

  function escapeHTML(str) {
    var d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  /* ==================== ACTIVE NAV HIGHLIGHT ==================== */
  function initActiveNavHighlight() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');
    function updateActiveLink() {
      var scrollPos = window.scrollY + 100;
      sections.forEach(function (section) {
        var top = section.offsetTop;
        if (scrollPos >= top && scrollPos < top + section.offsetHeight) {
          var id = section.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }
    window.addEventListener('scroll', function () { requestAnimationFrame(updateActiveLink); });
  }

  /* ==================== SECTION SEPARATOR ==================== */
  function initSectionSeparator() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('separator-visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.section').forEach(function (s) { obs.observe(s); });
  }

  /* ==================== SECTION TAG REVEAL ==================== */
  function initSectionTagReveal() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('revealed'); });
    }, { threshold: 0.5 });
    document.querySelectorAll('.section-tag').forEach(function (t) { obs.observe(t); });
  }

  /* ==================== PARALLAX ==================== */
  function initParallaxEffect() {
    var slide = document.querySelector('.hero-slide.active');
    if (!slide) return;
    window.addEventListener('scroll', function () {
      var sy = window.scrollY;
      if (sy <= window.innerHeight) { slide.style.transform = 'scale(1) translateY(' + (sy * 0.4) + 'px)'; }
    });
  }

  /* ==================== 3D TILT ==================== */
  function initTiltEffect() {
    document.querySelectorAll('.villa-detail-card, .quality-card, .why-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.transform = 'perspective(1000px) rotateX(' + ((y - r.height/2) / 10) + 'deg) rotateY(' + ((r.width/2 - x) / 10) + 'deg) translateY(-8px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ==================== CURSOR GLOW ==================== */
  function initCursorGlow() {
    var glow = document.createElement('div');
    glow.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(201,169,110,0.06) 0%,transparent 70%);transform:translate(-50%,-50%);transition:left 0.3s ease-out,top 0.3s ease-out;display:none;';
    document.body.appendChild(glow);
    var timeout;
    document.addEventListener('mousemove', function (e) {
      glow.style.display = 'block'; glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px';
      clearTimeout(timeout); timeout = setTimeout(function () { glow.style.display = 'none'; }, 2000);
    });
  }

  /* ==================== LOCKED NOTE CLICK ==================== */
  function initPriceReveal() {
    document.querySelectorAll('.locked-note').forEach(function (note) {
      note.addEventListener('click', function () {
        var cs = document.getElementById('contact');
        if (cs) cs.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
})();
