export function renderOfferSection(data) {
  const { name, longevityScore, totalFindings, priorityInsights } = data;
  const isExcellent = longevityScore >= 85;
  const topInsight = !isExcellent && priorityInsights && priorityInsights[0]
    ? priorityInsights[0].title
    : null;

  const monthly = 29;
  const annualTotal = monthly * 8;        // pay for 8, get 12 = 4 months free
  const monthlyYearEquiv = monthly * 12;
  const annualSaving = monthlyYearEquiv - annualTotal; // €116 saved

  const headerSub = isExcellent
    ? `${name}'s doing well — this system keeps it that way, automatically.`
    : topInsight
      ? `Your quiz flagged <strong>${topInsight}</strong>. This is the system that turns that into a consistent habit — before it becomes a bigger problem.`
      : `Based on what you shared, here's everything you need to close the gaps and stay ahead.`;

  return `
  <section class="offer-section" id="offer-section">
    <div class="container-wide">

      <!-- HEADER -->
      <div class="offer-header reveal">
        <div class="offer-badge">Founding Member — First 100 Only</div>
        <h2 class="offer-headline">Your Pet Longevity System</h2>
        <p class="offer-lead">${headerSub}</p>
        <p class="offer-lead offer-lead-muted">Not a vet replacement. The layer <em>between</em> visits that keeps you organized, informed, and consistent — for ${name}.</p>
      </div>

      <!-- WHAT IS / ISN'T -->
      <div class="offer-what-is reveal">
        <h3 class="offer-what-title">Let's be clear about what this is</h3>
        <div class="offer-what-grid">
          <div class="offer-what-col offer-what-yes">
            <p class="offer-what-label">This IS</p>
            <ul class="offer-what-list">
              <li>A personalized system to organize and track ${name}'s care</li>
              <li>Reminders before important things slip through the cracks</li>
              <li>Education so you're more prepared at every vet visit</li>
            </ul>
          </div>
          <div class="offer-what-col offer-what-no">
            <p class="offer-what-label">This is NOT</p>
            <ul class="offer-what-list">
              <li>Medical advice, diagnosis, or treatment</li>
              <li>A replacement for your veterinarian</li>
              <li>An emergency service — call your vet if something's wrong</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- ROI CALLOUT -->
      <div class="roi-callout reveal">
        <div class="roi-top">
          <div class="roi-stat-block">
            <div class="roi-big-num">€2,000</div>
            <div class="roi-big-label">one dental surgery (avg, Vienna)</div>
          </div>
          <div class="roi-vs">vs</div>
          <div class="roi-stat-block">
            <div class="roi-big-num roi-num-green">€${annualTotal}</div>
            <div class="roi-big-label">annual membership</div>
          </div>
        </div>
        <p class="roi-confirmed">We personally confirmed this with tens of vets across Vienna: dental surgeries are among the most common and most expensive unexpected bills pet owners face — and in most cases, preventable with consistent care.</p>
        <div class="roi-result">
          One prevented surgery = <strong>~9 years of membership paid for</strong>
        </div>
        <p class="roi-extra">The same logic applies to joint problems caught early, weight managed before it becomes medical, and parasite damage avoided. For most owners, this membership doesn't cost money over time — <strong>it saves it.</strong> And beyond the money: every prevented problem is also time — healthy, active years with ${name} that you don't get back.</p>
      </div>

      <!-- VALUE STACK -->
      <div class="vstack reveal">
        <p class="vstack-eyebrow">What's included</p>
        <h3 class="vstack-title">Everything in the system — valued at €994+</h3>

        <div class="vs-row">
          <div class="vs-num">1</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Personalized Health Plan + Live Dashboard</span>
              <span class="vs-val"><span class="strike">€197</span></span>
            </div>
            <p class="vs-desc">Built around ${name}'s age, breed, and what you just told us — a real plan for this pet, updated monthly.</p>
            <ul class="vs-bullets">
              <li>Clear daily, weekly, and monthly routines</li>
              <li>Dashboard tracks weight, energy, and consistency in one place</li>
            </ul>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">2</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Smart Reminders + Monthly Report</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">The difference between proactive and reactive care is usually just a reminder at the right time.</p>
            <ul class="vs-bullets">
              <li>Email + SMS alerts for vet check-ups, grooming, parasite prevention, and more</li>
              <li>Timed to ${name}'s schedule — not a generic one-size calendar</li>
            </ul>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">3</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Pet Health Education Library</span>
              <span class="vs-val"><span class="strike">€147</span></span>
            </div>
            <p class="vs-desc">We read the research and send you the parts that actually matter for a pet owner.</p>
            <ul class="vs-bullets">
              <li>Weekly newsletter — practical insights, plain language</li>
              <li>Short videos with Vienna-based vets + practical guides (teeth, enrichment, at-home checks)</li>
            </ul>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">4</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Curated Product Guide + Member Discounts</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">A filtered list of products we've actually researched — dental tools, supplements, enrichment gear — with member discounts where we can negotiate them.</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">5</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Curated Vienna Vet Network + 24/7 Emergency List <span class="vs-founder-tag">Founder Only</span></span>
              <span class="vs-val"><span class="strike">€197</span></span>
            </div>
            <p class="vs-desc">We visited 50+ clinics across Vienna — not Google reviews, actual visits. The places we'd bring our own dogs, organized and ready before you need them.</p>
            <p class="vs-insight">Not medical advice — curated access to the professionals who give it. When something happens, you already know where to go.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">6</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Private Founders Community</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">Owners who care about this stuff — sharing routines and wins, live Q&amp;A with Vienna vets, and direct access to us as founders.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">7</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Trusted Pet Sitter Network</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">Everyone on this list is someone we'd personally leave our own dogs with — vetted through real calls, meetings, and trial stays, with member rates where we can arrange them.</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">8</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Welcome Box + Starter Guides <span class="vs-founder-tag">Founder Only</span></span>
              <span class="vs-val"><span class="strike">€65</span></span>
            </div>
            <p class="vs-desc">A physical starter kit shipped to your door — dental care essentials and personalized guides so you're doing something useful the day it arrives.</p>
          </div>
        </div>

        <div class="vs-total">
          <span>Total value</span>
          <span class="vs-total-amt">€994+</span>
        </div>

        <div class="vs-founder-note">
          <strong>🎁 Founder-only bonuses are for the first 100 members only.</strong> The Welcome Box and the Vienna Vet Network will not be included after the founding period closes.
        </div>
      </div>

      <!-- VISION -->
      <div class="vision-card reveal">
        <p class="vision-label">The big picture</p>
        <blockquote class="vision-quote">"We want pet care to be so simple that no owner ever feels lost again."</blockquote>
        <p class="vision-body">Our goal is one place for everything: ${name}'s health records, vaccination documents, vet history, care routines, reminders, and products — a smart system that knows ${name}'s schedule and keeps you on top of it automatically. Founding members are the people deciding whether this ever gets built. If you believe pet care should be this simple, this is the moment to say so.</p>
        <p class="vision-soon">What's coming next:</p>
        <ul class="vision-list">
          <li>All pet documents and health records stored in one place, smart-synced with your care routines</li>
          <li>Direct vet appointment booking, grooming, and preventive care — all organized in the app</li>
          <li>Trusted services (sitters, products, specialists) under one login — nothing else needed</li>
        </ul>
        <p class="vision-foot">Founding members get everything we build next — automatically, at the same €${monthly}/month locked in today. No upgrades. No extra fees. Ever.</p>
      </div>

      <!-- FOUNDER DEAL -->
      <div class="founder-deal reveal">
        <div class="founder-label">Why founders matter</div>
        <h3>You're deciding if this ever happens.</h3>
        <p class="founder-subtitle">That's not a sales line. It's the truth.</p>
        <p class="founder-deal-body">We started VitaPet because we love our pets and couldn't find a system that made caring for them genuinely simple. Most owners — even the ones who care deeply — are one missed reminder away from a gap that quietly costs years. We want to fix that.</p>
        <div class="founder-exclusives">
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🔒</span>
            <div><strong>€${monthly}/month — locked in forever.</strong> Monthly moves to €69+ after the founding period. Annual will be at least twice the current price. Your rate never moves.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">📦</span>
            <div><strong>Founder-only bonuses.</strong> The Welcome Box and Vienna Vet Network won't be available to standard members once the founding period closes.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🚀</span>
            <div><strong>Every feature we ship next — already included.</strong> Documents, smart sync, booking, new services. As the vision becomes reality, your membership covers it all.</div>
          </div>
        </div>
      </div>

      <!-- URGENCY -->
      <div class="urgency reveal">
        <p class="urgency-head">⏳ <strong>100 founding spots. That's it.</strong></p>
        <p class="urgency-count">Once they fill: monthly moves to <strong>€69+/month</strong>, annual will be <strong>at least twice the current price</strong>, founder bonuses disappear, and Annual Founder Super Boxes are gone permanently. The people who join now lock in a deal that will never exist again.</p>
      </div>

      <!-- PRICING -->
      <div class="pricing-choose reveal" id="pricing">
        <h3 class="pricing-choose-title">Pick your plan</h3>
        <p class="pricing-choose-sub">Annual gives you <strong>4 months completely free</strong> — and the only way to get the Annual Founder Super Box.</p>

        <div class="pricing-grid">
          <div class="price-card price-card-featured">
            <div class="price-card-ribbon">🏆 Best Value — Founding Annual</div>
            <div class="price-card-inner">
              <h4 class="price-card-name">Annual</h4>
              <p class="price-card-tagline">Pay for 8 months. Get 12.</p>
              <p class="price-card-amount"><span class="price-currency">€</span>${annualTotal}<span class="price-card-period">/year</span></p>
              <p class="price-card-compare">That's €${(annualTotal / 12).toFixed(2)}/month — <span class="price-save">4 months free, save €${annualSaving}</span></p>
              <ul class="price-card-perks">
                <li>4 full months completely free</li>
                <li>Full system — all 8 components</li>
                <li>Welcome Box + Vienna Vet Network (founder only)</li>
                <li>Founding rate locked for every renewal</li>
              </ul>
              <div class="partner-vault">
                <p class="partner-vault-badge">🎁 Annual Founders Only · Very Limited</p>
                <p class="partner-vault-title">Annual Founder Super Box</p>
                <p class="partner-vault-desc">A one-of-a-kind physical box from our local partners — <strong>premium toys and treats you won't find in any store</strong>. Built exclusively as a thank you to annual founding members. There is no other way to get one. When they're gone, they're gone permanently.</p>
              </div>
              <button class="btn btn-green btn-lg btn-full" type="button" data-action="claim" data-plan="annual" data-name="${name}">
                Join Annual — €${annualTotal}/year + Founder Super Box →
              </button>
            </div>
          </div>

          <div class="price-card price-card-secondary">
            <div class="price-card-inner">
              <h4 class="price-card-name">Monthly</h4>
              <p class="price-card-tagline">Same system. Pay month to month.</p>
              <p class="price-card-amount price-card-amount-sm"><span class="price-currency">€</span>${monthly}<span class="price-card-period">/month</span></p>
              <p class="price-card-compare">Cancel anytime · founder rate locked</p>
              <ul class="price-card-perks">
                <li>Full digital access — all 8 components</li>
                <li>Welcome Box + Vienna Vet Network (founder only)</li>
                <li class="perk-missing">Annual Founder Super Box — annual only</li>
              </ul>
              <p class="price-card-note">Start here and upgrade to annual anytime while founding spots and Super Boxes last.</p>
              <button class="btn btn-outline btn-full" type="button" data-action="claim" data-plan="monthly" data-name="${name}">
                Join Monthly — €${monthly}/month →
              </button>
            </div>
          </div>
        </div>

        <p class="price-footnote">Annual Founder Super Boxes are strictly limited and reserved for annual founding members only. Start monthly and upgrade any time while boxes remain.</p>
      </div>

      <!-- GUARANTEE -->
      <div class="guarantee reveal">
        <div class="guarantee-icon">🛡️</div>
        <h3>30-Day Money-Back Guarantee</h3>
        <p>Try the full system for 30 days. If it doesn't add real value to your life with ${name} — for any reason — we refund your first payment in full. No hoops. <strong>Keep anything we already shipped.</strong></p>
      </div>

      <!-- FINAL CTA -->
      <div class="final-cta reveal text-center">
        <h3 class="final-headline">More healthy years with ${name}.<br>That's what this is really about.</h3>
        <p class="final-sub">Most owners care deeply. They just don't have a system. This is the system — and you're deciding if it gets built.</p>
        <button class="btn btn-green btn-lg" type="button" data-action="claim" data-plan="annual" data-name="${name}">
          Join Annual — €${annualTotal}/year + Founder Super Box →
        </button>
        <div class="trust-row">
          <span>🔒 Secure checkout</span>
          <span>🛡️ 30-day guarantee</span>
          <span>↩️ Cancel anytime</span>
        </div>
        <p class="final-monthly-note">Rather start monthly? <button class="link-btn" type="button" data-action="claim" data-plan="monthly" data-name="${name}">Join at €${monthly}/month →</button></p>
      </div>

      <!-- FAQ -->
      <div class="faq-block reveal">
        <h3 class="text-center">Common questions</h3>
        <div class="faq-list">

          <div class="faq-item">
            <div class="faq-q">Is this medical advice?<span class="faq-toggle">+</span></div>
            <div class="faq-a">No. VitaPet is an organization and education tool. We help you build consistent habits, track routines, and understand pet health research. We are not vets, and nothing here replaces professional veterinary care. Always go to your vet for medical decisions.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">Why go annual instead of monthly?<span class="faq-toggle">+</span></div>
            <div class="faq-a">You pay for 8 months and get 12 — that's 4 months completely free, saving €${annualSaving}. But the real reason is the Annual Founder Super Box: a curated physical box of premium toys and treats from local partners you genuinely cannot buy anywhere. We built a very small number, exclusively for annual founding members, as a proper thank you. When they're gone, they're gone permanently. On top of that, annual will be at least twice the current price after the founding period ends.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">What's in the Annual Founder Super Box?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Premium toys and treats sourced from local Vienna partners — items that don't exist in pet stores or online. Curated specifically for this group as our way of saying thank you to the people who decided this should exist. Quantity is very small and intentionally limited.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">What do I get access to on day one?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Immediately: your personalized health plan, live dashboard, smart reminders, education library, product vault, and community. Your Welcome Box and Vienna Vet Network ship separately. Annual founding members get their Founder Super Box reserved and shipped as soon as possible.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">Can I actually cancel anytime?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Yes. Monthly members can cancel any time — no notice, no fees. Annual members can cancel within 30 days for a full refund under our guarantee. After 30 days, the annual fee is non-refundable but access runs until year-end.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">${name} is already in good health. Is this still worth it?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Healthy is the best time to start. The things that shorten pet lifespans usually build slowly and quietly — the earlier you have a system tracking them, the better position you're in. Maintaining is always easier than catching up. And at €${monthly}/month locked in, you're paying today's price for a product that's only going to get more valuable.</div>
          </div>

        </div>
      </div>

      <p class="legal-foot text-center">VitaPet provides educational tools only — not veterinary advice, diagnosis, or treatment. Always consult a licensed veterinarian for your pet's health. Educational content references published veterinary research.</p>

    </div>
  </section>
  `;
}
