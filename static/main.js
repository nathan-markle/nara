/* ═══════════════════════════════════════════════
   Nara — Landing Page JS
   Handles: navbar scroll, mobile nav, reveal animations
═══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Navbar: add .scrolled class after user scrolls 40px ── */
  const navbar = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load in case page is already scrolled


  /* ── Mobile nav burger toggle ── */
  const burger   = document.getElementById('burger');
  const navMobile = document.getElementById('nav-mobile');

  burger.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);

    // Animate burger into X
    const spans = burger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Close mobile nav when a link is clicked
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      const spans = burger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    });
  });


  /* ── Intersection Observer: reveal animations ── */

  // Hero elements marked with .reveal fire immediately (page load)
  function triggerHeroReveals() {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      // Use the existing delay classes; just ensure they become visible
      setTimeout(() => {
        el.classList.add('visible');
      }, 80 + i * 80);
    });
  }

  // Scroll-triggered reveals for sections below the fold
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.scroll-reveal').forEach(el => {
    revealObserver.observe(el);
  });

  // Fire hero reveals once fonts are likely loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', triggerHeroReveals);
  } else {
    triggerHeroReveals();
  }


  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ── Pricing card hover depth effect ── */
  document.querySelectorAll('.pricing-card, .feat-card, .testi-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'box-shadow 0.2s ease, transform 0.2s ease';
    });
  });


  /* ── Animated counter for hero stats ── */
  const counters = [
    { selector: '.hstat-num', targets: ['124k', '98%', '4.9★'] }
  ];

  function animateCounters() {
    const statEls = document.querySelectorAll('.hstat-num');
    statEls.forEach((el, i) => {
      const finalVal  = el.textContent;
      const isDecimal = finalVal.includes('.');
      const numOnly   = parseFloat(finalVal.replace(/[^0-9.]/g, ''));
      const suffix    = finalVal.replace(/[0-9.]/g, '');
      let start = 0;
      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = numOnly * eased;
        el.textContent = (isDecimal
          ? current.toFixed(1)
          : Math.round(current).toLocaleString()) + suffix;

        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = finalVal; // snap to exact value
      }

      setTimeout(() => requestAnimationFrame(tick), 400 + i * 150);
    });
  }

  const heroStatsEl = document.querySelector('.hero-stats');
  if (heroStatsEl) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    }, { threshold: 0.8 });
    statsObserver.observe(heroStatsEl);
  }

})();