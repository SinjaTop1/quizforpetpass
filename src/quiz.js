import { showPage } from './main.js';
import { analyzeResults } from './scoring.js';

let root;
let step = 0;
const TOTAL_STEPS = 8;

const state = {
  species: '',
  name: '',
  age: '',
  size: '',
  dentalVisual: null,
  dentalSymptoms: [],
  dentalCare: null,
  nailSound: null,
  mobilitySymptoms: [],
  parasiteFreq: null,
  environment: null,
  lastVetVisit: null,
  vaccinationStatus: null,
  warningSignals: [],
  approach: null,
  financialPrep: null,
};

export function initQuiz(el) {
  root = el;
  step = 0;
  Object.keys(state).forEach(k => {
    state[k] = Array.isArray(state[k]) ? [] : (typeof state[k] === 'string' ? '' : null);
  });
  render();
}

function render() {
  const html = `
    <div class="quiz-progress">
      <div class="quiz-progress-track">
        <div class="quiz-progress-bar" style="width:${(step / TOTAL_STEPS) * 100}%"></div>
      </div>
      <div class="quiz-progress-label">Step <span>${step + 1}</span> of ${TOTAL_STEPS}</div>
    </div>
    <div class="quiz-step" id="quiz-step">${renderStep()}</div>
  `;
  root.innerHTML = html;
  bindStepListeners();
}

function advance() {
  step++;
  if (step >= TOTAL_STEPS) {
    showAnalyzing();
    return;
  }
  render();
}

/* ═══════════════════════════════════════
   STEP RENDERERS
   ═══════════════════════════════════════ */

function renderStep() {
  switch (step) {
    case 0: return renderIdentity();
    case 1: return renderDental();
    case 2: return renderDentalCare();
    case 3: return renderMobility();
    case 4: return renderParasites();
    case 5: return renderVetHistory();
    case 6: return renderWarningSignals();
    case 7: return renderSelfAssessment();
    default: return '';
  }
}

/* ── STEP 1: IDENTITY ── */
function renderIdentity() {
  return `
    <h2 class="quiz-heading">Let's meet your best friend.</h2>
    <p class="quiz-subtext">Tell us about your pet so we can calculate a species- and age-specific longevity score.</p>

    <div class="quiz-field">
      <label>Is your best friend a…</label>
      <div class="pet-type-row">
        <div class="pet-type-card ${state.species === 'dog' ? 'selected' : ''}" data-species="dog">
          <div class="pet-type-icon">🐕</div>
          <div class="pet-type-label">Dog</div>
        </div>
        <div class="pet-type-card ${state.species === 'cat' ? 'selected' : ''}" data-species="cat">
          <div class="pet-type-icon">🐈</div>
          <div class="pet-type-label">Cat</div>
        </div>
      </div>
    </div>

    <div class="quiz-field">
      <label>What's their name?</label>
      <input type="text" class="quiz-input" id="q-name" placeholder="e.g. Luna, Max, Milo…" maxlength="30" value="${state.name}" autocomplete="off">
    </div>

    <div class="quiz-field">
      <label>How old are they?</label>
      <div class="age-row">
        ${['0–1', '2–4', '5–7', '8–10', '11+'].map(a =>
          `<div class="age-chip ${state.age === a ? 'selected' : ''}" data-age="${a}">${a}${a === '11+' ? '' : ' yrs'}</div>`
        ).join('')}
      </div>
    </div>

    <div class="quiz-field" id="size-field" style="display:${state.species === 'dog' || !state.species ? 'block' : 'none'}">
      <label>${state.species === 'cat' ? 'Lifestyle' : 'Size'}</label>
      <div class="age-row" id="size-row">
        ${state.species === 'cat'
          ? ['Indoor only', 'Indoor + outdoor'].map(s =>
              `<div class="age-chip ${state.size === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
            ).join('')
          : ['Small', 'Medium', 'Large', 'Giant'].map(s =>
              `<div class="age-chip ${state.size === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
            ).join('')
        }
      </div>
    </div>

    <button class="quiz-next" id="q-next" disabled>Continue →</button>
  `;
}

