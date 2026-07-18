// Enhanced product card interaction with sophisticated hover effects
const cards = document.querySelectorAll('.product-card');

cards.forEach(card => {
  // Mouse enter event with smooth transform
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease';
    card.style.transform = 'translateY(-12px) scale(1.02)';
  });
  
  // Mouse leave event
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
  
  // Mouse move for subtle parallax depth
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * 2;
    const rotateY = (x - 0.5) * -2;
    
    card.style.transition = 'none';
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
  });
  
  // Reset perspective on mouse leave
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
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
