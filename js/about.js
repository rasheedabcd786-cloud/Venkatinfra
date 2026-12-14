/**
 * VENKAT INFRA - ABOUT US JAVASCRIPT (about.js)
 * Matching PDF Page 4 layout animations
 */

document.addEventListener('DOMContentLoaded', () => {
  initAboutReveals();
});

function initAboutReveals() {
  // Hero section reveal
  const glassCard = document.querySelector('.about-glass-card');
  if (glassCard) {
    gsap.fromTo(
      glassCard,
      { opacity: 0, y: 40, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.2 }
    );
  }

  // Red Feature Cards Stagger
  const redCards = document.querySelectorAll('.red-feature-card');
  if (redCards.length) {
    gsap.fromTo(
      redCards,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.red-feature-grid',
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  // Mission & Vision Cards & Center Image
  const visionCard = document.querySelector('.vision-card');
  const missionCard = document.querySelector('.mission-card');
  const centerImg = document.querySelector('.mission-vision-center-img');

  if (visionCard || missionCard || centerImg) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.mission-vision-section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse'
      }
    });

    if (visionCard) {
      tl.fromTo(visionCard, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' }, 0);
    }
    if (centerImg) {
      tl.fromTo(centerImg, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, 0.15);
    }
    if (missionCard) {
      tl.fromTo(missionCard, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' }, 0.3);
    }
  }
}
