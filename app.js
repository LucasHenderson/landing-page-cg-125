/* ===================================================
   Honda CG 125 Fan ES 2011 — Landing Page Scripts
   =================================================== */

(function () {
  'use strict';

  // ========== Header scroll effect ==========
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ========== Mobile menu ==========
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  menuBtn.addEventListener('click', function () {
    menuBtn.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  nav.querySelectorAll('.header__link').forEach(function (link) {
    link.addEventListener('click', function () {
      menuBtn.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ========== Scroll Reveal Animations ==========
  const animatedElements = document.querySelectorAll('[data-animate]');

  function revealOnScroll() {
    var windowHeight = window.innerHeight;

    animatedElements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var delay = parseInt(el.getAttribute('data-delay')) || 0;

      if (rect.top < windowHeight * 0.88) {
        setTimeout(function () {
          el.classList.add('visible');
        }, delay);
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('load', revealOnScroll);
  // Trigger once on DOMContentLoaded too for elements already in view
  revealOnScroll();

  // ========== Gallery Lightbox ==========
  var galleryImages = [
    { src: 'images/foto-1.webp', alt: 'Honda CG 125 — Vista frontal diagonal' },
    { src: 'images/foto-2.webp', alt: 'Honda CG 125 — Vista lateral completa' },
    { src: 'images/foto-3.webp', alt: 'Honda CG 125 — Detalhe frontal' },
    { src: 'images/foto-4.webp', alt: 'Honda CG 125 — Farol e suspensão' },
    { src: 'images/foto-5.webp', alt: 'Honda CG 125 — Painel e tanque' },
    { src: 'images/foto-6.webp', alt: 'Honda CG 125 — Vista traseira' }
  ];

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCounter = document.getElementById('lightboxCounter');
  var currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    lightboxImg.src = galleryImages[currentIndex].src;
    lightboxImg.alt = galleryImages[currentIndex].alt;
    lightboxCounter.textContent = (currentIndex + 1) + ' / ' + galleryImages.length;
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateLightboxImage();
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
  }

  // Gallery item clicks
  document.querySelectorAll('.gallery__item').forEach(function (item) {
    item.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-index'));
      openLightbox(index);
    });
  });

  // Lightbox controls
  lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox__arrow--next').addEventListener('click', nextImage);
  lightbox.querySelector('.lightbox__arrow--prev').addEventListener('click', prevImage);

  // Click backdrop to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox__content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  // ========== Smooth scroll for anchor links ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = header.offsetHeight;
      var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  // ========== Parallax on hero image ==========
  var heroImage = document.querySelector('.hero__image-wrapper');

  if (heroImage && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImage.style.transform = 'translateY(' + (scrollY * 0.08) + 'px)';
      }
    }, { passive: true });
  }

  // ========== Touch swipe for lightbox ==========
  var touchStartX = 0;
  var touchEndX = 0;

  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    var diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
  }, { passive: true });

  // ========== Active nav link on scroll ==========
  var sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    var scrollPos = window.scrollY + header.offsetHeight + 100;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.header__link').forEach(function (link) {
          link.classList.remove('header__link--active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('header__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
