const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const markScrolled = () => siteHeader.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', markScrolled, { passive: true });
  markScrolled();
}

// Logo and Home links go to the home page; when already there, glide back to the top instead of reloading.
const onHomePage = /(^|\/)(index\.html)?$/.test(window.location.pathname);
document.querySelectorAll('a[href="index.html"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!onHomePage) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
  });
});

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
    link.closest('details')?.removeAttribute('open');
  });
});

// The Trust Members dropdown also closes on a click elsewhere on the page or on Escape.
const navDropdowns = [...document.querySelectorAll('.nav-dropdown')];
document.addEventListener('click', (event) => {
  navDropdowns.forEach((dropdown) => {
    if (dropdown.open && !dropdown.contains(event.target)) dropdown.removeAttribute('open');
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  navDropdowns.forEach((dropdown) => {
    if (!dropdown.open) return;
    dropdown.removeAttribute('open');
    dropdown.querySelector('summary')?.focus();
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
  const workDots = document.querySelector('.work-dots');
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

  // One dot per slide; the current slide's dot is marked and stays in step with swipes and auto-advance.
  const dotButtons = workSlides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'work-dot';
    const slideTitle = slide.querySelector('h3')?.textContent.trim();
    dot.setAttribute('aria-label', `Slide ${index + 1} of ${workSlides.length}${slideTitle ? `: ${slideTitle}` : ''}`);
    dot.addEventListener('click', () => scrollToWorkSlide(index));
    workDots?.append(dot);
    return dot;
  });

  const markCurrentDot = () => {
    const current = currentWorkSlide();
    dotButtons.forEach((dot, index) => dot.setAttribute('aria-current', String(index === current)));
  };
  workTrack.addEventListener('scroll', markCurrentDot, { passive: true });
  markCurrentDot();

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