/* ── STEP 2: DENTAL VISUAL + SYMPTOMS ── */
function renderDental() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">The Dental Check</h2>
    <div class="quiz-hint">Gently lift ${n}'s lip and look at the gum line where the teeth meet the gums. Dental disease is one of the most significant conditions linked to reduced lifespan in pets — and it starts here.</div>

    <p class="quiz-subtext" style="margin-bottom:16px"><strong>What do you see?</strong></p>
    <div class="quiz-options" data-group="dental-visual">
      ${dentalVisualOpts.map((o, i) => singleOpt(o, i, 'dental-visual')).join('')}
    </div>

    <div id="dental-symptoms" style="display:${state.dentalVisual !== null ? 'block' : 'none'}; margin-top:24px;">
      <p class="quiz-subtext" style="margin-bottom:12px"><strong>Have you noticed any of these?</strong> (select all that apply)</p>
      <div class="quiz-options">
        ${dentalSymptomOpts.map((o, i) => checkOpt(o, i, 'dental-symptom')).join('')}
      </div>
      <button class="quiz-next" id="q-next" style="margin-top:16px">Continue →</button>
    </div>
  `;
}

const dentalVisualOpts = [
  { icon: '🦷', label: 'Clean', desc: 'White teeth, pink healthy gums', value: 'clean' },
  { icon: '🟡', label: 'Slight Yellowing', desc: 'Buildup or yellowing near the gum line', value: 'yellowing' },
  { icon: '🔴', label: 'Red Gums', desc: 'Redness, swelling, or visible inflammation', value: 'red' },
];

const dentalSymptomOpts = [
  { label: 'Bad breath (beyond normal)', value: 'bad_breath' },
  { label: 'Difficulty chewing or dropping food', value: 'chewing' },
  { label: 'Excessive drooling', value: 'drooling' },
  { label: 'Pawing at their mouth', value: 'pawing' },
  { label: 'None of these', value: 'none', isNone: true },
];

/* ── STEP 3: DENTAL CARE ROUTINE ── */
function renderDentalCare() {
  return `
    <h2 class="quiz-heading">Dental Care Routine</h2>
    <p class="quiz-subtext">Home dental care is one of the most effective ways to extend a pet's lifespan. Do you currently brush ${state.name}'s teeth or provide regular dental treats/chews?</p>
    <div class="quiz-options" data-group="dental-care">
      ${[
        { icon: '✅', label: 'Yes, regularly', desc: 'Brushing or dental treats multiple times a week', value: 'regular' },
        { icon: '🔄', label: 'Sometimes', desc: 'Occasionally, but not on a consistent schedule', value: 'sometimes' },
        { icon: '❌', label: 'No', desc: 'No brushing or dental care routine at home', value: 'no' },
      ].map((o, i) => singleOpt(o, i, 'dental-care')).join('')}
    </div>
  `;
}

/* ── STEP 4: MOBILITY ── */
function renderMobility() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">The Movement Check</h2>
    <div class="quiz-hint">Mobility is one of the strongest predictors of lifespan in pets. Overgrown nails alter paw positioning, creating chronic joint stress that compounds over years — silently shortening healthy, active time.</div>

    <p class="quiz-subtext" style="margin-bottom:16px"><strong>When ${n} walks on hard floors, what do you hear?</strong></p>
    <div class="quiz-options" data-group="nail-sound">
      ${[
        { icon: '🤫', label: 'Silent paws', desc: 'Nails don\'t contact the floor', value: 'silent' },
        { icon: '🔊', label: 'Clicking nails', desc: 'I can hear nails tapping on hard surfaces', value: 'clicking' },
        { icon: '🐇', label: 'Bunny hopping or skipping', desc: 'They hop, skip, or favor a leg when running', value: 'bunny' },
      ].map((o, i) => singleOpt(o, i, 'nail-sound')).join('')}
    </div>

    <div id="mobility-symptoms" style="display:${state.nailSound !== null ? 'block' : 'none'}; margin-top:24px;">
      <p class="quiz-subtext" style="margin-bottom:12px"><strong>Have you noticed any of these in the last 6 months?</strong></p>
      <div class="quiz-options">
        ${[
          { label: 'Stiffness when getting up after rest', value: 'stiffness' },
          { label: 'Reluctance to jump on furniture or into the car', value: 'reluctant_jump' },
          { label: 'Slower on walks than before', value: 'slower' },
          { label: 'Difficulty with stairs', value: 'stairs' },
          { label: 'None of these', value: 'none', isNone: true },
        ].map((o, i) => checkOpt(o, i, 'mobility-symptom')).join('')}
      </div>
      <button class="quiz-next" id="q-next" style="margin-top:16px">Continue →</button>
    </div>
  `;
}

