/**
 * VENKAT INFRA - CONTACT US JAVASCRIPT (contact.js)
 * GSAP Animations: Section fade-in-on-scroll,
 * Form Validation, Input error states, Success feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactReveals();
  initContactFormValidation();
});

/**
 * 1. Smooth Fade-In-On-Scroll for Info Cards, Map, and Form
 */
function initContactReveals() {
  const infoCards = document.querySelectorAll('.contact-info-card');
  const mapCard = document.querySelector('.map-wrapper-card');
  const formContainer = document.querySelector('.touch-form-container');

  if (infoCards.length) {
    gsap.fromTo(
      infoCards,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-info-cards-section',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  if (mapCard) {
    gsap.fromTo(
      mapCard,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-form-map-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  if (formContainer) {
    gsap.fromTo(
      formContainer,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-form-map-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}

/**
 * 2. Front-End Form Validation & Feedback Message
 */
function initContactFormValidation() {
  const form = document.getElementById('venkatContactForm');
  const successBanner = document.getElementById('formSuccessBanner');

  if (!form) return;

  const nameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('emailAddress');
  const phoneInput = document.getElementById('phoneNumber');
  const messageInput = document.getElementById('messageText');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[0-9+\s-]{8,15}$/.test(phone.trim());
  };

  const setFieldError = (input, hasError) => {
    const parent = input.closest('.input-block');
    if (!parent) return;
    if (hasError) {
      parent.classList.add('has-error');
    } else {
      parent.classList.remove('has-error');
    }
  };

  [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
    if (input) {
      input.addEventListener('input', () => {
        setFieldError(input, false);
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      setFieldError(nameInput, true);
      isValid = false;
    } else {
      setFieldError(nameInput, false);
    }

    // Validate Email
    if (!validateEmail(emailInput.value.trim())) {
      setFieldError(emailInput, true);
      isValid = false;
    } else {
      setFieldError(emailInput, false);
    }

    // Validate Phone
    if (!validatePhone(phoneInput.value)) {
      setFieldError(phoneInput, true);
      isValid = false;
    } else {
      setFieldError(phoneInput, false);
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      setFieldError(messageInput, true);
      isValid = false;
    } else {
      setFieldError(messageInput, false);
    }

    if (isValid) {
      const submitBtn = form.querySelector('.touch-submit-btn');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<span>Submitting Request...</span>';
      submitBtn.style.pointerEvents = 'none';

      setTimeout(() => {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.style.pointerEvents = 'all';

        if (successBanner) {
          successBanner.classList.add('visible');

          gsap.fromTo(
            successBanner,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
          );

          setTimeout(() => {
            gsap.to(successBanner, {
              opacity: 0,
              y: -10,
              duration: 0.4,
              onComplete: () => successBanner.classList.remove('visible')
            });
          }, 6000);
        }
      }, 900);
    }
  });
}
