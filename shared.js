/* ============================================================
   SHARED UTILITIES
   localStorage-based data store + scroll animations
   ============================================================ */

const DB_KEY = 'symposium_registrations';
const ADMIN_USER = 'rakulkavi4@gmail.com';
const ADMIN_PASS = 'aurcmece';
const REG_FEE = 499;

/* ---------- Data helpers ---------- */
function getRegistrations() {
  return JSON.parse(localStorage.getItem(DB_KEY) || '[]');
}

function saveRegistrations(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}

function addRegistration(reg) {
  const all = getRegistrations();
  all.push(reg);
  saveRegistrations(all);
  return reg;
}

function updatePaymentStatus(regId, status) {
  const all = getRegistrations();
  const idx = all.findIndex(r => r.regId === regId);
  if (idx !== -1) {
    all[idx].paymentStatus = status;
    saveRegistrations(all);
  }
}

function generateRegId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'ELX-';
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

/* ---------- Scroll animations ---------- */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/* ---------- Navbar ---------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
});
