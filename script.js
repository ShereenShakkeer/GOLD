// Product card subtle hover (kept for fine-grained control)
const cards = document.querySelectorAll('.product-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.01)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Theme toggle: persist preference and respect system preference
const themeToggle = document.getElementById('theme-toggle');
const doc = document.documentElement;

function applyTheme(theme) {
  doc.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (theme === 'dark') {
    themeToggle.setAttribute('aria-pressed', 'true');
    themeToggle.textContent = '🌙';
  } else {
    themeToggle.setAttribute('aria-pressed', 'false');
    themeToggle.textContent = '☀️';
  }
}

// Initialize theme from storage or system
(function initTheme(){
  const stored = localStorage.getItem('theme');
  if (stored) return applyTheme(stored);
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
})();

themeToggle.addEventListener('click', () => {
  const current = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});
