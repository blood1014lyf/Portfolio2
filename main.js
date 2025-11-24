// === STARFIELD (Canvas) ===
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let mouseX = 0, mouseY = 0;
let isMobile = window.innerWidth <= 768;
const starCount = isMobile ? 80 : 150;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  isMobile = window.innerWidth <= 768;
  initStars();
}

function initStars() {
  stars = [];
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.05 + 0.01,
      parallax: Math.random() * 0.8 + 0.2,
      opacity: Math.random() * 0.8 + 0.2
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(star => {
    const x = star.x + (mouseX * 0.005) * (1 - star.parallax);
    const y = star.y + (mouseY * 0.005) * (1 - star.parallax);

    ctx.beginPath();
    ctx.arc(x, y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.shadowColor = '#ff2d95';
    ctx.shadowBlur = isMobile ? 2 : 3;
    ctx.fill();
    ctx.shadowBlur = 0;

    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(drawStars);
}

window.addEventListener('mousemove', e => {
  mouseX = e.clientX - canvas.width / 2;
  mouseY = e.clientY - canvas.height / 2;
});
window.addEventListener('scroll', () => {
  mouseX = window.scrollX * 0.1;
  mouseY = window.scrollY * 0.1;
});

// === FADE-IN (IntersectionObserver) ===
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -100px 0px" };
const appearOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// === CLICK GLOW ===
function addGlowEffect(el) {
  el.addEventListener('click', function() {
    this.classList.add('glow');
    setTimeout(() => this.classList.remove('glow'), 400);
  });
}
document.querySelectorAll('.btn, .icon-btn, .project-card, .contact-tile').forEach(addGlowEffect);

// === PULSE ICONS ===
document.querySelectorAll('.icon-btn').forEach(btn => btn.classList.add('pulse'));

// === FOOTER YEAR ===
document.getElementById('year').textContent = new Date().getFullYear();

// === KEYBOARD ACCESSIBILITY ===
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// === INIT ===
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawStars();