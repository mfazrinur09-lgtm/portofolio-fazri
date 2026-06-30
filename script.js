// =============================================
// NAVBAR — scroll shadow & hamburger
// =============================================
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,.4)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// =============================================
// SMOOTH ACTIVE LINK HIGHLIGHT
// =============================================
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.scrollY + 80;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.style.color = '#e2e8f0';
        link.style.setProperty('--after-w', '100%');
      } else {
        link.style.color = '';
      }
    }
  });
}
window.addEventListener('scroll', highlightNav);

// =============================================
// SCROLL REVEAL ANIMATION
// =============================================
const revealEls = document.querySelectorAll(
  '.cert-card, .proj-card, .contact-card, .stat-card, .about-info, .about-stats'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.style.transform.replace('translateY(30px)', 'translateY(0)');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform += ' translateY(30px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// =============================================
// COUNT CARDS FOR STATS
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const certCount = document.querySelectorAll('#certGrid .cert-card').length;
  const projCount = document.querySelectorAll('#projGrid .proj-card').length;
  document.getElementById('certCount').textContent = certCount;
  document.getElementById('projCount').textContent = projCount;
});

// =============================================
// COPY EMAIL TO CLIPBOARD
// =============================================
function copyEmail() {
  const email = 'mfazrinur.09@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    const card  = document.getElementById('emailCard');
    const hint  = document.getElementById('copyHint');
    card.classList.add('copied');
    hint.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
    setTimeout(() => {
      card.classList.remove('copied');
      hint.innerHTML = '<i class="fas fa-copy"></i> Klik untuk copy';
    }, 2000);
  });
}
