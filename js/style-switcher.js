/* ==========================================================================
   STYLE SWITCHER & THEME CONTROLLER
   Allows switching between Light/Dark mode and 6 accent colors.
   Saves preferences in localStorage for seamless persistence.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const styleSwitcherToggle = document.querySelector('.style-switcher-toggler');
  const styleSwitcher = document.querySelector('.style-switcher');
  const themeModeBtn = document.querySelector('.theme-mode-btn');
  const themeIcon = themeModeBtn ? themeModeBtn.querySelector('i') : null;
  const themeText = themeModeBtn ? themeModeBtn.querySelector('span') : null;
  const colorSpans = document.querySelectorAll('.style-switcher .colors-list span');
  const skinStyleLink = document.getElementById('skin-style');

  // 1. Toggle Style Switcher Panel open/close
  if (styleSwitcherToggle && styleSwitcher) {
    styleSwitcherToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      styleSwitcher.classList.toggle('open');
    });

    // Close switcher when clicking outside or scrolling
    document.addEventListener('click', (e) => {
      if (!styleSwitcher.contains(e.target) && !styleSwitcherToggle.contains(e.target)) {
        styleSwitcher.classList.remove('open');
      }
    });

    window.addEventListener('scroll', () => {
      if (styleSwitcher.classList.contains('open')) {
        styleSwitcher.classList.remove('open');
      }
    });
  }

  // 2. Accent Color Switcher Functionality
  function setActiveStyle(colorClass) {
    if (skinStyleLink) {
      skinStyleLink.href = `css/skins/${colorClass}.css`;
      localStorage.setItem('portfolio-theme-color', colorClass);
    }

    // Update active ring on palette swatch
    colorSpans.forEach(span => {
      if (span.classList.contains(colorClass)) {
        span.classList.add('active');
      } else {
        span.classList.remove('active');
      }
    });
  }

  // Color Swatch Click Event Handlers
  colorSpans.forEach(span => {
    span.addEventListener('click', () => {
      const selectedColor = span.getAttribute('data-color') || span.className.split(' ')[0];
      setActiveStyle(selectedColor);
    });
  });

  // Load Saved Color Theme from LocalStorage
  const savedColor = localStorage.getItem('portfolio-theme-color');
  if (savedColor) {
    setActiveStyle(savedColor);
  } else {
    // Default to color-1
    setActiveStyle('color-1');
  }

  // 3. Dark / Light Mode Switcher
  function updateThemeUI(isDark) {
    if (isDark) {
      document.body.classList.add('dark');
      if (themeIcon) {
        themeIcon.className = 'fas fa-sun';
      }
      if (themeText) {
        themeText.textContent = 'Light Mode';
      }
    } else {
      document.body.classList.remove('dark');
      if (themeIcon) {
        themeIcon.className = 'fas fa-moon';
      }
      if (themeText) {
        themeText.textContent = 'Dark Mode';
      }
    }
  }

  if (themeModeBtn) {
    themeModeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('portfolio-dark-mode', isDark ? 'enabled' : 'disabled');
      updateThemeUI(isDark);
    });
  }

  // Load Saved Theme Mode from LocalStorage (Default to Dark Mode for sleek modern aesthetic)
  const savedTheme = localStorage.getItem('portfolio-dark-mode');
  if (savedTheme === 'disabled') {
    updateThemeUI(false);
  } else {
    // Default to dark mode
    updateThemeUI(true);
  }
});
