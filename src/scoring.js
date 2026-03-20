/*
  Pet Longevity Score engine.
  Analyzes quiz state, computes a 0–100 longevity score (higher = better),
  and generates per-category recommendations.
*/

export function analyzeResults(state) {
  const categories = {
    dental:    { label: 'Dental Health',        icon: '🦷', score: 0, max: 16, findings: [] },
    mobility:  { label: 'Mobility & Joints',    icon: '🦴', score: 0, max: 14, findings: [] },
    parasites: { label: 'Parasite Protection',  icon: '🛡️', score: 0, max: 12, findings: [] },
    vetcare:   { label: 'Veterinary Care',      icon: '🩺', score: 0, max: 12, findings: [] },
    signals:   { label: 'Health Signals',       icon: '⚠️', score: 0, max: 15, findings: [] },
  };

  const name = state.name;
  const pet = state.species === 'cat' ? 'cat' : 'dog';
  const isOlder = ['8–10', '11+'].includes(state.age);

  // ── DENTAL ──
  const dental = categories.dental;
  if (state.dentalVisual === 'yellowing') {
    dental.score += 4;
    dental.findings.push({
      title: 'Early Plaque & Tartar Buildup',
      text: `The yellowing near ${name}'s gum line is early plaque and tartar formation. Without intervention, this progresses to periodontal disease — a condition veterinary research has directly linked to reduced lifespan in ${pet}s. The bacteria doesn't stay in the mouth; over time, it enters the bloodstream and places chronic stress on the heart and kidneys.`,
      severity: 'amber',
      action: 'Professional dental assessment within 30 days to establish a baseline',
    });
  } else if (state.dentalVisual === 'red') {
    dental.score += 8;
    dental.findings.push({
      title: 'Active Gum Inflammation Detected',
      text: `Red gums indicate active bacterial infection — and this is not just a dental issue. The bacteria enters the bloodstream through inflamed tissue and begins to colonize the heart valves, kidneys, and liver. Veterinary internists call this the "Silent Phase" because organ degradation is happening with no visible symptoms. Peer-reviewed veterinary research links untreated periodontal disease to measurably shorter lifespans due to this systemic damage.`,
      severity: 'red',
      action: 'Urgent: professional dental examination recommended within 2 weeks',
    });
  }

  const seriousSymptoms = state.dentalSymptoms.filter(s => s !== 'none');
  if (seriousSymptoms.length > 0) {
    dental.score += Math.min(seriousSymptoms.length * 2, 5);
    const symptomLabels = {
      bad_breath: 'persistent bad breath',
      chewing: 'difficulty chewing',
      drooling: 'excessive drooling',
      pawing: 'pawing at the mouth',
    };
    const named = seriousSymptoms.map(s => symptomLabels[s]).filter(Boolean);
    if (named.length) {
      dental.findings.push({
        title: `Behavioral Dental Symptoms: ${named.join(', ')}`,
        text: `These symptoms often indicate that dental disease has progressed beyond the early stage. ${named.includes('persistent bad breath') ? 'Bad breath in pets is NOT normal — it\'s typically the first noticeable sign of periodontal disease, a condition that affects the whole body over time.' : ''} Each day without intervention allows the underlying bacterial load to increase, placing growing strain on ${name}'s organs and long-term health.`,
        severity: seriousSymptoms.length >= 2 ? 'red' : 'amber',
        action: 'Discuss these symptoms with a veterinarian — earlier is always better',
      });
    }
  }

  if (state.dentalCare === 'sometimes') {
    dental.score += 1;
  } else if (state.dentalCare === 'no') {
    dental.score += 3;
    dental.findings.push({
      title: 'No Home Dental Care Routine',
      text: `Without regular brushing or dental treats, plaque hardens into tartar within 72 hours. Daily dental care is one of the most effective ways to protect against periodontal disease — which affects up to ${pet === 'dog' ? '80% of dogs' : '70% of cats'} by age 3 and is a leading contributor to reduced lifespan. This is one of the easiest longevity interventions available.`,
      severity: 'amber',
      action: 'Start enzyme dental treats or brushing 3–4 times per week',
    });
  }

  // ── MOBILITY ──
  const mobility = categories.mobility;
  if (state.nailSound === 'clicking') {
    mobility.score += 4;
    mobility.findings.push({
      title: 'Nail Overgrowth Affecting Posture',
      text: `Clicking nails mean ${name}'s nails are long enough to alter paw positioning with every step. This creates chronic joint stress that compounds over months and years. Reduced mobility leads to less exercise, weight gain, and a cascade of health effects that shorten active, healthy lifespan. Orthopedic vets consider this one of the most preventable contributors to early-onset joint disease.`,
      severity: 'amber',
      action: 'Professional nail trim needed; maintain every 2–3 weeks going forward',
    });
  } else if (state.nailSound === 'bunny') {
    mobility.score += 7;
    mobility.findings.push({
      title: 'Compensatory Gait Pattern Detected',
      text: `"Bunny hopping" is a compensatory movement — ${name} is redistributing weight to avoid pain. This is NOT normal play behavior. Without gait analysis and intervention, the underlying joint degeneration will continue to progress, reducing ${name}'s comfortable mobility, independence, and ultimately quality and length of life.`,
      severity: 'red',
      action: 'Professional gait analysis recommended within 2 weeks',
    });
  }

  const mobilityIssues = state.mobilitySymptoms.filter(s => s !== 'none');
  if (mobilityIssues.length > 0) {
    mobility.score += Math.min(mobilityIssues.length * 2, 6);
    const issueLabels = {
      stiffness: 'morning stiffness',
      reluctant_jump: 'reluctance to jump',
      slower: 'reduced walking pace',
      stairs: 'difficulty with stairs',
    };
    const named = mobilityIssues.map(s => issueLabels[s]).filter(Boolean);
    if (named.length) {
      mobility.findings.push({
        title: `Mobility Changes: ${named.join(', ')}`,
        text: `These behavioral changes are early indicators of joint discomfort. ${pet === 'cat' ? 'Cats are masters at hiding pain — if you\'re noticing changes, the condition has likely been developing for months.' : 'Dogs often mask pain until it becomes severe.'} Mobility is one of the strongest predictors of longevity in pets. Early physiotherapy intervention can preserve comfortable movement for years longer.`,
        severity: mobilityIssues.length >= 2 ? 'red' : 'amber',
        action: 'Discuss joint health with a vet; consider a physiotherapy screening',
      });
    }
  }

  if (isOlder) {
    mobility.score += 1;
  }

  // ── PARASITES ──
  const parasites = categories.parasites;
  if (state.parasiteFreq === 'mostly') {
    parasites.score += 3;
    parasites.findings.push({
      title: 'Inconsistent Monthly Coverage',
      text: `Even occasional gaps create windows of vulnerability. Heartworm larvae transmitted by a single mosquito bite during a "gap month" take 6 months to become detectable. Once established, heartworm causes permanent cardiovascular damage — the kind that reduces a pet's lifespan even after successful treatment. Consistency is what protects long-term health.`,
      severity: 'amber',
      action: 'Set a recurring monthly reminder or switch to auto-delivery',
    });
  } else if (state.parasiteFreq === 'seasonal') {
    parasites.score += 6;
    parasites.findings.push({
      title: 'Seasonal-Only Protection',
      text: `${name} is unprotected for approximately 6–8 months of the year. Many parasites remain active in mild winters. Heartworm, tick-borne diseases, and intestinal parasites all cause cumulative organ damage that compounds over time — gradually weakening the heart, liver, and kidneys. Year-round protection isn't about convenience; it's about preserving ${name}'s organ health for the long term.`,
      severity: 'red',
      action: 'Switch to year-round monthly prevention immediately',
    });
  } else if (state.parasiteFreq === 'rarely') {
    parasites.score += 9;
    parasites.findings.push({
      title: 'Critical Parasite Protection Gap',
      text: `${name} is essentially unprotected against heartworm, ticks, fleas, and intestinal worms. Each of these can cause damage that shortens lifespan — heartworm attacks the cardiovascular system, tick-borne diseases cause chronic organ inflammation, and intestinal parasites deplete nutrients the body needs for healthy aging. This is one of the highest-impact longevity interventions you can make.`,
      severity: 'red',
      action: 'Start a comprehensive monthly parasite prevention protocol',
    });
  }

  if (state.environment === 'parks') {
    parasites.score += 1;
  } else if (state.environment === 'rural') {
    parasites.score += 3;
    if (state.parasiteFreq !== 'monthly') {
      parasites.findings.push({
        title: 'High-Exposure Environment Without Full Protection',
        text: `Rural and countryside environments have significantly higher concentrations of ticks, fleas, and wildlife-carried parasites. Without consistent monthly protection, ${name} faces elevated and ongoing exposure to organisms that cause cumulative, life-shortening organ damage.`,
        severity: 'red',
        action: 'Monthly year-round protection is essential for rural pets',
      });
    }
  }

  // ── VET CARE ──
  const vetcare = categories.vetcare;
  if (state.lastVetVisit === '6to12') {
    vetcare.score += 2;
  } else if (state.lastVetVisit === '1to2') {
    vetcare.score += 5;
    vetcare.findings.push({
      title: 'Overdue Wellness Examination',
      text: `It's been over a year since ${name}'s last check-up. Pets age at an accelerated rate — depending on breed and size, a single year without examination can be equivalent to several human years without seeing a doctor. Many conditions that affect lifespan (early kidney decline, dental disease, weight changes) are only detectable through professional assessment. Early detection is the foundation of a longer life.`,
      severity: 'amber',
      action: 'Schedule a comprehensive wellness exam',
    });
  } else if (state.lastVetVisit === '2plus') {
    vetcare.score += 8;
    vetcare.findings.push({
      title: 'Significantly Overdue Veterinary Care',
      text: `Over two years without professional examination means ${name} has had no baseline health data collected during a critical period. Conditions that shorten lifespan — kidney decline, cardiac changes, metabolic shifts — develop silently. Without regular data, there's no way to detect them early, and early detection is what gives veterinary medicine its greatest power to extend life.`,
      severity: 'red',
      action: 'Comprehensive health screening strongly recommended',
    });
  }

  if (state.vaccinationStatus === 'unsure') {
    vetcare.score += 2;
    vetcare.findings.push({
      title: 'Vaccination Status Uncertain',
      text: `Not knowing whether ${name}'s vaccinations are current is itself a risk factor. Lapsed vaccinations expose ${name} to parvovirus, leptospirosis, and other infections that can cause severe illness and, in some cases, are fatal. Vaccination is one of the most proven life-extending interventions in veterinary medicine.`,
      severity: 'amber',
      action: 'Request vaccination records from your vet to verify status',
    });
  } else if (state.vaccinationStatus === 'overdue' || state.vaccinationStatus === 'notsure') {
    vetcare.score += 4;
    vetcare.findings.push({
      title: 'Vaccinations Likely Lapsed',
      text: `Gaps in the vaccination schedule leave ${name} vulnerable to preventable diseases — some of which are fatal and all of which cause stress on the body that affects long-term health. Core vaccines (parvo, distemper, rabies, lepto) require timely boosters to maintain protection. Keeping them current is among the simplest ways to protect ${name}'s lifespan.`,
      severity: 'red',
      action: 'Vaccination catch-up protocol needed — contact your vet',
    });
  }

  // ── HEALTH SIGNALS ──
  const signals = categories.signals;
  const warningItems = state.warningSignals.filter(s => s !== 'none');

  if (warningItems.length > 0) {
    signals.score += Math.min(warningItems.length * 2, 10);

    const signalDetails = {
      thirst: { title: 'Increased Thirst', text: 'Excessive water intake can indicate kidney disease, diabetes, or Cushing\'s disease — conditions that, when caught early, can be managed to preserve years of healthy life. Left undetected, they quietly erode organ function.', severity: 'red' },
      appetite: { title: 'Appetite Changes', text: 'Eating more or less than normal can signal metabolic shifts, dental pain, or gastrointestinal issues. These changes often reflect underlying conditions that affect long-term health trajectory.', severity: 'amber' },
      coat: { title: 'Coat Quality Changes', text: 'A duller coat or increased shedding often reflects nutritional deficiency, hormonal imbalance, or internal health issues. Coat quality is a visible indicator of what\'s happening inside the body.', severity: 'amber' },
      energy: { title: 'Reduced Energy', text: 'Less interest in activity can indicate pain, metabolic disease, or cardiac changes. Reduced activity also accelerates muscle loss and weight gain — both of which shorten lifespan independently.', severity: 'amber' },
      bathroom: { title: 'Bathroom Habit Changes', text: 'Changes in urination or defecation patterns are among the earliest detectable signs of kidney disease, diabetes, and GI conditions — all of which affect lifespan when left unmanaged.', severity: 'red' },
      sleeping: { title: 'Increased Sleeping', text: 'While some increase is normal with age, sudden changes can indicate pain, hypothyroidism, or systemic illness. Identifying the cause early protects long-term health and quality of life.', severity: 'amber' },
      anxious: { title: 'Anxiety or Restlessness', text: 'New anxiety can indicate undiagnosed pain (especially joint or dental), cognitive decline, or sensory loss. Addressing the root cause preserves comfort and wellbeing in later years.', severity: 'amber' },
    };

    warningItems.forEach(item => {
      const detail = signalDetails[item];
      if (detail) {
        signals.findings.push({
          title: detail.title,
          text: detail.text,
          severity: detail.severity,
          action: 'Mention this to your veterinarian — early attention is always better',
        });
      }
    });
  }

  if (state.approach === 'reactive') {
    signals.score += 3;
  } else if (state.approach === 'trybest') {
    signals.score += 1;
  }

  if (state.financialPrep === 'strain') {
    signals.score += 2;
  }

  // ── CALCULATE LONGEVITY SCORE (100 = excellent, 0 = critical) ──
  const totalDeductions = Object.values(categories).reduce((sum, c) => sum + c.score, 0);
  const totalMax = Object.values(categories).reduce((sum, c) => sum + c.max, 0);
  const longevityScore = Math.max(0, 100 - Math.round((totalDeductions / totalMax) * 100));

  let scoreLabel, scoreClass;
  if (longevityScore >= 85) {
    scoreLabel = 'Excellent';
    scoreClass = 'excellent';
  } else if (longevityScore >= 65) {
    scoreLabel = 'Good';
    scoreClass = 'good';
  } else if (longevityScore >= 40) {
    scoreLabel = 'Needs Attention';
    scoreClass = 'attention';
  } else {
    scoreLabel = 'At Risk';
    scoreClass = 'at-risk';
  }

  Object.values(categories).forEach(cat => {
    const deductPct = cat.max > 0 ? cat.score / cat.max : 0;
    cat.catScore = Math.max(0, 100 - Math.round(deductPct * 100));
    if (deductPct <= 0.15) { cat.status = 'excellent'; cat.statusLabel = 'Excellent'; }
    else if (deductPct <= 0.35) { cat.status = 'good'; cat.statusLabel = 'Good'; }
    else if (deductPct <= 0.55) { cat.status = 'attention'; cat.statusLabel = 'Needs Attention'; }
    else { cat.status = 'at-risk'; cat.statusLabel = 'At Risk'; }
  });

  const totalFindings = Object.values(categories).reduce((sum, c) => sum + c.findings.length, 0);

  let costRange;
  if (longevityScore < 50) costRange = '€1,200 – €2,800+';
  else if (longevityScore < 75) costRange = '€500 – €1,500';
  else costRange = '€200 – €600';

  return {
    name,
    species: state.species,
    pet,
    age: state.age,
    categories,
    longevityScore,
    scoreLabel,
    scoreClass,
    totalFindings,
    costRange,
    approach: state.approach,
    financialPrep: state.financialPrep,
  };
}
