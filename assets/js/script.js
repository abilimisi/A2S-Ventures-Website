(() => {
'use strict';

/*
  ============================================================
  A2S VENTURES PVT. LTD. — WEBSITE CONFIGURATION
  ============================================================

  CONTACT_FORM_ENDPOINT:
  Paste your Formspree endpoint or your own backend API endpoint.

  Example:
  https://formspree.io/f/xxxxxxxx

  Leave it blank during development.

  NEWSLETTER_FORM_ENDPOINT:
  Optional separate endpoint for newsletter subscriptions.
*/
const NEWSLETTER_FORM_ENDPOINT = '';

const navbar = document.getElementById('mainNav');
const backToTop = document.getElementById('backToTop');
const navbarCollapse = document.getElementById('navbarContent');

const prefersReducedMotion =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------
   Navbar + back to top
------------------------------------------------------------ */
const updateScroll = () => {
  const y = window.scrollY;

  navbar?.classList.toggle('scrolled', y > 28);
  backToTop?.classList.toggle('visible', y > 560);
};

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

backToTop?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  });
});

/* ------------------------------------------------------------
   Smooth same-page links
------------------------------------------------------------ */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');

    if (!href || href === '#') return;

    const target = document.querySelector(href);

    if (!target) return;

    event.preventDefault();

    const offset = (navbar?.offsetHeight || 0) + 10;

    window.scrollTo({
      top: Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - offset
      ),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });

    if (
      innerWidth < 1200 &&
      navbarCollapse?.classList.contains('show') &&
      window.bootstrap?.Collapse
    ) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

document.querySelectorAll('.navbar .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (
      innerWidth < 1200 &&
      navbarCollapse?.classList.contains('show') &&
      window.bootstrap?.Collapse
    ) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

/* ------------------------------------------------------------
   Service pre-selection
------------------------------------------------------------ */
const interest = document.getElementById('interest');

if (interest) {
  const requested =
    new URLSearchParams(location.search).get('interest');

  if (requested) {
    const match = [...interest.options].find((option) =>
      option.value.toLowerCase() === requested.toLowerCase() ||
      option.text.toLowerCase() === requested.toLowerCase()
    );

    if (match) {
      interest.value = match.value;
    }
  }
}

/* ------------------------------------------------------------
   Contact form status helper
------------------------------------------------------------ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

const showContactMessage = (title, message, type = 'success') => {
  if (!formSuccess) return;

  const strong = formSuccess.querySelector('strong');
  const span = formSuccess.querySelector('span');

  if (strong && span) {
    strong.textContent = title;
    span.textContent = message;
  } else {
    formSuccess.textContent = `${title} ${message}`;
  }

  formSuccess.classList.remove('is-error', 'is-warning');

  if (type === 'error') {
    formSuccess.classList.add('is-error');
  }

  if (type === 'warning') {
    formSuccess.classList.add('is-warning');
  }

  formSuccess.classList.add('visible');
};

/* ------------------------------------------------------------
   Contact form submission
------------------------------------------------------------ */
contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  event.stopPropagation();

  formSuccess?.classList.remove('visible');

  if (!contactForm.checkValidity()) {
    contactForm.classList.add('was-validated');
    contactForm.querySelector(':invalid')?.focus();
    return;
  }

  contactForm.classList.remove('was-validated');

  const submitButton = contactForm.querySelector('[type="submit"]');
  const originalButtonHTML = submitButton?.innerHTML;

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.innerHTML =
      'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
  }

  try {
    emailjs.init({
      publicKey: "7MqW3jKB-chNAPls-"
    });

    const response = await emailjs.sendForm(
      "service_epoekve",
      "template_1y1t2or",
      contactForm
    );

    console.log('EmailJS response:', response);

    showContactMessage(
      'Requirement sent successfully.',
      'Thank you. A2S Ventures Pvt. Ltd. has received your enquiry and can now follow up with you.'
    );

    contactForm.reset();

  } catch (error) {
    console.error('EmailJS Error:', error);

    showContactMessage(
      'Unable to send your requirement.',
      'Please try again shortly or use the official business contact details on this website.',
      'error'
    );

  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;
    }
  }
});

contactForm?.addEventListener('input', () => {
  formSuccess?.classList.remove('visible');
});

/* ------------------------------------------------------------
   Newsletter
------------------------------------------------------------ */
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMessage = document.getElementById('newsletterMessage');

newsletterForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!newsletterForm.checkValidity()) {
    newsletterForm.reportValidity();
    return;
  }

  if (!NEWSLETTER_FORM_ENDPOINT) {
    if (newsletterMessage) {
      newsletterMessage.textContent =
        'Newsletter connection will be enabled before launch.';
    }
    return;
  }

  try {
    const response = await fetch(NEWSLETTER_FORM_ENDPOINT, {
      method: 'POST',
      body: new FormData(newsletterForm),
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Newsletter subscription failed.');
    }

    if (newsletterMessage) {
      newsletterMessage.textContent =
        'Thank you for subscribing to A2S Ventures updates.';
    }

    newsletterForm.reset();

  } catch (error) {
    console.error(error);

    if (newsletterMessage) {
      newsletterMessage.textContent =
        'Unable to subscribe right now. Please try again later.';
    }
  }
});

/* ------------------------------------------------------------
   Copyright
------------------------------------------------------------ */
const currentYear = document.getElementById('currentYear');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------
   Mobile-safe animation
------------------------------------------------------------ */
if (innerWidth < 768) {
  document
    .querySelectorAll('[data-aos="fade-left"],[data-aos="fade-right"]')
    .forEach((element) => {
      element.setAttribute('data-aos', 'fade-up');
    });
}

if (window.AOS) {
  AOS.init({
    duration: innerWidth < 768 ? 520 : 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: innerWidth < 768 ? 30 : 55,
    disable: prefersReducedMotion
  });
}

})();
