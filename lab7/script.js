// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Automatic slideshow with manual controls
const slides = Array.from(document.querySelectorAll('.slide'));
const slideCount = document.getElementById('slideCount');
let currentSlide = 0;
function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
  slideCount.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}
document.getElementById('nextSlide').addEventListener('click', () => showSlide(currentSlide + 1));
document.getElementById('prevSlide').addEventListener('click', () => showSlide(currentSlide - 1));
let slideshowTimer = setInterval(() => showSlide(currentSlide + 1), 4000);
document.querySelector('.slideshow').addEventListener('mouseenter', () => clearInterval(slideshowTimer));
document.querySelector('.slideshow').addEventListener('mouseleave', () => {
  clearInterval(slideshowTimer);
  slideshowTimer = setInterval(() => showSlide(currentSlide + 1), 4000);
});

// Progress bar interaction: increase each skill by 5 percentage points
const progressButton = document.getElementById('progressButton');
const progressBars = Array.from(document.querySelectorAll('.progress-fill'));
const progressMessage = document.getElementById('progressMessage');
let progressStep = 0;
progressButton.addEventListener('click', () => {
  progressStep++;
  progressBars.forEach(bar => {
    const current = Number.parseInt(bar.style.width, 10);
    bar.style.width = `${Math.min(current + 5, 100)}%`;
    bar.parentElement.previousElementSibling.lastElementChild.textContent = `${Math.min(current + 5, 100)}%`;
  });
  progressMessage.textContent = progressBars.every(bar => Number.parseInt(bar.style.width, 10) >= 100)
    ? 'Excellent! All sample skill indicators have reached 100%.'
    : `Progress updated — ${progressStep} improvement${progressStep === 1 ? '' : 's'} made. Keep going!`;
});

// Collapsible FAQ sections
 document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    button.closest('.faq-item').classList.toggle('open', !isExpanded);
  });
});

// Front-end contact form demonstration (no server is connected)
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById('formFeedback').textContent = 'Thank you! Your message has been validated. Connect a backend to receive submissions.';
  form.reset();
});
