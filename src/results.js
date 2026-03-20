export function renderResultsPage(data) {
  const { name, pet, categories, longevityScore, scoreLabel, scoreClass, totalFindings, costRange } = data;
  const circumference = 2 * Math.PI * 54;

  const catEntries = Object.entries(categories);
  const catsWithFindings = catEntries.filter(([, c]) => c.findings.length > 0);

  let yearsAtStake, dreamYears;
  if (longevityScore >= 85) { yearsAtStake = null; dreamYears = null; }
  else if (longevityScore >= 65) { yearsAtStake = '1–2'; dreamYears = '1–2+'; }
  else if (longevityScore >= 40) { yearsAtStake = '2–3'; dreamYears = '2–3'; }
  else { yearsAtStake = '3–4+'; dreamYears = '3–4+'; }

  const topIssues = catsWithFindings.slice(0, 3).map(([, c]) => c.label.toLowerCase());
  const issueText = topIssues.length > 1
    ? topIssues.slice(0, -1).join(', ') + ' and ' + topIssues[topIssues.length - 1]
    : topIssues[0] || 'preventable care gaps';

  function getImpactLine(key, cat) {
    if (cat.catScore >= 85) return 'On track — no concerns detected';
    const lines = {
      dental: {
        'at-risk': 'Active gum disease — bacteria spreading to heart, kidneys & liver',
        'attention': 'Buildup forming — linked to organ stress if left untreated',
        'good': 'Minor dental gaps — easy to close with a simple routine',
      },
      mobility: {
        'at-risk': 'Joint deterioration detected — reducing comfortable, active years',
        'attention': 'Overgrown nails creating chronic joint stress with every step',
        'good': 'Small posture improvements possible with regular nail care',
      },
      parasites: {
        'at-risk': 'Critical protection gaps — exposed to life-shortening parasites',
        'attention': 'Inconsistent coverage — dangerous vulnerability windows',
        'good': 'Nearly there — small consistency gaps to close',
      },
      vetcare: {
        'at-risk': 'Significantly overdue — missing the early detection that extends lives',
        'attention': 'Gaps in professional oversight — conditions developing undetected',
        'good': 'Vaccination or check-up timing could be tighter',
      },
      signals: {
        'at-risk': 'Multiple warning signs — underlying health changes likely',
        'attention': 'Behavioral changes that warrant professional attention',
        'good': 'A few signals worth monitoring at the next vet visit',
      },
    };
    return lines[key]?.[cat.status] || 'Room for improvement';
  }

  const isExcellent = longevityScore >= 85;

  const heroEmotional = isExcellent
    ? `<p class="score-pain fade-up fade-up-d2">Great news — ${name} is in <strong>excellent shape</strong>. You're clearly doing the important things right.</p>
       <p class="score-dream fade-up fade-up-d3">Lock in this trajectory and ensure nothing slips — so ${name} stays protected for years to come.</p>`
    : `<p class="score-pain fade-up fade-up-d2">Research suggests preventable gaps like ${issueText} can cost pets up to <strong>${yearsAtStake} healthy years</strong>. ${name} has real room for improvement.</p>
       <p class="score-dream fade-up fade-up-d3">The good news? These are exactly the kinds of gaps that respond to consistent care.<br>With the right system, you can give ${name} <strong>more healthy years</strong> — starting today.</p>`;

  return `
  <!-- HERO: SCORE REVEAL -->
  <section class="score-reveal score-bg-${scoreClass}">
    <div class="container text-center">
      <div class="score-eyebrow fade-up">PET LONGEVITY SCORE</div>

      <div class="score-gauge fade-up">
        <svg viewBox="0 0 120 120">
          <circle class="score-gauge-bg" cx="60" cy="60" r="54" />
          <circle class="score-gauge-fill ${scoreClass}" cx="60" cy="60" r="54"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${circumference}"
            transform="rotate(-90 60 60)" />
        </svg>
        <div class="score-gauge-text">
          <div class="score-number ${scoreClass}">${longevityScore}</div>
          <div class="score-out-of">/ 100</div>
        </div>
      </div>

      <div class="score-badge ${scoreClass} fade-up fade-up-d1">${scoreLabel}</div>
      ${heroEmotional}

      <a class="scroll-hint fade-up fade-up-d4" data-action="scroll-to" data-target="#breakdown">
        ${isExcellent ? `See ${name}'s Full Report` : `See What's Affecting ${name}'s Score`} ↓
      </a>
    </div>
  </section>

  <!-- PERSONALIZED BREAKDOWN -->
  <section class="breakdown-section" id="breakdown">
    <div class="container">
      <h2 class="breakdown-heading reveal">Here's What We Found</h2>

      <div class="breakdown-list">
        ${catEntries.map(([key, cat]) => `
          <div class="breakdown-item reveal">
            <div class="bd-header">
              <span class="bd-icon">${cat.icon}</span>
              <span class="bd-name">${cat.label}</span>
              <span class="bd-score sc-${cat.status}">${cat.catScore}/100</span>
            </div>
            <div class="bd-bar">
              <div class="bd-fill sc-${cat.status}" style="--w:${cat.catScore}%"></div>
            </div>
            <p class="bd-impact">→ ${getImpactLine(key, cat)}</p>
          </div>
        `).join('')}
      </div>

      ${totalFindings > 0 ? `
      <div class="breakdown-hope reveal">
        <strong>The good news?</strong> Most of these issues are preventable with consistent care — and the right system makes it simple.
      </div>` : `
      <div class="breakdown-hope reveal">
        ${name}'s care is strong. <strong>The VitaPet system ensures it stays that way</strong> — so nothing slips through the cracks.
      </div>`}

      <div class="text-center reveal" style="margin-top:28px">
        <a class="scroll-hint" data-action="scroll-to" data-target="#offer-section">
          ${totalFindings > 0 ? 'See Your Complete Longevity System' : 'See How to Lock This In'} →
        </a>
      </div>

      <p class="research-foot reveal">Based on veterinary research including the Banfield State of Pet Health Report and AAHA guidelines. This is an educational tool — not a veterinary diagnosis.</p>
    </div>
  </section>
  `;
}
