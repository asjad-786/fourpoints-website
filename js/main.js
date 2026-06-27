/* ============================================================
   FOUR POINTS BY SHERATON — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     STICKY HEADER
  ---------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ----------------------------------------------------------
     HAMBURGER MENU
  ---------------------------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ----------------------------------------------------------
     HERO SLIDESHOW
  ---------------------------------------------------------- */
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.indicator');
  if (slides.length > 0) {
    let current = 0;
    const goToSlide = (idx) => {
      slides[current].classList.remove('active');
      if (indicators[current]) indicators[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (indicators[current]) indicators[current].classList.add('active');
    };

    indicators.forEach((ind, i) => {
      ind.addEventListener('click', () => goToSlide(i));
    });

    setInterval(() => goToSlide(current + 1), 5500);
  }

  /* ----------------------------------------------------------
     BOOKING WIDGET — set today's date as default
  ---------------------------------------------------------- */
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const fmt = (d) => d.toISOString().split('T')[0];

  const checkIn  = document.getElementById('checkin');
  const checkOut = document.getElementById('checkout');
  if (checkIn)  checkIn.value  = fmt(today);
  if (checkOut) checkOut.value = fmt(tomorrow);
  if (checkIn && checkOut) {
    checkIn.addEventListener('change', () => {
      const minOut = new Date(checkIn.value);
      minOut.setDate(minOut.getDate() + 1);
      checkOut.min   = fmt(minOut);
      if (new Date(checkOut.value) <= new Date(checkIn.value)) {
        checkOut.value = fmt(minOut);
      }
    });
  }

  /* ----------------------------------------------------------
     REVIEWS CAROUSEL
  ---------------------------------------------------------- */
  const track     = document.querySelector('.reviews-track');
  const prevBtn   = document.querySelector('.rev-btn.prev');
  const nextBtn   = document.querySelector('.rev-btn.next');
  if (track) {
    let offset = 0;
    const cards  = track.querySelectorAll('.review-card');
    const step   = () => {
      if (!cards.length) return 0;
      const card = cards[0];
      return card.offsetWidth + parseInt(getComputedStyle(card).marginRight || '0');
    };
    const maxOffset = () => Math.max(0, cards.length - getVisible());
    const getVisible = () => (window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3);

    const slide = (dir) => {
      offset = Math.min(Math.max(0, offset + dir), maxOffset());
      track.style.transform = `translateX(-${offset * step()}px)`;
    };

    if (prevBtn) prevBtn.addEventListener('click', () => slide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => slide(1));
  }

  /* ----------------------------------------------------------
     GALLERY LIGHTBOX
  ---------------------------------------------------------- */
  const lightbox   = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lb-img');
  const lbClose    = document.getElementById('lb-close');
  const lbPrev     = document.getElementById('lb-prev');
  const lbNext     = document.getElementById('lb-next');
  let galleryImages = [];
  let lbCurrent    = 0;

  const openLightbox = (idx) => {
    if (!lightbox || !lbImg) return;
    lbCurrent = idx;
    lbImg.src = galleryImages[lbCurrent];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const lbNav = (dir) => {
    lbCurrent = (lbCurrent + dir + galleryImages.length) % galleryImages.length;
    lbImg.src = galleryImages[lbCurrent];
  };

  document.querySelectorAll('.gallery-item, .gallery-full-item').forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) galleryImages.push(img.src);
    item.addEventListener('click', () => openLightbox(i));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', () => lbNav(-1));
  if (lbNext)  lbNext.addEventListener('click', () => lbNav(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  });

  /* ----------------------------------------------------------
     GALLERY FILTER TABS
  ---------------------------------------------------------- */
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('.filter-tabs').querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ----------------------------------------------------------
     SCROLL ANIMATIONS (IntersectionObserver)
  ---------------------------------------------------------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up, .fade-in').forEach(el => observer.observe(el));

  /* ----------------------------------------------------------
     BACK TO TOP
  ---------------------------------------------------------- */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('show', window.scrollY > 500);
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ----------------------------------------------------------
     ACTIVE NAV LINK
  ---------------------------------------------------------- */
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(link => {
    if (link.getAttribute('href') === current) link.classList.add('active');
  });

  /* ----------------------------------------------------------
     CONTACT FORM — prevent default (demo)
  ---------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const orig = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.style.background = '#2a7a4b';
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 3000);
    });
  }

  /* ----------------------------------------------------------
     SMOOTH SCROLL for anchor links
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
