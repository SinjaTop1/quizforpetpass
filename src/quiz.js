import { showPage } from './main.js';
import { analyzeResults } from './scoring.js';

let root;
let step = 0;

/** 10 themed steps — aligned to longevity pillars (educational, not diagnostic). */
const TOTAL_STEPS = 10;

const state = {
  species: '',
  name: '',
  age: '',
  breedNote: '',
  sizeOrLifestyle: '',
  gumHealth: null,
  mobilityGait: null,
  bodyCondition: null,
  parasiteGapMonths: null,
  dailyActivity: null,
  restSurface: null,
  homeChemicals: null,
  waterSource: null,
  professionalBaseline: null,
};

function resetState() {
  state.species = '';
  state.name = '';
  state.age = '';
  state.breedNote = '';
  state.sizeOrLifestyle = '';
  state.gumHealth = null;
  state.mobilityGait = null;
  state.bodyCondition = null;
  state.parasiteGapMonths = null;
  state.dailyActivity = null;
  state.restSurface = null;
  state.homeChemicals = null;
  state.waterSource = null;
  state.professionalBaseline = null;
}

export function initQuiz(el) {
  root = el;
  step = 0;
  resetState();
  render();
}

function petName() {
  return state.name.trim() || 'your pet';
}

function render() {
  const pct = ((step + 1) / TOTAL_STEPS) * 100;
  root.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-track">
        <div class="quiz-progress-bar" style="width:${pct}%"></div>
      </div>
      <div class="quiz-progress-label">Question <span>${step + 1}</span> of ${TOTAL_STEPS}</div>
    </div>
    <div class="quiz-step" id="quiz-step">${renderStep()}</div>
  `;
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

/* ── STEP RENDERERS ── */

function renderStep() {
  switch (step) {
    case 0: return renderBasics();
    case 1: return renderDental();
    case 2: return renderMobility();
    case 3: return renderMetabolic();
    case 4: return renderProtection();
    case 5: return renderActivity();
    case 6: return renderRest();
    case 7: return renderEnvironment();
    case 8: return renderHydration();
    case 9: return renderProactive();
    default: return '';
  }
}

function renderBasics() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Let's start with the basics.</h2>
    <p class="quiz-subtext">Age and breed/size set your <strong>aging baseline</strong> — small dogs, large dogs, and cats age on different timelines, so we weight what matters most for ${n === 'your pet' ? 'them' : n}.</p>

    <div class="quiz-field">
      <label>Is your companion a…</label>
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
      <input type="text" class="quiz-input" id="q-name" placeholder="e.g. Luna, Max…" maxlength="30" value="${escapeAttr(state.name)}" autocomplete="off" autocapitalize="words">
    </div>

    <div class="quiz-field">
      <label>How old are they?</label>
      <div class="age-row">
        ${['0–1', '2–4', '5–7', '8–10', '11+'].map(a =>
          `<div class="age-chip ${state.age === a ? 'selected' : ''}" data-age="${a}">${a}${a === '11+' ? '' : ' yrs'}</div>`
        ).join('')}
      </div>
    </div>

    <div class="quiz-field">
      <label>Breed or mix <span style="font-weight:500;color:var(--text-muted)">(optional)</span></label>
      <input type="text" class="quiz-input" id="q-breed" placeholder="${state.species === 'cat' ? 'e.g. domestic shorthair…' : 'e.g. Lab mix, Beagle…'}" maxlength="40" value="${escapeAttr(state.breedNote)}" autocomplete="off" autocapitalize="words">
    </div>

    <div class="quiz-field" id="size-field" style="display:${state.species === 'dog' || !state.species ? 'block' : 'none'}">
      <label id="size-label">${state.species === 'cat' ? 'Lifestyle' : 'Size (aging baseline)'}</label>
      <div class="age-row" id="size-row">
        ${renderSizeChips()}
      </div>
    </div>

    <button class="quiz-next" id="q-next" disabled>Continue →</button>
  `;
}

function renderSizeChips() {
  if (state.species === 'cat') {
    return ['Indoor only', 'Indoor + outdoor'].map(s =>
      `<div class="age-chip ${state.sizeOrLifestyle === s ? 'selected' : ''}" data-size="${escapeAttr(s)}">${s}</div>`
    ).join('');
  }
  return ['Small', 'Medium', 'Large', 'Giant'].map(s =>
    `<div class="age-chip ${state.sizeOrLifestyle === s ? 'selected' : ''}" data-size="${escapeAttr(s)}">${s}</div>`
  ).join('');
}