/* ── STEP 5: PARASITES ── */
function renderParasites() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">The Protection Check</h2>
    <p class="quiz-subtext">Consistent parasite protection prevents organ damage that accumulates silently over years. How often does ${n} receive flea, tick, and worm preventatives?</p>
    <div class="quiz-options" data-group="parasite-freq">
      ${[
        { icon: '✅', label: 'Every 30 days, year-round', desc: 'Consistent monthly protection without gaps', value: 'monthly' },
        { icon: '🔄', label: 'Most months', desc: 'But I miss a month here and there', value: 'mostly' },
        { icon: '☀️', label: 'Seasonally only', desc: 'Spring/summer, or when I remember', value: 'seasonal' },
        { icon: '🚨', label: 'Rarely or never', desc: 'Only when I see a problem', value: 'rarely' },
      ].map((o, i) => singleOpt(o, i, 'parasite-freq')).join('')}
    </div>

    <div id="env-section" style="display:${state.parasiteFreq !== null ? 'block' : 'none'}; margin-top:24px;">
      <p class="quiz-subtext" style="margin-bottom:12px"><strong>Where does ${n} spend most of their time?</strong></p>
      <div class="quiz-options" data-group="environment">
        ${[
          { icon: '🏠', label: 'Strictly indoors', value: 'indoor' },
          { icon: '🌿', label: 'Indoor + garden/yard access', value: 'garden' },
          { icon: '🌳', label: 'Regular walks in parks/trails', value: 'parks' },
          { icon: '🏕️', label: 'Rural or countryside living', value: 'rural' },
        ].map((o, i) => singleOpt(o, i, 'environment')).join('')}
      </div>
    </div>
  `;
}

/* ── STEP 6: VET HISTORY ── */
function renderVetHistory() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">Veterinary History</h2>
    <p class="quiz-subtext">Regular professional oversight is one of the strongest correlates of longer pet lifespans. Two quick questions about ${n}'s care.</p>

    <div class="quiz-field">
      <label>When was ${n}'s last veterinary check-up?</label>
      <div class="quiz-options" data-group="vet-visit" style="margin-bottom:20px">
        ${[
          { label: 'Less than 6 months ago', value: 'recent' },
          { label: '6–12 months ago', value: '6to12' },
          { label: '1–2 years ago', value: '1to2' },
          { label: 'Over 2 years ago', value: '2plus' },
        ].map((o, i) => singleOpt({ icon: '', ...o }, i, 'vet-visit', true)).join('')}
      </div>
    </div>

    <div class="quiz-field">
      <label>Are ${n}'s vaccinations up to date?</label>
      <div class="quiz-options" data-group="vaccination" style="margin-bottom:20px">
        ${[
          { label: 'Yes, fully current', value: 'current' },
          { label: 'I think so, but not 100% sure', value: 'unsure' },
          { label: 'Probably overdue', value: 'overdue' },
          { label: 'Not sure at all', value: 'notsure' },
        ].map((o, i) => singleOpt({ icon: '', ...o }, i, 'vaccination', true)).join('')}
      </div>
    </div>

    <button class="quiz-next" id="q-next" disabled>Continue →</button>
  `;
}

