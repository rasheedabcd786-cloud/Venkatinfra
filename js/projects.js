/**
 * VENKAT INFRA - PROJECTS PAGE JAVASCRIPT (projects.js)
 * Interactions for Architectural Poster Layout:
 * 1. Animated Stats Counters
 * 2. Smooth ScrollTrigger reveals for the showcase container & amenity cards
 */

document.addEventListener('DOMContentLoaded', () => {
  initAriaStatsCounter();
  initAriaEntranceReveals();
});

/**
 * 1. Animated Stats Counters
 */
function initAriaStatsCounter() {
  const statValues = document.querySelectorAll('.matrix-value [data-count]');
  if (!statValues.length) return;

  statValues.forEach((el) => {
    const target = parseFloat(el.getAttribute('data-count')) || 0;
    const isDecimal = target % 1 !== 0;

    const countObj = { val: 0 };

    gsap.to(countObj, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      },
      onUpdate: () => {
        el.textContent = isDecimal ? countObj.val.toFixed(2) : Math.floor(countObj.val);
      }
    });
  });
}

/**
 * 3. Entrance Transitions for Master Showcase & Amenities
 */
function initAriaEntranceReveals() {
  const showcaseContainer = document.querySelector('.aria-showcase-container');
  const amenityCards = document.querySelectorAll('.aria-amenity-card');

  if (showcaseContainer) {
    gsap.fromTo(
      showcaseContainer,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: showcaseContainer,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  if (amenityCards.length) {
    gsap.fromTo(
      amenityCards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.aria-amenities-strip',
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }
}