function escapeAttr(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function renderDental() {
  const n = petName();
  return `
    <h2 class="quiz-heading">The 10-second gum check</h2>
    <div class="quiz-hint"><strong>Biofilm check:</strong> What you see at the gum line hints at oral bacteria load. Redness or staining can track with inflammation — something many owners miss until it’s advanced.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">Gently lift ${n === 'your pet' ? 'their' : `${n}'s`} lip: are the gums a healthy pink, or is there a thin line of redness or yellowing where the teeth meet the gums?</p>
    <div class="quiz-options" data-group="gum-health">
      ${[
        { icon: '💗', label: 'Mostly healthy pink', desc: 'Gums look pale pink and even', value: 'healthy_pink' },
        { icon: '🟡', label: 'Thin line of redness or yellowing', desc: 'Along the tooth–gum border', value: 'red_yellow_line' },
        { icon: '❔', label: 'I’m not sure / hard to tell', value: 'unsure' },
      ].map((o, i) => singleOpt(o, i, 'gum-health')).join('')}
    </div>
  `;
}

function renderMobility() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Sound &amp; stride</h2>
    <div class="quiz-hint"><strong>Alignment check:</strong> Long nails change how paws meet the ground; an unusual running pattern can signal discomfort worth a professional look — not a label, just a prompt.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">What best describes ${n} on hard floors and when they run?</p>
    <div class="quiz-options" data-group="mobility-gait">
      ${[
        { icon: '🐾', label: 'Quiet paws &amp; normal stride', desc: 'No nail clicking; no bunny hopping', value: 'normal' },
        { icon: '🔊', label: 'Clicking nails on hard floors', desc: 'I hear taps when they walk inside', value: 'clicking' },
        { icon: '🐇', label: 'Bunny hopping or skipping when running', value: 'bunny_hop' },
      ].map((o, i) => singleOpt(o, i, 'mobility-gait')).join('')}
    </div>
  `;
}

function renderMetabolic() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Body condition snapshot</h2>
    <div class="quiz-hint"><strong>Obesity check:</strong> Even a modest amount of extra weight is linked to shorter, harder senior years in pets — this is about trends, not judgment.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">With light pressure on the chest and sides, can you easily feel ${n === 'your pet' ? 'their' : `${n}'s`} ribs, or is there a soft layer of padding?</p>
    <div class="quiz-options" data-group="body-condition">
      ${[
        { icon: '✓', label: 'Ribs easy to feel', desc: 'Light padding is OK', value: 'ribs_easy' },
        { icon: '➕', label: 'Padding — ribs hard to feel', value: 'padding' },
        { icon: '❔', label: 'I’m not sure', value: 'unsure' },
      ].map((o, i) => singleOpt(o, i, 'body-condition')).join('')}
    </div>
  `;
}

function renderProtection() {
  const n = petName();
  return `
    <h2 class="quiz-heading">The protection gap</h2>
    <div class="quiz-hint"><strong>Continuity matters:</strong> Breaks in parasite prevention — even short ones — can leave “silent” exposure windows that add up over a lifetime.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">In the <strong>last 12 months</strong>, how many months was ${n} <strong>not</strong> on a vet-recommended parasite preventive (flea/tick/worm/heartworm as appropriate)?</p>
    <div class="quiz-options" data-group="parasite-gap">
      ${[
        { icon: '✅', label: '0 months — covered all year', value: '0' },
        { icon: '📅', label: '1–3 months off', value: '1-3' },
        { icon: '📆', label: '4–6 months off', value: '4-6' },
        { icon: '⚠️', label: '7–9 months off', value: '7-9' },
        { icon: '🚨', label: '10–12 months off or none', value: '10-12' },
      ].map((o, i) => singleOpt(o, i, 'parasite-gap')).join('')}
    </div>
  `;
}

function renderActivity() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Cardio &amp; calm</h2>
    <div class="quiz-hint"><strong>Whole-pet rhythm:</strong> Panting exercise supports cardiovascular fitness; sniffing and scent games lower stress — both show up in longevity research.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">Does ${n} get at least ~20 minutes a day of panting-level exercise <em>or</em> focused mental sniffing/enrichment?</p>
    <div class="quiz-options" data-group="daily-activity">
      ${[
        { icon: '💨', label: 'Yes — most days', value: 'yes' },
        { icon: '🔄', label: 'Some weeks yes, some weeks no', value: 'mixed' },
        { icon: '🐌', label: 'Rarely', value: 'rarely' },
        { icon: '⛔', label: 'No', value: 'no' },
      ].map((o, i) => singleOpt(o, i, 'daily-activity')).join('')}
    </div>
  `;
}

