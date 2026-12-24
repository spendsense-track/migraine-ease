(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem('migraine-ease-theme');
  } catch (e) {
    saved = null;
  }
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  function currentTheme() {
    var attr = root.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  }

  function updateToggleLabel(btn) {
    if (!btn) return;
    var mode = currentTheme();
    btn.textContent = mode === 'light' ? '☾ Dusk' : '☀ Light';
    btn.setAttribute('aria-label', mode === 'light' ? 'Switch to Dusk theme' : 'Switch to Light theme');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var themeBtn = document.getElementById('themeToggle');
    updateToggleLabel(themeBtn);
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = currentTheme() === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try {
          localStorage.setItem('migraine-ease-theme', next);
        } catch (e) {
          /* ignore storage errors */
        }
        updateToggleLabel(themeBtn);
      });
    }

    var menuBtn = document.getElementById('menuToggle');
    var navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        var isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  });
})();