/* ── STEP 7: WARNING SIGNALS ── */
function renderWarningSignals() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">Early Warning Signals</h2>
    <p class="quiz-subtext">Subtle behavioral changes are often the earliest signs that something is quietly affecting ${n}'s long-term health. Have you noticed any of these in the last 6 months? <strong>Select all that apply.</strong></p>
    <div class="quiz-options">
      ${[
        { label: 'Drinking more water than usual', value: 'thirst' },
        { label: 'Changes in appetite (eating more or less)', value: 'appetite' },
        { label: 'Coat looks duller or more shedding', value: 'coat' },
        { label: 'Less interested in play or walks', value: 'energy' },
        { label: 'Changes in bathroom habits', value: 'bathroom' },
        { label: 'Sleeping noticeably more', value: 'sleeping' },
        { label: 'Seems anxious or restless', value: 'anxious' },
        { label: 'None of the above', value: 'none', isNone: true },
      ].map((o, i) => checkOpt(o, i, 'warning')).join('')}
    </div>
    <button class="quiz-next" id="q-next" style="margin-top:16px">Continue →</button>
  `;
}

/* ── STEP 8: SELF-ASSESSMENT ── */
function renderSelfAssessment() {
  const n = state.name;
  return `
    <h2 class="quiz-heading">One Last Thing</h2>
    <p class="quiz-subtext">Pets whose owners take a proactive, systematic approach to care live measurably longer. How would you describe your current approach to ${n}'s health?</p>
    <div class="quiz-options" data-group="approach">
      ${[
        { icon: '📋', label: 'Proactive system', desc: 'Everything is scheduled and tracked', value: 'proactive' },
        { icon: '💪', label: 'I do my best', desc: 'But things slip through the cracks sometimes', value: 'trybest' },
        { icon: '🚑', label: 'Mostly reactive', desc: 'I go to the vet when something seems wrong', value: 'reactive' },
      ].map((o, i) => singleOpt(o, i, 'approach')).join('')}
    </div>

    <div id="financial-section" style="display:${state.approach !== null ? 'block' : 'none'}; margin-top:24px;">
      <p class="quiz-subtext"><strong>If ${n} needed unexpected veterinary care tomorrow, how prepared would you feel?</strong></p>
      <div class="quiz-options" data-group="financial">
        ${[
          { icon: '✅', label: 'Fully prepared', desc: 'Financially ready and confident in our care plan', value: 'prepared' },
          { icon: '😬', label: 'I\'d figure it out', desc: 'I\'d want to be as prepared as possible', value: 'manage' },
          { icon: '😰', label: 'It would be difficult', desc: 'Which makes prevention even more important', value: 'strain' },
        ].map((o, i) => singleOpt(o, i, 'financial')).join('')}
      </div>
    </div>
  `;
}

/* ═══════════════════════════════════════
   OPTION TEMPLATES
   ═══════════════════════════════════════ */

function singleOpt(o, i, group, compact = false) {
  return `
    <div class="quiz-opt" data-group="${group}" data-value="${o.value}" data-idx="${i}">
      <div class="quiz-opt-radio"></div>
      ${o.icon ? `<span class="quiz-opt-icon">${o.icon}</span>` : ''}
      <div class="quiz-opt-content">
        <div class="quiz-opt-label">${o.label}</div>
        ${o.desc && !compact ? `<div class="quiz-opt-desc">${o.desc}</div>` : ''}
      </div>
    </div>
  `;
}

function checkOpt(o, i, group) {
  return `
    <div class="quiz-check ${o.isNone ? 'is-none' : ''}" data-group="${group}" data-value="${o.value}" ${o.isNone ? 'data-is-none="true"' : ''}>
      <div class="quiz-checkbox">✓</div>
      <span>${o.label}</span>
    </div>
  `;
}

/* ═══════════════════════════════════════
   EVENT BINDING PER STEP
   ═══════════════════════════════════════ */

function bindStepListeners() {
  switch (step) {
    case 0: bindIdentity(); break;
    case 1: bindDental(); break;
    case 2: bindDentalCare(); break;
    case 3: bindMobility(); break;
    case 4: bindParasites(); break;
    case 5: bindVetHistory(); break;
    case 6: bindWarningSignals(); break;
    case 7: bindSelfAssessment(); break;
  }
}

function bindIdentity() {
  root.querySelectorAll('.pet-type-card').forEach(card => {
    card.addEventListener('click', () => {
      root.querySelectorAll('.pet-type-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.species = card.dataset.species;
      updateSizeOptions();
      validateIdentity();
    });
  });

  const nameInput = root.querySelector('#q-name');
  nameInput.addEventListener('input', () => {
    state.name = nameInput.value.trim();
    validateIdentity();
  });
  setTimeout(() => nameInput.focus(), 100);

  root.querySelectorAll('.age-chip[data-age]').forEach(chip => {
    chip.addEventListener('click', () => {
      root.querySelectorAll('.age-chip[data-age]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.age = chip.dataset.age;
      validateIdentity();
    });
  });

  root.querySelectorAll('.age-chip[data-size]').forEach(chip => {
    chip.addEventListener('click', () => {
      root.querySelectorAll('.age-chip[data-size]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.size = chip.dataset.size;
      validateIdentity();
    });
  });

  root.querySelector('#q-next').addEventListener('click', advance);
}

function updateSizeOptions() {
  const field = root.querySelector('#size-field');
  const row = root.querySelector('#size-row');
  const label = field.querySelector('label');

  if (state.species === 'cat') {
    label.textContent = 'Lifestyle';
    row.innerHTML = ['Indoor only', 'Indoor + outdoor'].map(s =>
      `<div class="age-chip ${state.size === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
    ).join('');
  } else {
    label.textContent = 'Size';
    row.innerHTML = ['Small', 'Medium', 'Large', 'Giant'].map(s =>
      `<div class="age-chip ${state.size === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
    ).join('');
  }
  field.style.display = 'block';
  state.size = '';

  row.querySelectorAll('.age-chip[data-size]').forEach(chip => {
    chip.addEventListener('click', () => {
      row.querySelectorAll('.age-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.size = chip.dataset.size;
      validateIdentity();
    });
  });
}

function validateIdentity() {
  const valid = state.species && state.name.length > 0 && state.age && state.size;
  root.querySelector('#q-next').disabled = !valid;
}

function bindDental() {
  bindSingleGroup('dental-visual', (val) => {
    state.dentalVisual = val;
    const symptomsDiv = root.querySelector('#dental-symptoms');
    if (symptomsDiv) {
      symptomsDiv.style.display = 'block';
      symptomsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, false);

  bindCheckGroup('dental-symptom', (vals) => { state.dentalSymptoms = vals; });

  const nextBtn = root.querySelector('#q-next');
  if (nextBtn) nextBtn.addEventListener('click', advance);
}

function bindDentalCare() {
  bindSingleGroup('dental-care', (val) => {
    state.dentalCare = val;
    setTimeout(advance, 400);
  });
}

function bindMobility() {
  bindSingleGroup('nail-sound', (val) => {
    state.nailSound = val;
    const symptomsDiv = root.querySelector('#mobility-symptoms');
    if (symptomsDiv) {
      symptomsDiv.style.display = 'block';
      symptomsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, false);

  bindCheckGroup('mobility-symptom', (vals) => { state.mobilitySymptoms = vals; });

  const nextBtn = root.querySelector('#q-next');
  if (nextBtn) nextBtn.addEventListener('click', advance);
}

function bindParasites() {
  bindSingleGroup('parasite-freq', (val) => {
    state.parasiteFreq = val;
    const envSection = root.querySelector('#env-section');
    if (envSection) {
      envSection.style.display = 'block';
      envSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, false);

  bindSingleGroup('environment', (val) => {
    state.environment = val;
    setTimeout(advance, 400);
  });
}

function bindVetHistory() {
  bindSingleGroup('vet-visit', (val) => {
    state.lastVetVisit = val;
    validateVetHistory();
  }, false);

  bindSingleGroup('vaccination', (val) => {
    state.vaccinationStatus = val;
    validateVetHistory();
  }, false);

  root.querySelector('#q-next').addEventListener('click', advance);
}

function validateVetHistory() {
  const valid = state.lastVetVisit && state.vaccinationStatus;
  root.querySelector('#q-next').disabled = !valid;
}

function bindWarningSignals() {
  bindCheckGroup('warning', (vals) => { state.warningSignals = vals; });
  root.querySelector('#q-next').addEventListener('click', advance);
}

function bindSelfAssessment() {
  bindSingleGroup('approach', (val) => {
    state.approach = val;
    const fin = root.querySelector('#financial-section');
    if (fin) {
      fin.style.display = 'block';
      fin.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, false);

  bindSingleGroup('financial', (val) => {
    state.financialPrep = val;
    setTimeout(() => showAnalyzing(), 400);
  });
}

/* ═══════════════════════════════════════
   GENERIC BINDING HELPERS
   ═══════════════════════════════════════ */

function bindSingleGroup(groupName, onSelect) {
  root.querySelectorAll(`.quiz-opt[data-group="${groupName}"]`).forEach(opt => {
    opt.addEventListener('click', () => {
      root.querySelectorAll(`.quiz-opt[data-group="${groupName}"]`).forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      onSelect(opt.dataset.value);
    });
  });
}

function bindCheckGroup(groupName, onChange) {
  root.querySelectorAll(`.quiz-check[data-group="${groupName}"]`).forEach(check => {
    check.addEventListener('click', () => {
      const isNone = check.dataset.isNone === 'true';

      if (isNone) {
        root.querySelectorAll(`.quiz-check[data-group="${groupName}"]`).forEach(c => c.classList.remove('checked'));
        check.classList.add('checked');
      } else {
        root.querySelector(`.quiz-check[data-group="${groupName}"][data-is-none="true"]`)?.classList.remove('checked');
        check.classList.toggle('checked');
      }

      const selected = [];
      root.querySelectorAll(`.quiz-check[data-group="${groupName}"].checked`).forEach(c => {
        selected.push(c.dataset.value);
      });
      onChange(selected);
    });
  });
}

/* ═══════════════════════════════════════
   ANALYZING SCREEN
   ═══════════════════════════════════════ */

function showAnalyzing() {
  const n = state.name;
  root.innerHTML = `
    <div class="analyzing">
      <div class="ring-spinner"></div>
      <h3>Calculating ${n}'s Longevity Score…</h3>
      <p>Cross-referencing your answers with veterinary longevity data.</p>
      <div class="analyze-steps">
        <div class="analyze-step" id="as-1"><span class="analyze-step-icon">○</span> Evaluating dental risk factors</div>
        <div class="analyze-step" id="as-2"><span class="analyze-step-icon">○</span> Assessing joint &amp; mobility indicators</div>
        <div class="analyze-step" id="as-3"><span class="analyze-step-icon">○</span> Reviewing parasite protection gaps</div>
        <div class="analyze-step" id="as-4"><span class="analyze-step-icon">○</span> Checking vaccination &amp; vet history</div>
        <div class="analyze-step" id="as-5"><span class="analyze-step-icon">○</span> Scanning for early warning signals</div>
        <div class="analyze-step" id="as-6"><span class="analyze-step-icon">○</span> Computing Pet Longevity Score</div>
      </div>
    </div>
  `;

  const ids = ['as-1', 'as-2', 'as-3', 'as-4', 'as-5', 'as-6'];
  ids.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add('done');
        el.querySelector('.analyze-step-icon').textContent = '✓';
      }
    }, 400 + i * 550);
  });

  setTimeout(() => {
    const results = analyzeResults(state);
    showPage('results', results);
  }, 400 + ids.length * 550 + 600);
}
