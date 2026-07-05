(function () {
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  console.log("GSAP carregou!");

  const processVideo = document.querySelector(".process__video-el");

  console.log(processVideo);

  if (!processVideo) return;

  processVideo.load();
  processVideo.pause();
  processVideo.muted = true;

  processVideo.addEventListener("loadedmetadata", () => {

    console.log("METADATA OK");
    console.log("Duração:", processVideo.duration);

    gsap.timeline({
      scrollTrigger: {
        trigger: "#processo",
        start: "top top",
        end: "+=3000",
        pin: true,
        scrub: true,
        anticipatePin: 1,

        onEnter: () => console.log("Entrou"),
        onUpdate: self => console.log(self.progress)
      }
    })

    .to(processVideo, {
      currentTime: processVideo.duration,
      ease: "none"
    })

    .from(".process__step", {
      opacity: 0,
      y: 120,
      stagger: 0.35
    }, 0);

  });

})();
  
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.header__nav-link');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const revealElements = document.querySelectorAll('.reveal');

  /* ── Header scroll state ── */
  function updateHeader() {
    if (window.scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ── Mobile navigation ── */
  function toggleNav(forceClose) {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    const shouldOpen = forceClose === true ? false : !isOpen;

    navToggle.setAttribute('aria-expanded', shouldOpen);
    navMenu.classList.toggle('header__nav--open', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', () => toggleNav());

  navLinks.forEach((link) => {
    link.addEventListener('click', () => toggleNav(true));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      toggleNav(true);
    }
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'header__nav-link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ── Scroll reveal ── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ── Contact form ── */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      let valid = true;

      contactForm.querySelectorAll('.form__input').forEach((input) => {
        input.classList.remove('form__input--error');
      });

      if (!name) {
        contactForm.name.classList.add('form__input--error');
        valid = false;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        contactForm.email.classList.add('form__input--error');
        valid = false;
      }

      if (!message) {
        contactForm.message.classList.add('form__input--error');
        valid = false;
      }

      if (!valid) {
        formFeedback.textContent = 'Por favor, preencha os campos obrigatórios.';
        formFeedback.className = 'form__feedback form__feedback--error';
        return;
      }

      formFeedback.textContent = 'Mensagem enviada com sucesso. Entraremos em contato em breve.';
      formFeedback.className = 'form__feedback form__feedback--success';
      contactForm.reset();

      setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = 'form__feedback';
      }, 5000);
    });
  }

  /* ── Pause videos when out of viewport (performance) ── */
  const videos = document.querySelectorAll("video");

const videoObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      const video = entry.target;

      // NÃO controla o vídeo do processo.
      if (video.classList.contains("process__video-el")) return;

      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }

    });

  },
  {
    threshold: 0.25
  }
);

videos.forEach(video => videoObserver.observe(video));

  /* ── Smooth anchor offset for fixed header ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const offset =
        parseInt(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--header-height'),
          10
        ) || 80;

      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth',
      });
    });
  });


