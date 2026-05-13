const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('nav-open');
  });
}

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

function filterProjects(category) {
  projectCards.forEach((card) => {
    const categories = card.dataset.category ? card.dataset.category.split(' ') : [];
    const isVisible = category === 'all' || categories.includes(category);

    card.classList.toggle('hidden', !isVisible);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    const filterCategory = button.dataset.filter;
    filterProjects(filterCategory);
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
const lightboxClose = lightbox?.querySelector('.lightbox-close');

function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = caption || alt || 'Project image preview';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  lightboxCaption.textContent = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card img').forEach((image) => {
  image.addEventListener('click', () => {
    const card = image.closest('.project-card');
    const title = card?.querySelector('h3')?.textContent || 'Project';
    const caption = card?.querySelector('.project-tags')?.textContent || title;
    openLightbox(image.getAttribute('src'), image.getAttribute('alt') || title, caption);
  });
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target === lightboxClose) {
    closeLightbox();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('open')) {
    closeLightbox();
  }
});

const contactForm = document.querySelector('form[aria-label="Contact form"]');
const contactFields = contactForm ? Array.from(contactForm.querySelectorAll('input, textarea')) : [];

function getFieldLabel(field) {
  return field.labels?.[0]?.textContent.replace(':', '') || 'This field';
}

function getErrorMessage(field) {
  if (field.validity.valueMissing) {
    return `Please enter ${getFieldLabel(field).toLowerCase()}.`;
  }

  if (field.validity.typeMismatch && field.type === 'email') {
    return 'Please enter a valid email address.';
  }

  return 'Please complete this field before submitting.';
}

function showFieldError(field) {
  const errorElement = field.nextElementSibling;
  if (!errorElement || !errorElement.classList.contains('error-message')) return;

  field.classList.add('invalid-field');
  errorElement.textContent = getErrorMessage(field);
}

function clearFieldError(field) {
  const errorElement = field.nextElementSibling;
  if (!errorElement || !errorElement.classList.contains('error-message')) return;

  field.classList.remove('invalid-field');
  errorElement.textContent = '';
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    let formIsValid = true;

    contactFields.forEach((field) => {
      field.setCustomValidity('');
      clearFieldError(field);

      if (!field.checkValidity()) {
        showFieldError(field);
        formIsValid = false;
      }
    });

    if (!formIsValid) {
      event.preventDefault();
    }
  });

  contactFields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) {
        clearFieldError(field);
      }
    });
  });
}