function renderRest() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Recovery &amp; joints</h2>
    <div class="quiz-hint"><strong>Joint recovery:</strong> Rest isn’t lazy — it’s when tissues repair. Hard surfaces for every nap can be rough on aging joints.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">Does ${n} have a dedicated orthopedic bed or a soft surface for essentially all naps?</p>
    <div class="quiz-options" data-group="rest-surface">
      ${[
        { icon: '🛏️', label: 'Yes — orthopedic or thick supportive bed', value: 'orthopedic' },
        { icon: '🧸', label: 'Soft surfaces for naps (blankets, couch, etc.)', value: 'soft' },
        { icon: '🔀', label: 'Mixed — some naps on hard floors', value: 'mixed' },
        { icon: '⬜', label: 'Mostly hard floors', value: 'hard' },
      ].map((o, i) => singleOpt(o, i, 'rest-surface')).join('')}
    </div>
  `;
}

function renderEnvironment() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Sleep-zone air &amp; floors</h2>
    <div class="quiz-hint"><strong>Toxic load:</strong> Pets live close to the floor; paws and lungs pick up what we spray and burn. This is about reducing unnecessary load — not fear.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">Do you use chemical floor cleaners or scented candles/air fresheners in areas where ${n} sleeps or spends most of their time?</p>
    <div class="quiz-options" data-group="home-chemicals">
      ${[
        { icon: '🌿', label: 'Rarely or never in those zones', value: 'minimal' },
        { icon: '🧴', label: 'Occasionally', value: 'occasional' },
        { icon: '☠️', label: 'Regularly', value: 'regular' },
        { icon: '❔', label: 'Not sure', value: 'unsure' },
      ].map((o, i) => singleOpt(o, i, 'home-chemicals')).join('')}
    </div>
  `;
}

function renderHydration() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Hydration habit</h2>
    <div class="quiz-hint"><strong>Kidney load (long arc):</strong> Water quality is a small lever owners control — it’s about reducing unnecessary mineral/chlorine load over years, not emergency care.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">What does ${n} drink most often?</p>
    <div class="quiz-options" data-group="water-source">
      ${[
        { icon: '💧', label: 'Filtered or bottled', value: 'filtered' },
        { icon: '🔀', label: 'Mix of filtered and tap', value: 'mixed' },
        { icon: '🚰', label: 'Mostly standard tap', value: 'tap' },
        { icon: '❔', label: 'Not sure', value: 'unsure' },
      ].map((o, i) => singleOpt(o, i, 'water-source')).join('')}
    </div>
  `;
}

function renderProactive() {
  const n = petName();
  return `
    <h2 class="quiz-heading">Professional baseline</h2>
    <div class="quiz-hint"><strong>Maintenance gap:</strong> Home checks are huge — pros catch what’s easy to miss (mouth, gait). This flags whether you’ve had that layer in the last year.</div>
    <p class="quiz-subtext" style="margin-bottom:16px">In the <strong>last 12 months</strong>, has ${n} had a professional dental cleaning/scaling <em>or</em> a gait/movement screening?</p>
    <div class="quiz-options" data-group="proactive">
      ${[
        { icon: '✅', label: 'Yes — at least one of those', value: 'yes_one_plus' },
        { icon: '❌', label: 'Neither', value: 'neither' },
        { icon: '❔', label: 'Not sure', value: 'unsure' },
      ].map((o, i) => singleOpt(o, i, 'proactive')).join('')}
    </div>
  `;
}

function singleOpt(o, i, group, compact = false) {
  return `
    <div class="quiz-opt" data-group="${group}" data-value="${o.value}" data-idx="${i}" role="button" tabindex="0">
      <div class="quiz-opt-radio" aria-hidden="true"></div>
      ${o.icon ? `<span class="quiz-opt-icon">${o.icon}</span>` : ''}
      <div class="quiz-opt-content">
        <div class="quiz-opt-label">${o.label}</div>
        ${o.desc && !compact ? `<div class="quiz-opt-desc">${o.desc}</div>` : ''}
      </div>
    </div>
  `;
}

/* ── BINDING ── */

function bindStepListeners() {
  switch (step) {
    case 0: bindBasics(); break;
    case 1: bindAutoAdvance('gum-health', (v) => { state.gumHealth = v; }); break;
    case 2: bindAutoAdvance('mobility-gait', (v) => { state.mobilityGait = v; }); break;
    case 3: bindAutoAdvance('body-condition', (v) => { state.bodyCondition = v; }); break;
    case 4: bindAutoAdvance('parasite-gap', (v) => { state.parasiteGapMonths = v; }); break;
    case 5: bindAutoAdvance('daily-activity', (v) => { state.dailyActivity = v; }); break;
    case 6: bindAutoAdvance('rest-surface', (v) => { state.restSurface = v; }); break;
    case 7: bindAutoAdvance('home-chemicals', (v) => { state.homeChemicals = v; }); break;
    case 8: bindAutoAdvance('water-source', (v) => { state.waterSource = v; }); break;
    case 9: bindAutoAdvance('proactive', (v) => { state.professionalBaseline = v; }); break;
  }
}

function bindAutoAdvance(groupName, assign) {
  bindSingleGroup(groupName, (val) => {
    assign(val);
    setTimeout(advance, 380);
  });
}

function bindBasics() {
  root.querySelectorAll('.pet-type-card').forEach(card => {
    card.addEventListener('click', () => {
      root.querySelectorAll('.pet-type-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.species = card.dataset.species;
      updateSizeOptions();
      validateBasics();
    });
  });

  const nameInput = root.querySelector('#q-name');
  nameInput.addEventListener('input', () => {
    state.name = nameInput.value.trim();
    validateBasics();
  });

  const breedInput = root.querySelector('#q-breed');
  breedInput.addEventListener('input', () => {
    state.breedNote = breedInput.value.trim();
  });

  setTimeout(() => nameInput.focus(), 80);

  root.querySelectorAll('.age-chip[data-age]').forEach(chip => {
    chip.addEventListener('click', () => {
      root.querySelectorAll('.age-chip[data-age]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.age = chip.dataset.age;
      validateBasics();
    });
  });

  root.querySelectorAll('.age-chip[data-size]').forEach(chip => {
    chip.addEventListener('click', () => {
      root.querySelectorAll('.age-chip[data-size]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.sizeOrLifestyle = chip.dataset.size;
      validateBasics();
    });
  });

  root.querySelector('#q-next').addEventListener('click', advance);
}

function updateSizeOptions() {
  const field = root.querySelector('#size-field');
  const row = root.querySelector('#size-row');
  const label = root.querySelector('#size-label');

  if (state.species === 'cat') {
    label.textContent = 'Lifestyle (risk baseline)';
    row.innerHTML = ['Indoor only', 'Indoor + outdoor'].map(s =>
      `<div class="age-chip ${state.sizeOrLifestyle === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
    ).join('');
  } else {
    label.textContent = 'Size (aging baseline)';
    row.innerHTML = ['Small', 'Medium', 'Large', 'Giant'].map(s =>
      `<div class="age-chip ${state.sizeOrLifestyle === s ? 'selected' : ''}" data-size="${s}">${s}</div>`
    ).join('');
  }
  field.style.display = 'block';
  state.sizeOrLifestyle = '';

  row.querySelectorAll('.age-chip[data-size]').forEach(chip => {
    chip.addEventListener('click', () => {
      row.querySelectorAll('.age-chip[data-size]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.sizeOrLifestyle = chip.dataset.size;
      validateBasics();
    });
  });
}

