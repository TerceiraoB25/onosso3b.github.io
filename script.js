// Scroll reveal - Animações suaves ao rolar a página
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.dataset.transform || 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.photo-slot, .padrinho-card, .info-card, .timeline-item, .trote-card, .bonfire-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  el.dataset.transform = el.style.transform || 'translateY(0)';
  el.style.transform = 'translateY(20px)';
  observer.observe(el);
});

// Bandeirinhas dinâmicas para a seção de São João
function createBunting(selector, count = 24) {
  const containers = document.querySelectorAll(selector);
  containers.forEach(c => {
    for (let i = 0; i < count; i++) {
      const f = document.createElement('div');
      f.className = 'flag';
      f.style.animationDelay = (i * 0.15) + 's';
      c.appendChild(f);
    }
  });
}
createBunting('.bunting');

// Coraçõezinhos flutuantes na seção de padrinhos
function spawnHearts() {
  const container = document.getElementById('hearts-container');
  if (!container) return;
  const hearts = ['❤️', '💙', '💕', '🍄'];
  setInterval(() => {
    const h = document.createElement('span');
    h.className = 'heart-float';
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.bottom = '0';
    h.style.animationDuration = (6 + Math.random() * 5) + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 11000);
  }, 800);
}
spawnHearts();1