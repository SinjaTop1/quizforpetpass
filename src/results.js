export function renderResultsPage(data) {
  const {
    name,
    pet,
    categories,
    longevityScore,
    scoreLabel,
    scoreClass,
    totalFindings,
  } = data;
  const circumference = 2 * Math.PI * 54;

  const catEntries = Object.entries(categories);
  const catsWithFindings = catEntries.filter(([, c]) => c.findings.length > 0);

  let yearsAtStake;
  if (longevityScore >= 85) yearsAtStake = null;
  else if (longevityScore >= 68) yearsAtStake = '1–2';
  else if (longevityScore >= 45) yearsAtStake = '2–3';
  else yearsAtStake = '3–4+';

  const topAreas = catsWithFindings.slice(0, 3).map(([, c]) => c.label.toLowerCase());
  const areaText = topAreas.length > 1
    ? `${topAreas.slice(0, -1).join(', ')} and ${topAreas[topAreas.length - 1]}`
    : topAreas[0] || 'some preventable gaps';

  function getImpactLine(key, cat) {
    if (cat.catScore >= 85) return 'Looking good — keep the habit going';
    const lines = {
      oral: {
        'at-risk': 'Gum-line changes worth getting a professional look at soon',
        attention: 'Early signs of oral inflammation — easy to address with a plan',
        good: 'Minor oral gaps — a routine check can confirm you\'re on track',
      },
      movement: {
        'at-risk': 'Gait or rest-surface gaps that may be adding quiet joint stress',
        attention: 'Nails, stride, or bedding — at least one thing to tighten up',
        good: 'Small recovery or posture tweaks could still help',
      },
      metabolic: {
        'at-risk': 'Body condition worth reviewing with your vet',
        attention: 'Weight trend worth confirming with a body-condition assessment',
        good: 'Close to ideal — minor feeding adjustments could help',
      },
      protection: {
        'at-risk': 'Long unprotected windows — continuity is the fix',
        attention: 'Some missed months — tighten the monthly rhythm',
        good: 'Nearly consistent — close the last occasional gaps',
      },
      activity: {
        'at-risk': `Daily movement or enrichment likely below what ${name} needs`,
        attention: 'Inconsistent weeks — build a repeatable 20-minute daily habit',
        good: 'Almost there — make the good weeks the default',
      },
      home: {
        'at-risk': 'Environment or water habits have room for easy improvements',
        attention: 'A few small swaps could reduce unnecessary long-term load',
        good: 'Thoughtful already — a couple of tweaks could help',
      },
      proactive: {
        'at-risk': 'No recent professional dental or gait baseline this year',
        attention: 'Worth clarifying when the last screening happened',
        good: 'One more layer of professional screening could close the gap',
      },
    };
    return lines[key]?.[cat.status] || 'Room for improvement';
  }

  const isExcellent = longevityScore >= 85;

  const heroEmotional = isExcellent
    ? `<p class="score-pain fade-up fade-up-d2">Genuinely impressive — ${name} is in <strong>excellent preventive shape</strong>. You're doing the things most owners miss.</p>
       <p class="score-dream fade-up fade-up-d3">The goal now is keeping this automatic so nothing quietly slips. The system below makes that easy.</p>`
    : `<p class="score-pain fade-up fade-up-d2">Gaps in areas like ${areaText} can quietly take <strong>${yearsAtStake} healthy years</strong> off a pet's life — not a prediction for ${name}, but a reason to tighten things up.</p>
       <p class="score-dream fade-up fade-up-d3">The good news: every flagged area below is fixable with consistent habits. You can give ${name} <strong>more healthy years</strong> — and the system below makes staying consistent effortless.</p>`;

  return `
  <!-- SCORE REVEAL -->
  <section class="score-reveal score-bg-${scoreClass}">
    <div class="container text-center">
      <div class="score-eyebrow fade-up">PET LONGEVITY SCORE</div>

      <div class="score-gauge fade-up">
        <svg viewBox="0 0 120 120" aria-hidden="true">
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
        ${isExcellent ? `See ${name}'s full breakdown` : `See what's flagging ${name}'s score`} ↓
      </a>
    </div>
  </section>

  <!-- BREAKDOWN -->
  <section class="breakdown-section" id="breakdown">
    <div class="container">
      <h2 class="breakdown-heading reveal">Here's what we found</h2>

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

      <p class="breakdown-transition reveal">
        Every gap above closes with consistent habits — and that's exactly what the system below is built to do for ${name}.
      </p>

      <div class="text-center reveal" style="margin-top:24px">
        <a class="scroll-hint" data-action="scroll-to" data-target="#offer-section">
          ${totalFindings > 0 ? `See the system →` : `See how to lock this in →`}
        </a>
      </div>
    </div>
  </section>
  `;
}
