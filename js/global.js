/**
 * VENKAT INFRA - GLOBAL JAVASCRIPT
 * Lenis Smooth Scroll, Fullscreen Overlay Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  initLenisAndGSAP();
  initStickyNavbar();
  initFullscreenMenu();
});

/**
 * 1. Lenis Smooth Scrolling & GSAP Ticker Synchronization
 */
let lenisInstance = null;

function initLenisAndGSAP() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2
    });

    lenisInstance.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  window.addEventListener('resize', () => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  });
}

/**
 * 3. Sticky Navbar Behavior
 */
function initStickyNavbar() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * 4. Fullscreen Luxury Overlay Menu (Page 3 of PDF)
 */
function initFullscreenMenu() {
  const triggerBtn = document.querySelector('.menu-trigger-btn');
  const overlay = document.querySelector('.nav-overlay');
  const menuLinks = document.querySelectorAll('.nav-overlay-link');

  if (!triggerBtn || !overlay) return;

  const toggleOverlay = (forceState) => {
    const isOpen = forceState !== undefined ? forceState : !overlay.classList.contains('open');

    triggerBtn.classList.toggle('active', isOpen);
    overlay.classList.toggle('open', isOpen);

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (lenisInstance) lenisInstance.stop();

      // Animate nav links sliding into view
      gsap.fromTo(
        menuLinks,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.1 }
      );
    } else {
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
    }
  };

  triggerBtn.addEventListener('click', () => toggleOverlay());

  // Close on clicking outside or on links
  menuLinks.forEach((link) => {
    link.addEventListener('click', () => toggleOverlay(false));
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) toggleOverlay(false);
  });
}