function validateBasics() {
  const valid = state.species && state.name.length > 0 && state.age && state.sizeOrLifestyle;
  root.querySelector('#q-next').disabled = !valid;
}

function bindSingleGroup(groupName, onSelect) {
  root.querySelectorAll(`.quiz-opt[data-group="${groupName}"]`).forEach(opt => {
    const activate = () => {
      root.querySelectorAll(`.quiz-opt[data-group="${groupName}"]`).forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      onSelect(opt.dataset.value);
    };
    opt.addEventListener('click', activate);
    opt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}

function showAnalyzing() {
  const n = petName();
  root.innerHTML = `
    <div class="analyzing">
      <div class="ring-spinner" aria-hidden="true"></div>
      <h3>Calculating ${n === 'your pet' ? 'this' : `${n}'s`} Longevity Score…</h3>
      <p>Mapping your answers to preventive-care pillars — educational only, not a medical diagnosis.</p>
      <div class="analyze-steps">
        <div class="analyze-step" id="as-1"><span class="analyze-step-icon">○</span> Oral &amp; gum-line signals</div>
        <div class="analyze-step" id="as-2"><span class="analyze-step-icon">○</span> Movement, nails &amp; rest surfaces</div>
        <div class="analyze-step" id="as-3"><span class="analyze-step-icon">○</span> Body condition &amp; daily activity</div>
        <div class="analyze-step" id="as-4"><span class="analyze-step-icon">○</span> Parasite protection continuity</div>
        <div class="analyze-step" id="as-5"><span class="analyze-step-icon">○</span> Home environment &amp; hydration</div>
        <div class="analyze-step" id="as-6"><span class="analyze-step-icon">○</span> Professional maintenance gap</div>
        <div class="analyze-step" id="as-7"><span class="analyze-step-icon">○</span> Computing Pet Longevity Score</div>
      </div>
    </div>
  `;

  const ids = ['as-1', 'as-2', 'as-3', 'as-4', 'as-5', 'as-6', 'as-7'];
  ids.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add('done');
        el.querySelector('.analyze-step-icon').textContent = '✓';
      }
    }, 350 + i * 480);
  });

  setTimeout(() => {
    const results = analyzeResults(state);
    showPage('results', results);
  }, 350 + ids.length * 480 + 550);
}
