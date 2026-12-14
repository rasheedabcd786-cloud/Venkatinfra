/**
 
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroVideo();
  initHomeScrollReveals();
  initSpotlightSlider();
  initSpotlightStats();
  initHomeContactForm();
});

/**
 * 0. Hero Background Video Handling
 * Ensures immediate, smooth playback across browsers and devices
 */
function initHeroVideo() {
  const video = document.querySelector('.hero-bg-video');
  if (!video) return;

  // Ensure muted is explicitly set for mobile autoplay policies
  video.muted = true;
  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Autoplay fallback if browser pauses before interaction
      video.muted = true;
      video.play();
    });
  }
}

/**
 * 1. Home Scroll Reveals matching PDF aesthetic
 */
function initHomeScrollReveals() {
  // Hero text lines entrance
  const heroContent = document.querySelector('.hero-pdf-content');
  if (heroContent) {
    gsap.fromTo(
      heroContent.children,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 1.5 }
    );
  }

  // 4-Column Feature Strip Reveal
  const featureStripItems = document.querySelectorAll('.feature-strip-item');
  if (featureStripItems.length) {
    gsap.fromTo(
      featureStripItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.feature-strip-bar',
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  // Welcome to Venkat Infra: Slide in from left & right on scroll
  const welcomeHeading = document.querySelector('.welcome-heading');
  const welcomeBody = document.querySelector('.welcome-body-text');
  const welcomeSection = document.querySelector('.welcome-section');

  if (welcomeSection && welcomeHeading && welcomeBody) {
    const welcomeTl = gsap.timeline({
      scrollTrigger: {
        trigger: welcomeSection,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse'
      }
    });

    welcomeTl
      .fromTo(
        welcomeHeading,
        { opacity: 0, x: -70 },
        { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' }
      )
      .fromTo(
        welcomeBody,
        { opacity: 0, x: 70 },
        { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' },
        '-=0.8' // Slight overlap for smooth synchronized entrance
      );
  }

  // 25 Years of Heritage Entrance
  const heritageNumber = document.querySelector('.heritage-big-number');
  const heritageTitle = document.querySelector('.heritage-title');
  const heritageSection = document.querySelector('.heritage-banner-section');
  if (heritageNumber && heritageSection) {
    gsap.fromTo(
      [heritageNumber, heritageTitle],
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: heritageSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  // Dreams of Luxury 4 pillars reveal
  const dreamPillars = document.querySelectorAll('.dreams-pillar-col');
  const dreamsHeader = document.querySelector('.dreams-header');
  const dreamsGrid = document.querySelector('.dreams-pillars-grid');
  if (dreamPillars.length && dreamsGrid) {
    if (dreamsHeader) {
      gsap.fromTo(
        dreamsHeader,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.dreams-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    }
    gsap.fromTo(
      dreamPillars,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: dreamsGrid,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  // Spotlight section reveal
  const spotlightCard = document.querySelector('.spotlight-card');
  const spotlightHeader = document.querySelector('.spotlight-header-bar');
  if (spotlightCard) {
    if (spotlightHeader) {
      gsap.fromTo(
        spotlightHeader,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.spotlight-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    }
    gsap.fromTo(
      spotlightCard,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: spotlightCard,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }

  // Red Ribbons & Why Choose Us stagger in
  const redRibbons = document.querySelectorAll('.red-ribbon-item');
  const whyHeading = document.querySelector('.why-heading-wrap');
  const whyParas = document.querySelectorAll('.why-body-para');
  const whySection = document.querySelector('.why-choose-section');

  if (whySection) {
    if (whyHeading || whyParas.length) {
      gsap.fromTo(
        [whyHeading, ...whyParas],
        { opacity: 0, x: -35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whySection,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    }

    if (redRibbons.length) {
      gsap.fromTo(
        redRibbons,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.red-ribbon-stack',
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    }
  }
}

/**
 * 2. Spotlight Image Auto-Slider
 */
function initSpotlightSlider() {
  const container = document.querySelector('.spotlight-slider-container');
  if (!container) return;

  const slides = container.querySelectorAll('.spotlight-slide');
  const dots = container.querySelectorAll('.spotlight-dot');
  const prevBtn = container.querySelector('.spotlight-slider-arrow.prev');
  const nextBtn = container.querySelector('.spotlight-slider-arrow.next');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoSlideTimer = null;
  const slideInterval = 4500; // 4.5 seconds auto-advance

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add('active');
    if (dots[currentIndex]) dots[currentIndex].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoSlideTimer = setInterval(nextSlide, slideInterval);
  }

  function stopAutoPlay() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
      if (!isNaN(idx)) {
        goToSlide(idx);
        startAutoPlay();
      }
    });
  });

  // Pause autoplay on mouse hover, resume on leave
  container.addEventListener('mouseenter', stopAutoPlay);
  container.addEventListener('mouseleave', startAutoPlay);

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoPlay();
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 45) {
      nextSlide();
    } else if (touchEndX - touchStartX > 45) {
      prevSlide();
    }
    startAutoPlay();
  }, { passive: true });

  startAutoPlay();
}

/**
 * 3. Spotlight Stats Row Count-Up
 */
function initSpotlightStats() {
  const statValues = document.querySelectorAll('.spotlight-stat-value[data-count]');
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
 * 3. Home Contact & Consultation Form Validation & Feedback
 */
function initHomeContactForm() {
  const form = document.getElementById('homeContactForm');
  if (!form) return;

  const fullName = document.getElementById('homeFullName');
  const phone = document.getElementById('homePhone');
  const email = document.getElementById('homeEmail');
  const submitBtn = document.getElementById('homeSubmitBtn');
  const successBanner = document.getElementById('homeFormSuccess');

  function validateField(input, testFn) {
    const group = input.closest('.form-field-group');
    if (!group) return true;
    const isValid = testFn(input.value.trim());
    if (!isValid) {
      group.classList.add('has-error');
    } else {
      group.classList.remove('has-error');
    }
    return isValid;
  }

  // Clear errors on input
  [fullName, phone, email].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      const group = input.closest('.form-field-group');
      if (group) group.classList.remove('has-error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(fullName, (val) => val.length >= 2);
    const isPhoneValid = validateField(phone, (val) => /^[0-9+\s\-()]{7,15}$/.test(val));
    const isEmailValid = validateField(email, (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));

    if (!isNameValid || !isPhoneValid || !isEmailValid) {
      return;
    }

    // Button loading state
    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span>`;

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;

      if (successBanner) {
        successBanner.style.display = 'flex';
        setTimeout(() => {
          successBanner.style.display = 'none';
        }, 5000);
      }
    }, 900);
  });
}
