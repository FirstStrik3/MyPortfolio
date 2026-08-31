/* ==========================================================================
   MAIN JAVASCRIPT - PORTFOLIO WEBSITE
   Handles typing effect, section navigation, mobile aside toggling,
   portfolio filtering, project lightbox modal, and interactive contact form.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Dynamic Typewriter Effect
  // ------------------------------------------------------------------------
  const typingElement = document.querySelector('.typing');
  const wordsToType = [
    'Unity 3D Developer',
    'Game Developer',
    'AR / VR Developer',
    'Python & AI Engineer',
    'Software Developer'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    if (!typingElement) return;

    const currentWord = wordsToType[wordIndex];

    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 110;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % wordsToType.length;
      typeSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // ------------------------------------------------------------------------
  // 2. Section Navigation & Tab Switching
  // ------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.aside .nav li a');
  const sections = document.querySelectorAll('.main-content .section');
  const navToggler = document.querySelector('.nav-toggler');
  const aside = document.querySelector('.aside');

  function showSection(targetId) {
    // Remove active and show classes from all sections
    sections.forEach(section => {
      section.classList.remove('active-section');
      section.classList.add('hidden-section');
    });

    // Show target section
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.classList.remove('hidden-section');
      targetSection.classList.add('active-section');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active state in nav
    navLinks.forEach(link => {
      if (link.getAttribute('href') === targetId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update URL hash without jumping
    if (history.pushState) {
      history.pushState(null, null, targetId);
    } else {
      window.location.hash = targetId;
    }
  }

  // Handle Aside Nav Links
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('href');
      showSection(target);

      // Close mobile menu if open
      if (aside && aside.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // Handle in-page navigation buttons (e.g., "Hire Me", "More About Me")
  document.querySelectorAll('a[data-section-target]').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('data-section-target');
      showSection(target);
    });
  });

  // Handle initial page load with hash
  if (window.location.hash) {
    const initialSection = document.querySelector(window.location.hash);
    if (initialSection) {
      showSection(window.location.hash);
    }
  }

  // ------------------------------------------------------------------------
  // 3. Mobile Navigation Toggler
  // ------------------------------------------------------------------------
  function toggleMobileNav() {
    if (aside && navToggler) {
      aside.classList.toggle('open');
      navToggler.classList.toggle('open');
    }
  }

  if (navToggler) {
    navToggler.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileNav();
    });
  }

  // Close aside when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 992 && aside && aside.classList.contains('open')) {
      if (!aside.contains(e.target) && !navToggler.contains(e.target)) {
        toggleMobileNav();
      }
    }
  });

  // ------------------------------------------------------------------------
  // 4. Portfolio Filter System
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.portfolio-filter .filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hide');
          card.style.animation = 'fadeInSection 0.4s ease forwards';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 5. Project Lightbox Modal
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDescription = document.getElementById('modalDescription');
  const modalTechTags = document.getElementById('modalTechTags');
  const modalDemoBtn = document.getElementById('modalDemoBtn');
  const modalGithubBtn = document.getElementById('modalGithubBtn');

  // Trigger modal on preview button click
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const card = this.closest('.project-card');
      if (!card) return;

      const title = card.querySelector('h4') ? card.querySelector('h4').innerText : 'Project Details';
      const category = card.querySelector('.project-category-badge') ? card.querySelector('.project-category-badge').innerText : 'Featured';
      const description = card.querySelector('p') ? card.querySelector('p').innerText : '';
      const imgSrc = card.querySelector('.project-img img') ? card.querySelector('.project-img img').src : '';
      const tags = Array.from(card.querySelectorAll('.tech-tags span')).map(t => t.innerText);
      const demoUrl = card.querySelector('.demo-link') ? card.querySelector('.demo-link').getAttribute('href') : '#';
      const githubLinkEl = card.querySelector('.github-link');
      const githubUrl = githubLinkEl ? githubLinkEl.getAttribute('href') : null;

      if (modalTitle) modalTitle.innerText = title;
      if (modalCategory) modalCategory.innerText = category;
      if (modalDescription) modalDescription.innerText = description;
      if (modalImg) modalImg.src = imgSrc;

      if (modalTechTags) {
        modalTechTags.innerHTML = tags.map(tag => `<span>${tag}</span>`).join('');
      }

      if (modalDemoBtn) {
        if (demoUrl && demoUrl !== '#') {
          modalDemoBtn.setAttribute('href', demoUrl);
          modalDemoBtn.style.display = 'inline-flex';
        } else {
          modalDemoBtn.style.display = 'none';
        }
      }

      if (modalGithubBtn) {
        if (githubUrl && githubUrl !== '#' && !githubUrl.includes('javascript:')) {
          modalGithubBtn.setAttribute('href', githubUrl);
          modalGithubBtn.style.display = 'inline-flex';
        } else {
          modalGithubBtn.style.display = 'none';
        }
      }

      if (projectModal) {
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    if (projectModal) {
      projectModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ------------------------------------------------------------------------
  // 6. Toast Notification Helper
  // ------------------------------------------------------------------------
  const toastNotification = document.getElementById('toastNotification');
  let toastTimeout;

  function showToast(title, message, iconClass = 'fas fa-check-circle') {
    if (!toastNotification) return;

    const icon = toastNotification.querySelector('i');
    const titleEl = toastNotification.querySelector('.toast-msg h5');
    const msgEl = toastNotification.querySelector('.toast-msg p');

    if (icon) icon.className = iconClass;
    if (titleEl) titleEl.innerText = title;
    if (msgEl) msgEl.innerText = message;

    toastNotification.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 4500);
  }

  // ------------------------------------------------------------------------
  // 7. Resume Download Interactivity
  // ------------------------------------------------------------------------
  const resumeDownloadBtns = document.querySelectorAll('.resume-download-btn');
  resumeDownloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Downloading Resume', 'Your resume file download has started.', 'fas fa-file-pdf');
    });
  });

  // ------------------------------------------------------------------------
  // 8. Contact Form Handling
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      // Basic Validation
      if (!name || !email || !subject || !message) {
        if (formFeedback) {
          formFeedback.textContent = 'Please fill out all required fields.';
          formFeedback.className = 'form-feedback error';
        }
        showToast('Incomplete Form', 'Please complete all fields before sending.', 'fas fa-exclamation-triangle');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        if (formFeedback) {
          formFeedback.textContent = 'Please enter a valid email address.';
          formFeedback.className = 'form-feedback error';
        }
        showToast('Invalid Email', 'Please check your email address format.', 'fas fa-exclamation-triangle');
        return;
      }

      // Simulate Successful Submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        if (formFeedback) {
          formFeedback.textContent = 'Thank you! Your message has been sent successfully.';
          formFeedback.className = 'form-feedback success';
        }

        showToast('Message Sent!', `Thank you ${name}, I will respond to you soon.`, 'fas fa-paper-plane');
        contactForm.reset();

        setTimeout(() => {
          if (formFeedback) formFeedback.style.display = 'none';
        }, 6000);
      }, 1000);
    });
  }
});
