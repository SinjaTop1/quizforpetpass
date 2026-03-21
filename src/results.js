export function renderResultsPage(data) {
  const {
    name,
    pet,
    categories,
    longevityScore,
    scoreLabel,
    scoreClass,
    totalFindings,
    priorityInsights,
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
        attention: 'Weight or body condition trend worth confirming',
        good: 'Close to ideal — minor feeding adjustments could help',
      },
      protection: {
        'at-risk': 'Long windows without prevention — continuity is the fix',
        attention: 'Some missed months — tighten the monthly rhythm',
        good: 'Nearly consistent — remove the last occasional gaps',
      },
      activity: {
        'at-risk': 'Daily movement or enrichment likely below what ${name} needs',
        attention: 'Inconsistent weeks — build a repeatable 20-minute daily habit',
        good: 'Almost there — make the good weeks the default',
      },
      home: {
        'at-risk': 'Environment or water habits have room for easy improvements',
        attention: 'A few small swaps could reduce unnecessary long-term load',
        good: 'Thoughtful already — a couple of small tweaks could help',
      },
      proactive: {
        'at-risk': 'No recent professional dental or gait baseline this year',
        attention: 'Worth clarifying when the last screening happened',
        good: 'One more layer of professional screening could close the gap',
      },
    };
    return (lines[key]?.[cat.status] || 'Room for improvement').replace('${name}', name);
  }

  const isExcellent = longevityScore >= 85;

  const heroEmotional = isExcellent
    ? `<p class="score-pain fade-up fade-up-d2">Genuinely impressive — ${name} is in <strong>excellent preventive shape</strong>. You're doing the things most owners miss.</p>
       <p class="score-dream fade-up fade-up-d3">The goal now is keeping this automatic, so nothing quietly slips. We'll show you how below.</p>`
    : `<p class="score-pain fade-up fade-up-d2">Research on preventive care suggests that gaps in areas like ${areaText} can quietly take <strong>${yearsAtStake} healthy years</strong> off a pet's life. Not a prediction for ${name} — but a reason to tighten things up.</p>
       <p class="score-dream fade-up fade-up-d3">The good news: every area flagged here is fixable with consistent habits. You can give ${name} <strong>more healthy years</strong> — and the system below makes staying consistent easy.</p>`;

  const insightsHtml = (priorityInsights && priorityInsights.length > 0)
    ? `
    <div class="insights-block reveal">
      <h3 class="insights-heading">What we noticed about ${name}</h3>
      <p class="insights-lead">These are educational prompts based on your answers — not a diagnosis. Use them as talking points with your vet.</p>
      <div class="insights-list">
        ${priorityInsights.map((ins) => `
          <div class="insight-card sev-${ins.severity || 'note'}">
            <div class="insight-meta"><span class="insight-cat">${ins.categoryIcon || '•'} ${ins.category}</span></div>
            <h4 class="insight-title">${ins.title}</h4>
            <p class="insight-text">${ins.text}</p>
            ${ins.action ? `<p class="insight-action"><strong>What to do:</strong> ${ins.action}</p>` : ''}
          </div>
        `).join('')}
      </div>
    </div>`
    : '';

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
        ${isExcellent ? `See ${name}'s full breakdown` : `See what shaped ${name}'s score`} ↓
      </a>
    </div>
  </section>

  <!-- BREAKDOWN -->
  <section class="breakdown-section" id="breakdown">
    <div class="container">
      <h2 class="breakdown-heading reveal">Here's what we found</h2>

      ${insightsHtml}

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
        <strong>Here's the thing:</strong> every area flagged above responds to consistent habits and the right reminders. That's exactly what the system below is built to do for ${name}.
      </div>` : `
      <div class="breakdown-hope reveal">
        ${name}'s care looks strong across the board. <strong>VitaPet keeps it that way</strong> — automated schedules, monthly score updates, and reminders so nothing drifts.
      </div>`}

      <div class="text-center reveal" style="margin-top:28px">
        <a class="scroll-hint" data-action="scroll-to" data-target="#offer-section">
          ${totalFindings > 0 ? `See the system that closes these gaps for ${name}` : `See how to lock this in for ${name}`} →
        </a>
      </div>

      <p class="research-foot reveal">Educational tool — not a substitute for a vet exam. Always follow your licensed veterinarian's guidance. Score based on common preventive-care themes in veterinary public health literature.</p>
    </div>
  </section>
  `;
}
