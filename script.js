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
  const workCarousel = document.querySelector('.work-carousel');
  let autoAdvanceTimer;

  const currentWorkSlide = () => Math.min(
    workSlides.length - 1,
    Math.max(0, Math.round(workTrack.scrollLeft / workTrack.clientWidth))
  );

  const scrollToWorkSlide = (slideIndex) => {
    const wrappedIndex = (slideIndex + workSlides.length) % workSlides.length;
    workTrack.scrollTo({ left: wrappedIndex * workTrack.clientWidth, behavior: 'smooth' });
  };

  previousWorkButton.addEventListener('click', () => {
    scrollToWorkSlide(currentWorkSlide() - 1);
  });
  nextWorkButton.addEventListener('click', () => {
    scrollToWorkSlide(currentWorkSlide() + 1);
  });

  const workVideos = [...workTrack.querySelectorAll('video')];
  const isVideoPlaying = () => workVideos.some((video) => !video.paused && !video.ended);

  const pauseAutoAdvance = () => window.clearInterval(autoAdvanceTimer);
  const startAutoAdvance = () => {
    pauseAutoAdvance();
    if (!isVideoPlaying() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !workCarousel.matches(':hover') && !workCarousel.contains(document.activeElement)) {
      autoAdvanceTimer = window.setInterval(() => {
        scrollToWorkSlide(currentWorkSlide() + 1);
      }, 3000);
    }
  };

  workCarousel.addEventListener('mouseenter', pauseAutoAdvance);
  workCarousel.addEventListener('mouseleave', startAutoAdvance);
  workCarousel.addEventListener('focusin', pauseAutoAdvance);
  workCarousel.addEventListener('focusout', (event) => {
    if (!workCarousel.contains(event.relatedTarget)) startAutoAdvance();
  });
  workCarousel.addEventListener('pointerdown', pauseAutoAdvance);
  workCarousel.addEventListener('pointerup', startAutoAdvance);

  // Hold the carousel still while a video plays, and stop a video once its slide scrolls away.
  workVideos.forEach((video) => {
    video.addEventListener('play', pauseAutoAdvance);
    video.addEventListener('pause', startAutoAdvance);
    video.addEventListener('ended', startAutoAdvance);
  });
  if ('IntersectionObserver' in window) {
    const videoVisibility = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
      });
    }, { root: workTrack, threshold: 0.5 });
    workVideos.forEach((video) => videoVisibility.observe(video));
  }

  startAutoAdvance();
}
