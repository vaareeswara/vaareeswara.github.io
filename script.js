const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  });
});

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.innerHTML = 'Message received <span>✓</span>';
    button.disabled = true;
    form.reset();
  });
}

const workTrack = document.querySelector('.work-track');
if (workTrack) {
  const workSlides = [...workTrack.querySelectorAll('.work-slide')];
  const previousWorkButton = document.querySelector('[data-work-prev]');
  const nextWorkButton = document.querySelector('[data-work-next]');

  const currentWorkSlide = () => Math.min(
    workSlides.length - 1,
    Math.max(0, Math.round(workTrack.scrollLeft / workTrack.clientWidth))
  );

  const updateWorkButtons = () => {
    const activeSlide = currentWorkSlide();
    previousWorkButton.disabled = activeSlide === 0;
    nextWorkButton.disabled = activeSlide === workSlides.length - 1;
  };

  const scrollToWorkSlide = (slideIndex) => {
    workTrack.scrollTo({ left: slideIndex * workTrack.clientWidth, behavior: 'smooth' });
  };

  previousWorkButton.addEventListener('click', () => {
    scrollToWorkSlide(currentWorkSlide() - 1);
  });
  nextWorkButton.addEventListener('click', () => {
    scrollToWorkSlide(currentWorkSlide() + 1);
  });
  workTrack.addEventListener('scroll', () => window.requestAnimationFrame(updateWorkButtons));
  window.addEventListener('resize', updateWorkButtons);
  updateWorkButtons();
}
