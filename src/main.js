import './style.css';
import { renderLanding } from './landing.js';
import { initQuiz } from './quiz.js';
import { renderResultsPage } from './results.js';
import { renderOfferSection } from './offer.js';

const app = document.getElementById('app');

const NAV_HTML = `
<nav class="nav">
  <div class="nav-brand">
    <div class="nav-logo">V</div>
    VitaPet
  </div>
</nav>`;

function navWithTag(tag) {
  return `
  <nav class="nav">
    <div class="nav-brand">
      <div class="nav-logo">V</div>
      VitaPet
      <span class="nav-tag">${tag}</span>
    </div>
  </nav>`;
}

export function showPage(pageId, data) {
  app.innerHTML = '';
  window.scrollTo({ top: 0, behavior: 'instant' });

  switch (pageId) {
    case 'landing':
      app.innerHTML = `<div class="page active" id="p-landing">${NAV_HTML}${renderLanding()}</div>`;
      initLandingListeners();
      initRevealObserver();
      break;

    case 'quiz':
      app.innerHTML = `<div class="page active" id="p-quiz">${navWithTag('Pet Longevity Score')}<div class="quiz-outer"><div class="quiz-card" id="quiz-root"></div></div></div>`;
      initQuiz(document.getElementById('quiz-root'));
      break;

    case 'results':
      app.innerHTML = `
        <div class="page active results-page" id="p-results">
          ${navWithTag('Your Longevity Score')}
          ${renderResultsPage(data)}
          ${renderOfferSection(data)}
          <footer class="site-footer">
            <p>&copy; 2026 VitaPet — More Healthy Years. All rights reserved.</p>
            <p class="footer-disclaimer">The Pet Longevity Score is an educational tool and does not constitute veterinary advice. Always consult a licensed veterinarian for your pet's health decisions.</p>
          </footer>
        </div>`;
      initResultsListeners();
      initRevealObserver();
      animateScoreGauge(data);
      break;
  }
}

function initLandingListeners() {
  document.querySelectorAll('[data-action="start-quiz"]').forEach(btn => {
    btn.addEventListener('click', () => showPage('quiz'));
  });
}

function initResultsListeners() {
  document.querySelectorAll('[data-action="scroll-to"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(el.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('open'));
  });

  document.querySelectorAll('[data-action="claim"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const petName = btn.dataset.name || 'your pet';
      const plan = btn.dataset.plan === 'annual' ? 'Annual — €290/year + Partner Vault Box' : 'Monthly — €29/month';
      alert(`Checkout for ${petName}\nPlan: ${plan}\n\nConnect this to your payment processor (e.g. Stripe) in production.`);
    });
  });
}

function animateScoreGauge(data) {
  const gaugeEl = document.querySelector('.score-gauge-fill');
  if (!gaugeEl) return;
  const circumference = 2 * Math.PI * 54;
  const percent = data.longevityScore / 100;
  const offset = circumference * (1 - percent);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      gaugeEl.style.strokeDashoffset = offset;
    });
  });
}

function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

showPage('landing');
