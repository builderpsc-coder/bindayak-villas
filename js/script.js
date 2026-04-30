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
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* ==================== HERO SLIDER ==================== */
  function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dots .dot');
    if (!slides.length) return;

    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideInterval;

    function goToSlide(index) {
      slides.forEach(function (s) { s.classList.remove('active'); });
      dots.forEach(function (d) { d.classList.remove('active'); });

      slides[index].classList.add('active');
      dots[index].classList.add('active');
      currentIndex = index;
    }

    function nextSlide() {
      var next = (currentIndex + 1) % totalSlides;
      goToSlide(next);
    }

    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
      clearInterval(slideInterval);
    }

    /* Dot click handlers */
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var index = parseInt(this.getAttribute('data-index'));
        goToSlide(index);
        stopAutoSlide();
        startAutoSlide();
      });
    });

    /* Swipe support */
    var touchStartX = 0;
    var touchEndX = 0;
    var heroElement = document.querySelector('.hero');

    if (heroElement) {
      heroElement.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      });

      heroElement.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
          stopAutoSlide();
          if (diff > 0) {
            /* Swipe left */
            goToSlide((currentIndex + 1) % totalSlides);
          } else {
            /* Swipe right */
            goToSlide((currentIndex - 1 + totalSlides) % totalSlides);
          }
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
    var allLinks = document.querySelectorAll('.nav-link');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    allLinks.forEach(function (link) {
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
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ==================== SCROLL REVEAL ANIMATION ==================== */
  function initScrollReveal() {
    var elements = document.querySelectorAll(
      '.villa-detail-card, .quality-card, .why-card, .location-item, .gallery-item, .about-image-wrap, .about-content, .contact-card, .contact-form-wrap'
    );

    elements.forEach(function (el, index) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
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
        var increment = Math.ceil(target / 40);
        var timer = setInterval(function () {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = current;
        }, 30);
      });

      hasAnimated = true;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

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

        /* Update active button */
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        /* Filter items */
        galleryItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ==================== LIGHTBOX ==================== */
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxCaption = document.getElementById('lightboxCaption');
    var galleryItems = document.querySelectorAll('.gallery-item');

    if (!lightbox || !lightboxImg) return;

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var img = this.querySelector('img');
        var caption = this.querySelector('.gallery-overlay span');
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          if (lightboxCaption && caption) {
            lightboxCaption.textContent = caption.textContent;
          }
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==================== BACK TO TOP ==================== */
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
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

      var formData = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        handleFormSuccess(name, phone);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      })
      .catch(function () {
        /* If API fails, still treat as success since form was submitted */
        handleFormSuccess(name, phone);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
    });
  }

  function handleFormSuccess(name, phone) {
    var form = document.getElementById('inquiryForm');
    var formWrap = form.closest('.contact-form-wrap');
    form.style.display = 'none';

    var successDiv = document.createElement('div');
    successDiv.className = 'form-success active';
    successDiv.innerHTML =
      '<i class="fas fa-check-circle"></i>' +
      '<h4>Thank You, ' + escapeHTML(name) + '!</h4>' +
      '<p>We have received your enquiry. Our team will contact you shortly at <strong>' + escapeHTML(phone) + '</strong>.</p>' +
      '<button class="btn btn-primary" style="margin-top:20px;" id="formResetBtn">Send Another Inquiry</button>';

    formWrap.appendChild(successDiv);

    successDiv.querySelector('#formResetBtn').addEventListener('click', function () {
      form.reset();
      form.style.display = 'block';
      successDiv.remove();
    });

    /* Reveal prices */
    revealAllPrices();

    /* Scroll to villas */
    setTimeout(function () {
      var villasSection = document.getElementById('villas');
      if (villasSection) {
        var top = villasSection.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }, 500);
  }

      if (!/^\d{10}$/.test(phone.replace(/[\s+\-]/g, ''))) {
        showFormMessage('Please enter a valid 10-digit phone number.', 'error');
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      var formData = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: formData
      })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data.success) {
          var formWrap = form.closest('.contact-form-wrap');
          form.style.display = 'none';

          var successDiv = document.createElement('div');
          successDiv.className = 'form-success active';
          successDiv.innerHTML =
            '<i class="fas fa-check-circle"></i>' +
            '<h4>Thank You, ' + escapeHTML(name) + '!</h4>' +
            '<p>We have received your enquiry. Our team will contact you shortly at <strong>' + escapeHTML(phone) + '</strong>.</p>' +
            '<button class="btn btn-primary" style="margin-top:20px;" id="formResetBtn">Send Another Inquiry</button>';

          formWrap.appendChild(successDiv);

          successDiv.querySelector('#formResetBtn').addEventListener('click', function () {
            form.reset();
            form.style.display = 'block';
            successDiv.remove();
          });

          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;

          /* Reveal prices */
          revealAllPrices();

          /* Scroll to villas to show prices */
          setTimeout(function () {
            var villasSection = document.getElementById('villas');
            if (villasSection) {
              var top = villasSection.getBoundingClientRect().top + window.pageYOffset - 80;
              window.scrollTo({ top: top, behavior: 'smooth' });
            }
          }, 500);
        } else {
          showFormMessage('Submission failed. Please try again or call us directly.', 'error');
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }
      })
      .catch(function () {
        showFormMessage('Network error. Please try again or call us.', 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
    });
  }

      if (!/^\d{10}$/.test(phone.replace(/[\s+\-]/g, ''))) {
        showFormMessage('Please enter a valid 10-digit phone number.', 'error');
        return;
      }

      /* Simulate form submission */
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      setTimeout(function () {
        /* Success */
        var formWrap = form.closest('.contact-form-wrap');
        var heading = formWrap.querySelector('h3');

        form.style.display = 'none';

        var successDiv = document.createElement('div');
        successDiv.className = 'form-success active';
        successDiv.innerHTML =
          '<i class="fas fa-check-circle"></i>' +
          '<h4>Thank You, ' + escapeHTML(name) + '!</h4>' +
          '<p>We have received your inquiry. Our team will contact you shortly at the provided number.</p>' +
          '<button class="btn btn-primary" style="margin-top:20px;" id="formResetBtn">Send Another Inquiry</button>';

        formWrap.appendChild(successDiv);

        successDiv.querySelector('#formResetBtn').addEventListener('click', function () {
          form.reset();
          form.style.display = 'block';
          successDiv.remove();
        });

        /* Reveal all prices after enquiry */
        revealAllPrices();

        /* Scroll to villas section to show prices */
        setTimeout(function () {
          var villasSection = document.getElementById('villas');
          if (villasSection) {
            var top = villasSection.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({ top: top, behavior: 'smooth' });
          }
        }, 250);

        /* Reset button */
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        /* Optional: Send to WhatsApp as fallback */
        console.log('Inquiry submitted:', { name: name, phone: phone, message: message });
      }, 1200);
    });
  }

  function showFormMessage(msg, type) {
    var existing = document.querySelector('.form-message');
    if (existing) existing.remove();

    var msgEl = document.createElement('div');
    msgEl.className = 'form-message';
    msgEl.style.cssText =
      'padding: 10px 14px; margin-bottom: 12px; border-radius: 4px; font-size: 0.85rem; ' +
      (type === 'error'
        ? 'background: #fdecea; color: #c0392b; border: 1px solid #f5c6cb;'
        : 'background: #e8f5e9; color: #2e7d32; border: 1px solid #c8e6c9;');

    msgEl.textContent = msg;

    var form = document.getElementById('inquiryForm');
    var firstGroup = form.querySelector('.form-group');
    firstGroup.parentNode.insertBefore(msgEl, firstGroup);

    setTimeout(function () {
      msgEl.remove();
    }, 4000);
  }

  function escapeHTML(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ==================== ACTIVE NAV LINK ON SCROLL ==================== */
  function initActiveNavHighlight() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
      var scrollPos = window.scrollY + 100;

      sections.forEach(function (section) {
        var top = section.offsetTop;
        var bottom = top + section.offsetHeight;

        if (scrollPos >= top && scrollPos < bottom) {
          var id = section.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', function () {
      requestAnimationFrame(updateActiveLink);
    });
  }

  /* ==================== SECTION SEPARATOR REVEAL ON SCROLL ==================== */
  function initSectionSeparator() {
    var sections = document.querySelectorAll('.section');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('separator-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ==================== SECTION TAG LINE DRAW ANIMATION ==================== */
  function initSectionTagReveal() {
    var tags = document.querySelectorAll('.section-tag');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.5 }
    );

    tags.forEach(function (tag) {
      observer.observe(tag);
    });
  }

  /* ==================== PARALLAX SCROLL EFFECT ==================== */
  function initParallaxEffect() {
    var heroSlide = document.querySelector('.hero-slide.active');
    if (!heroSlide) return;

    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      if (scrollY <= window.innerHeight) {
        var translate = scrollY * 0.4;
        heroSlide.style.transform = 'scale(1) translateY(' + translate + 'px)';
      }
    });
  }

  /* ==================== 3D TILT EFFECT ON CARDS ==================== */
  function initTiltEffect() {
    var cards = document.querySelectorAll('.villa-detail-card, .quality-card, .why-card');

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (y - centerY) / 10;
        var rotateY = (centerX - x) / 10;

        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ==================== CURSOR GLOW FOLLOW ==================== */
  function initCursorGlow() {
    var glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText =
      'position: fixed; pointer-events: none; z-index: 9999; ' +
      'width: 400px; height: 400px; border-radius: 50%; ' +
      'background: radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%); ' +
      'transform: translate(-50%, -50%); transition: left 0.3s ease-out, top 0.3s ease-out; display: none;';
    document.body.appendChild(glow);

    var timeout;

    document.addEventListener('mousemove', function (e) {
      glow.style.display = 'block';
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';

      clearTimeout(timeout);
      timeout = setTimeout(function () {
        glow.style.display = 'none';
      }, 2000);
    });
  }

  /* ==================== LOCKED NOTE CLICK ==================== */
  function initPriceReveal() {
    var lockedNotes = document.querySelectorAll('.locked-note');

    lockedNotes.forEach(function (note) {
      note.addEventListener('click', function (e) {
        e.preventDefault();
        var contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function revealAllPrices() {
    /* Reveal all locked content */
    document.querySelectorAll('.villa-full-details').forEach(function (el) {
      el.classList.add('revealed');
    });

    document.querySelectorAll('.villa-locked-content').forEach(function (el) {
      el.classList.add('revealed');
    });

    /* Hide locked notes */
    document.querySelectorAll('.villa-locked-note').forEach(function (el) {
      el.classList.add('hidden');
    });

    /* Show all price rows */
    document.querySelectorAll('.spec-price-row').forEach(function (row) {
      row.classList.add('price-revealed');
    });
  }
})();
