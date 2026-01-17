document.addEventListener('DOMContentLoaded', () => {

  // ===== LOGO SWITCHING =====
  function updateLogos(isDark) {
    document.querySelectorAll('.theme-logo').forEach(img => {
      img.src = isDark ? img.dataset.dark : img.dataset.light;
    });
  }

  // ===== THEME TOGGLE =====
  const toggleHeader = document.getElementById('themeToggleHeader');
  const toggleFooter = document.getElementById('themeToggleFooter');

  // Load saved theme
  const isDark = localStorage.getItem('kavraTheme') === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  updateLogos(isDark);

  // Update toggle UI
  const updateToggles = (isDark) => {
    [toggleHeader, toggleFooter].forEach(toggle => {
      if (toggle) {
        toggle.classList.toggle('is-dark', isDark);
        toggle.setAttribute('aria-checked', isDark);
      }
    });
  };
  updateToggles(isDark);

  // Toggle function
  const toggleTheme = () => {
    const newIsDark = !document.body.classList.contains('dark-theme');
    document.body.classList.toggle('dark-theme', newIsDark);
    localStorage.setItem('kavraTheme', newIsDark ? 'dark' : 'light');
    updateLogos(newIsDark);
    updateToggles(newIsDark);
  };

  // Add event listeners
  [toggleHeader, toggleFooter].forEach(toggle => {
    if (!toggle) return;
    toggle.addEventListener('click', toggleTheme);
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme();
      }
    });
  });

  // ===== MOBILE MENU =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // ===== SCROLL ANIMATIONS =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ===== PRICE SAVINGS =====
  document.querySelectorAll('.price-container').forEach(container => {
    const mrp = parseInt(container.dataset.mrp?.replace(/,/g, ''));
    const offer = parseInt(container.dataset.offer?.replace(/,/g, ''));
    if (isNaN(mrp) || isNaN(offer) || mrp <= offer) return;
    const save = document.createElement('span');
    save.className = 'savings';
    save.textContent = `Save ₹${(mrp - offer).toLocaleString()}`;
    save.style.cssText = `
      display: block;
      margin-top: 6px;
      font-size: 0.85rem;
      color: #27ae60;
      font-weight: 600;
      text-align: center;
    `;
    container.appendChild(save);
  });

  // ===== MODAL =====
  window.closeModal = () => {
    const modal = document.getElementById('buyModal');
    if (modal) modal.style.display = 'none';
  };
});
