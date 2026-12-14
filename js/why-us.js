/**
 * VENKAT INFRA - WHY US JAVASCRIPT (why-us.js)
 * GSAP Animations: Staggered feature cards reveal, ScrollTrigger sequential step highlight
 */

document.addEventListener('DOMContentLoaded', () => {
  initFeaturesReveal();
  initSequentialHighlight();
});

/**
 * 1. Feature Cards Staggered Scroll Reveal
 */
function initFeaturesReveal() {
  const featureCards = document.querySelectorAll('.features-grid .feature-card');
  if (!featureCards.length) return;

  gsap.fromTo(
    featureCards,
    { opacity: 0, y: 45 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse'
      }
    }
  );
}

/**
 * 2. Sequential Step Highlighting with ScrollTrigger / GSAP
 */
function initSequentialHighlight() {
  const wedges = document.querySelectorAll('.svg-petal-wedge');
  const labels = document.querySelectorAll('.card-petal-label');
  if (!wedges.length) return;

  gsap.fromTo(
    [wedges, labels],
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      stagger: 0.1,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: '.rewind-card',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    }
  );
}
