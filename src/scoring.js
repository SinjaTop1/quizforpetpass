/*
  Pet Longevity Score — educational wellness snapshot (not veterinary advice).
  Higher score = fewer preventable-care gaps flagged. Uses weighted deductions per pillar.
*/

const SEVERITY_ORDER = { red: 3, amber: 2, note: 1 };

function addFinding(cat, deduction, finding) {
  const d = Math.min(deduction, cat.max - cat.score);
  if (d <= 0) return;
  cat.score += d;
  if (finding) cat.findings.push(finding);
}

function capCategory(cat) {
  if (cat.score > cat.max) cat.score = cat.max;
}

export function analyzeResults(state) {
  const name = (state.name || '').trim() || 'your pet';
  const pet = state.species === 'cat' ? 'cat' : 'dog';
  const isDog = state.species === 'dog';
  const isSenior = ['8–10', '11+'].includes(state.age);
  const isLargeDog = isDog && ['Large', 'Giant'].includes(state.sizeOrLifestyle);
  const outdoorCat = state.species === 'cat' && state.sizeOrLifestyle === 'Indoor + outdoor';

  const categories = {
    oral: {
      label: 'Oral & gum line',
      icon: '🦷',
      score: 0,
      max: 14,
      findings: [],
    },
    movement: {
      label: 'Movement & recovery',
      icon: '🦴',
      score: 0,
      max: 16,
      findings: [],
    },
    metabolic: {
      label: 'Body condition',
      icon: '⚖️',
      score: 0,
      max: 14,
      findings: [],
    },
    protection: {
      label: 'Parasite protection',
      icon: '🛡️',
      score: 0,
      max: 14,
      findings: [],
    },
    activity: {
      label: 'Activity & enrichment',
      icon: '💨',
      score: 0,
      max: 12,
      findings: [],
    },
    home: {
      label: 'Home & hydration',
      icon: '🏠',
      score: 0,
      max: 16,
      findings: [],
    },
    proactive: {
      label: 'Professional maintenance',
      icon: '🩺',
      score: 0,
      max: 14,
      findings: [],
    },
  };

  const oral = categories.oral;
  const movement = categories.movement;
  const metabolic = categories.metabolic;
  const protection = categories.protection;
  const activity = categories.activity;
  const home = categories.home;
  const proactive = categories.proactive;

  // ── ORAL (gum-line biofilm signal) ──
  if (state.gumHealth === 'red_yellow_line') {
    addFinding(oral, 7, {
      title: 'Gum line changes worth a closer look',
      text: `A thin red or yellow line at the gum border usually means plaque biofilm is building up — a classic early sign of oral inflammation. Not a diagnosis, but a clear reason to schedule a dental check while it's still easy to address.`,
      severity: 'amber',
      action: `Book a routine oral exam with your veterinarian to interpret what you're seeing`,
    });
  } else if (state.gumHealth === 'unsure') {
    addFinding(oral, 2, {
      title: 'Oral check still uncertain',
      text: `Many owners find gum lines hard to assess at home — that's normal. A quick vet demo on how to lift the lip safely makes future checks much more useful.`,
      severity: 'note',
      action: 'Ask your clinic to show you a 30-second gum-line check at the next visit',
    });
  }

  // ── MOVEMENT: nails/gait + rest surface ──
  let gaitDed = 0;
  if (state.mobilityGait === 'clicking') {
    gaitDed = isLargeDog ? 6 : 5;
    movement.findings.push({
      title: 'Clicking nails — posture and joint load',
      text: `Nails tapping on hard floors usually means they're long enough to alter how ${name}'s paws meet the ground. Over time this adds quiet joint wear — easy to correct with regular trims.`,
      severity: 'amber',
      action: 'Plan a nail trim schedule and confirm ideal length with your vet or groomer',
    });
  } else if (state.mobilityGait === 'bunny_hop') {
    gaitDed = 9;
    movement.findings.push({
      title: 'Unusual running pattern — worth a professional eye',
      text: `Bunny-hopping or skipping can be play — or compensation for discomfort. Worth a mention to your vet before it becomes a harder problem to address.`,
      severity: 'red',
      action: `Mention this to your veterinarian; they may suggest an orthopedic or rehab consult`,
    });
  }

  let restDed = 0;
  if (state.restSurface === 'soft') {
    restDed = 2;
  } else if (state.restSurface === 'mixed') {
    restDed = 5;
    movement.findings.push({
      title: 'Some naps on hard surfaces',
      text: `If part of ${name}'s rest is on tile or wood, joints don't get full recovery cushioning — especially as they age.`,
      severity: 'note',
      action: 'Add dense foam or orthopedic mats where they already choose to lie down',
    });
  } else if (state.restSurface === 'hard') {
    restDed = 8;
    movement.findings.push({
      title: 'Mostly hard-floor rest',
      text: `Long stretches on hard flooring are rough on elbows, hips, and spine over the years — especially for larger or senior pets.`,
      severity: 'amber',
      action: 'Prioritize at least one supportive bed in their favorite spot',
    });
  }

  if (isSenior && (state.restSurface === 'hard' || state.restSurface === 'mixed')) {
    restDed += 1;
    movement.findings.push({
      title: 'Senior recovery surface',
      text: `Older pets often need more cushioning for the same activity — a bedding upgrade is a simple comfort win.`,
      severity: 'note',
      action: 'Consider orthopedic bedding as part of aging support',
    });
  }

  const moveTotal = Math.min(16, gaitDed + restDed);
  movement.score = moveTotal;
  capCategory(movement);

  // ── METABOLIC (body condition) ──
  if (state.bodyCondition === 'padding') {
    let m = isLargeDog ? 9 : 8;
    if (isSenior) m += 2;
    addFinding(metabolic, Math.min(m, 14), {
      title: 'Body condition: extra padding',
      text: `Hard-to-feel ribs usually mean extra weight — and even modest excess links consistently to shorter, less comfortable senior years. A nudge to start the conversation with your vet, not a judgment.`,
      severity: 'amber',
      action: 'Ask your vet for a body-condition score target and a measured feeding plan',
    });
  } else if (state.bodyCondition === 'unsure') {
    addFinding(metabolic, 2, {
      title: 'Body condition unclear',
      text: `Body-condition scoring is tricky with fluffier coats. A vet or tech can show you the rib-palpation technique in one visit.`,
      severity: 'note',
      action: 'Request a quick body-condition check at your next wellness visit',
    });
  }

  // ── PARASITE PROTECTION GAP ──
  const gapMap = { '0': 0, '1-3': 4, '4-6': 8, '7-9': 11, '10-12': 14 };
  const gap = gapMap[state.parasiteGapMonths] ?? 0;
  protection.score = Math.min(gap, 14);
  if (state.parasiteGapMonths === '1-3') {
    protection.findings.push({
      title: 'Short protection gaps add up',
      text: `Even a few off-months create windows where parasites can establish. Continuity is the core protection principle — not occasional coverage.`,
      severity: 'amber',
      action: 'Set a recurring reminder or auto-ship so doses don\'t slip',
    });
  } else if (state.parasiteGapMonths === '4-6' || state.parasiteGapMonths === '7-9') {
    protection.findings.push({
      title: 'Meaningful protection gap this year',
      text: `Several unprotected months is a significant gap — risk stacks quietly over time, even when nothing is visible yet.`,
      severity: 'red',
      action: 'Talk with your vet about year-round prevention appropriate for your region',
    });
  } else if (state.parasiteGapMonths === '10-12') {
    protection.findings.push({
      title: 'Critical continuity gap',
      text: `${outdoorCat ? 'Outdoor cats face higher exposure — ' : ''}Most of the year without prevention leaves long windows where problems can start before you see symptoms.`,
      severity: 'red',
      action: 'Schedule a parasite-prevention plan with your veterinarian as soon as practical',
    });
  }

  // ── ACTIVITY ──
  const actMap = { yes: 0, mixed: 3, rarely: 7, no: 10 };
  const actDed = actMap[state.dailyActivity] ?? 0;
  activity.score = Math.min(actDed, 12);
  if (state.dailyActivity === 'mixed') {
    activity.findings.push({
      title: 'Inconsistent daily movement or sniff work',
      text: `Panting exercise supports heart health; sniffing games lower stress. When weeks are inconsistent, ${name} misses both more often than needed.`,
      severity: 'note',
      action: 'Block 20 minutes daily — walk, play, or sniff games — and track it for two weeks',
    });
  } else if (state.dailyActivity === 'rarely' || state.dailyActivity === 'no') {
    activity.findings.push({
      title: 'Low daily cardio or enrichment',
      text: `Fitness and mental stimulation are two of the most owner-controlled longevity levers. You don't need perfection — just a repeatable daily baseline.`,
      severity: 'amber',
      action: 'Start small: one sniff walk and one play session daily, then build',
    });
  }

  // ── HOME: chemicals + water ──
  let envDed = 0;
  if (state.homeChemicals === 'occasional') envDed = 3;
  else if (state.homeChemicals === 'regular') envDed = 7;
  else if (state.homeChemicals === 'unsure') envDed = 2;

  let waterDed = 0;
  if (state.waterSource === 'mixed') waterDed = 2;
  else if (state.waterSource === 'tap') waterDed = 5;
  else if (state.waterSource === 'unsure') waterDed = 1;

  const homeTotal = Math.min(16, envDed + waterDed);
  home.score = homeTotal;

  if (state.homeChemicals === 'regular') {
    home.findings.push({
      title: 'Frequent cleaners or scents in living areas',
      text: `Pets live at floor level — noses and paws are closest to what you spray or burn. Reducing harsh chemicals in sleep areas is a simple, meaningful wellness habit.`,
      severity: 'amber',
      action: 'Switch sleep-zone cleaning to pet-safe products your vet recommends',
    });
  } else if (state.homeChemicals === 'occasional') {
    home.findings.push({
      title: 'Occasional chemical or fragrance use',
      text: `Small changes help — ventilating after cleaning, keeping pets out until floors dry.`,
      severity: 'note',
      action: `Rinse paws after heavy floor cleaning if ${name} walks through wet surfaces`,
    });
  }

  if (state.waterSource === 'tap') {
    home.findings.push({
      title: 'Mostly unfiltered tap water',
      text: `Reducing chlorine and mineral load in drinking water can help pets stay better hydrated — which supports kidney health over a lifetime. A simple tweak worth discussing with your vet.`,
      severity: 'note',
      action: `Consider a filtered bowl or fountain; check with your clinic if ${name} has kidney history`,
    });
  }

  // ── PROACTIVE PROFESSIONAL BASELINE ──
  if (state.professionalBaseline === 'neither') {
    proactive.score = 12;
    proactive.findings.push({
      title: 'Maintenance gap: no recent dental or gait screening',
      text: `Professionals catch things home checks miss — specific teeth, asymmetric movement, early wear. A full year without either layer increases the chance small issues quietly compound.`,
      severity: 'amber',
      action: `Ask your vet which screening makes sense first for ${name}'s age and breed`,
    });
  } else if (state.professionalBaseline === 'unsure') {
    proactive.score = 5;
    proactive.findings.push({
      title: 'Unclear professional history',
      text: `Not knowing when the last scaling or gait check happened is common. Records help you coordinate prevention rather than react to surprises.`,
      severity: 'note',
      action: 'Request records or book a wellness visit to reset the timeline',
    });
  }

  capCategory(oral);
  capCategory(metabolic);
  capCategory(protection);
  capCategory(activity);
  capCategory(home);
  capCategory(proactive);

  // ── LONGEVITY SCORE (100 = strong preventive baseline) ──
  const totalDeductions = Object.values(categories).reduce((sum, c) => sum + c.score, 0);
  const totalMax = Object.values(categories).reduce((sum, c) => sum + c.max, 0);
  const longevityScore = Math.max(0, 100 - Math.round((totalDeductions / totalMax) * 100));

  let scoreLabel; let scoreClass;
  if (longevityScore >= 85) {
    scoreLabel = 'Excellent';
    scoreClass = 'excellent';
  } else if (longevityScore >= 68) {
    scoreLabel = 'Good';
    scoreClass = 'good';
  } else if (longevityScore >= 45) {
    scoreLabel = 'Needs attention';
    scoreClass = 'attention';
  } else {
    scoreLabel = 'At risk';
    scoreClass = 'at-risk';
  }

  Object.values(categories).forEach(cat => {
    const deductPct = cat.max > 0 ? cat.score / cat.max : 0;
    cat.catScore = Math.max(0, 100 - Math.round(deductPct * 100));
    if (deductPct <= 0.15) {
      cat.status = 'excellent';
      cat.statusLabel = 'Excellent';
    } else if (deductPct <= 0.35) {
      cat.status = 'good';
      cat.statusLabel = 'Good';
    } else if (deductPct <= 0.55) {
      cat.status = 'attention';
      cat.statusLabel = 'Needs attention';
    } else {
      cat.status = 'at-risk';
      cat.statusLabel = 'At risk';
    }
  });

  const allFindings = [];
  Object.values(categories).forEach(cat => {
    cat.findings.forEach(f => {
      allFindings.push({ ...f, category: cat.label, categoryIcon: cat.icon });
    });
  });

  allFindings.sort((a, b) => (SEVERITY_ORDER[b.severity] || 0) - (SEVERITY_ORDER[a.severity] || 0));
  const priorityInsights = allFindings.slice(0, 6);

  const totalFindings = allFindings.length;

  let costRange;
  if (longevityScore < 50) costRange = '€1,200 – €2,800+';
  else if (longevityScore < 75) costRange = '€500 – €1,500';
  else costRange = '€200 – €600';

  const offerAngle = priorityInsights.length
    ? priorityInsights[0].title
    : 'preventive consistency';

  return {
    name,
    species: state.species,
    pet,
    age: state.age,
    breedNote: state.breedNote || '',
    sizeOrLifestyle: state.sizeOrLifestyle,
    categories,
    longevityScore,
    scoreLabel,
    scoreClass,
    totalFindings,
    priorityInsights,
    costRange,
    offerAngle,
  };
}
