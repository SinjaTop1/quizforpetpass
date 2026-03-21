export function renderOfferSection(data) {
  const { name, longevityScore, totalFindings, priorityInsights } = data;
  const isExcellent = longevityScore >= 85;
  const topInsight = !isExcellent && priorityInsights && priorityInsights[0]
    ? priorityInsights[0].title
    : null;

  const monthly = 29;
  const annualTotal = monthly * 10;
  const monthlyYearEquiv = monthly * 12;
  const annualSaving = monthlyYearEquiv - annualTotal;

  const headerSub = isExcellent
    ? `${name}'s doing well — this system keeps it that way, automatically.`
    : topInsight
      ? `Your quiz flagged <strong>${topInsight}</strong>. This is the system that helps you turn that into a consistent habit — so it doesn't become a bigger problem later.`
      : `Based on what you shared, here's everything you need to close the gaps and stay ahead of them.`;

  return `
  <section class="offer-section" id="offer-section">
    <div class="container-wide">

      <!-- HEADER -->
      <div class="offer-header reveal">
        <div class="offer-badge">Founding Member — First 100 Only</div>
        <h2 class="offer-headline">Your Pet Longevity System</h2>
        <p class="offer-lead">${headerSub}</p>
        <p class="offer-lead offer-lead-muted">Not a vet replacement. The layer <em>between</em> visits that keeps you organized, informed, and consistent — for ${name}.</p>
        <p class="offer-teaser">Total value: <strong>€994+</strong></p>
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
            <p class="vs-desc">Built around ${name}'s age, breed, and what you just told us. Not a generic checklist — a plan for this pet.</p>
            <ul class="vs-bullets">
              <li>Clear daily, weekly, and monthly routines</li>
              <li>Updates every month as ${name} gets older or things change</li>
              <li>Dashboard tracks weight, energy, and consistency in one place</li>
            </ul>
            <p class="vs-insight">Your Longevity Score recalculates monthly. You'll always know where ${name} stands — and exactly what to do next.</p>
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
              <li>Monthly summary showing what you stayed consistent with</li>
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
              <li>Short videos with Vienna-based vets on real, specific topics</li>
              <li>Guides: teeth brushing, enrichment games, at-home checks, nutrition, and more</li>
            </ul>
            <p class="vs-insight">Educational only — not medical advice. But it makes you a far better advocate for ${name} at every vet visit.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">4</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Curated Product Guide + Member Discounts</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">A filtered list of products we've actually researched — with a plain-English "why this exists" for each one.</p>
            <ul class="vs-bullets">
              <li>Dental tools, supplements, enrichment gear — no mystery ingredients</li>
              <li>Member discounts where we can negotiate them</li>
            </ul>
            <p class="vs-insight">Saves you hours of research and expensive guesswork.</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">5</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Curated Vienna Vet Network + 24/7 Emergency List <span class="vs-founder-tag">Founder Only</span></span>
              <span class="vs-val"><span class="strike">€197</span></span>
            </div>
            <p class="vs-desc">We personally visited 50+ clinics across Vienna. Not Google reviews — actual visits, real conversations, side-by-side comparisons.</p>
            <ul class="vs-bullets">
              <li>A short, trusted list of the best clinics by specialty</li>
              <li>24/7 emergency contacts, organized before you need them</li>
              <li>The places we would bring our own dogs</li>
            </ul>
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
            <p class="vs-desc">A private group of owners who care about this stuff — sharing routines, questions, and real wins.</p>
            <ul class="vs-bullets">
              <li>Live Q&amp;A sessions and talks with Vienna vets</li>
              <li>Direct access to us — the founders — for as long as you're a member</li>
            </ul>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">7</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Trusted Pet Sitter Network</span>
              <span class="vs-val"><span class="strike">€97</span></span>
            </div>
            <p class="vs-desc">Everyone on this list is someone we'd personally leave our own dogs with. Not a platform — our own vetted circle.</p>
            <ul class="vs-bullets">
              <li>Sitters we know through real calls, meetings, and trial stays</li>
              <li>Member rates available where we can arrange them</li>
            </ul>
            <p class="vs-insight">Peace of mind when you travel is worth a lot when you love your pet.</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">8</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Welcome Box + Starter Guides <span class="vs-founder-tag">Founder Only</span></span>
              <span class="vs-val"><span class="strike">€65</span></span>
            </div>
            <p class="vs-desc">A physical starter kit shipped to your door — dental care essentials, the tools you actually need from day one, and a personalized nutrition guide for ${name}.</p>
            <p class="vs-insight">So you start doing something the day it arrives — not two weeks later.</p>
          </div>
        </div>

        <div class="vs-total">
          <span>Total value</span>
          <span class="vs-total-amt">€994+</span>
        </div>

        <div class="vs-founder-note">
          <strong>🎁 Founder-only bonuses are for the first 100 members only.</strong> The Welcome Box and the Vienna Vet Network will not be included in the standard membership after the founding period closes.
        </div>
      </div>

      <!-- VISION -->
      <div class="vision-card reveal">
        <p class="vision-label">Where this is going</p>
        <blockquote class="vision-quote">"We're building the one place where everything for your pet lives — and you're getting in on the ground floor."</blockquote>
        <p class="vision-body">Vet bookings. Grooming. Trusted services. Pet sitters. Products. One app that handles all of it. That's what we're building.</p>
        <p class="vision-soon">Already on the roadmap:</p>
        <ul class="vision-list">
          <li>Direct vet appointment booking</li>
          <li>Grooming and dental care scheduling</li>
          <li>Vetted local services with member rates</li>
          <li>More sitters, more cities, more partners</li>
        </ul>
        <p class="vision-foot">Founding members get everything we ship next — automatically, at the same €${monthly}/month locked in today.</p>
      </div>

      <!-- FOUNDER DEAL -->
      <div class="founder-deal reveal">
        <div class="founder-label">The Founder Deal</div>
        <h3>Why acting now matters.</h3>
        <p class="founder-subtitle">We're early. We need founding members to build this properly — and we're making it worth it for the people who get in first.</p>
        <div class="founder-exclusives">
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🔒</span>
            <div><strong>€${monthly}/month — locked in forever.</strong> After the founding period, new members pay €69+/month. Your price never moves — even as the product gets more valuable.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">📦</span>
            <div><strong>Founder-only bonuses.</strong> The Welcome Box and Vienna Vet Network won't be bundled into the standard membership once the founding period ends.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🚀</span>
            <div><strong>Every feature we ship next — included.</strong> Vet booking, grooming scheduling, new services. As the product grows, your membership grows with it. No upgrades, no extra charges.</div>
          </div>
        </div>
        <p class="founder-means"><strong>For context:</strong> one routine vet check-up or dental cleaning already costs more than €${monthly}. This system is built to help you need fewer reactive visits — and get more out of every planned one.</p>
      </div>

      <!-- PRICING -->
      <div class="pricing-choose reveal" id="pricing">
        <h3 class="pricing-choose-title">Pick your plan</h3>
        <p class="pricing-choose-sub">Annual saves you <strong>€${annualSaving}</strong> and comes with a physical box of exclusive products you can't buy anywhere.</p>

        <div class="pricing-grid">
          <div class="price-card price-card-featured">
            <div class="price-card-ribbon">🏆 Best Value — Founding Annual</div>
            <div class="price-card-inner">
              <h4 class="price-card-name">Annual</h4>
              <p class="price-card-tagline">Pay for 10 months. Get 12.</p>
              <p class="price-card-amount"><span class="price-currency">€</span>${annualTotal}<span class="price-card-period">/year</span></p>
              <p class="price-card-compare">That's €${(annualTotal / 12).toFixed(2)}/month — <span class="price-save">save €${annualSaving}</span></p>
              <ul class="price-card-perks">
                <li>2 full months completely free</li>
                <li>Full system — all 8 components</li>
                <li>Welcome Box + Vienna Vet Network (founder only)</li>
                <li>Founding rate locked for every renewal</li>
              </ul>
              <div class="partner-vault">
                <p class="partner-vault-badge">🎁 Annual Founders Only · Very Limited</p>
                <p class="partner-vault-title">Partner Vault Box</p>
                <p class="partner-vault-desc">A curated physical box from our local partners — <strong>premium toys and treats you won't find in any store</strong>. We sourced these exclusively for founding annual members. We have a very limited number. When they're gone, they're gone.</p>
              </div>
              <button class="btn btn-green btn-lg btn-full" type="button" data-action="claim" data-plan="annual" data-name="${name}">
                Start Annual — €${annualTotal}/year + Partner Vault Box →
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
                <li class="perk-missing">Partner Vault Box not included</li>
              </ul>
              <p class="price-card-note">Start monthly and upgrade to annual anytime while founding spots last.</p>
              <button class="btn btn-outline btn-full" type="button" data-action="claim" data-plan="monthly" data-name="${name}">
                Start Monthly — €${monthly}/month →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="price-footnote-row reveal">
        <p class="price-footnote">Partner Vault Boxes are strictly limited and go to annual founding members first. If you start monthly, you can upgrade before they run out.</p>
      </div>

      <!-- GUARANTEE -->
      <div class="guarantee reveal">
        <div class="guarantee-icon">🛡️</div>
        <h3>30-Day Money-Back Guarantee</h3>
        <p>Try the full system for 30 days. If it doesn't add real value to your life with ${name} — for any reason — we refund your first payment in full. No hoops. <strong>Keep anything we already shipped.</strong></p>
      </div>

      <!-- URGENCY -->
      <div class="urgency reveal">
        <p class="urgency-head">⏳ <strong>100 founding spots total.</strong></p>
        <p class="urgency-count">When they fill: price moves to <strong>€69+/month</strong>, founder bonuses disappear, and Partner Vault Boxes are gone. First annual members to join get first boxes — a small number remain.</p>
      </div>

      <!-- FINAL CTA -->
      <div class="final-cta reveal text-center">
        <h3 class="final-headline">More healthy years with ${name}.<br>That's what this is really about.</h3>
        <p class="final-sub">Most owners care deeply. They just don't have a system. This is the system.</p>
        <button class="btn btn-green btn-lg" type="button" data-action="claim" data-plan="annual" data-name="${name}">
          Start Annual — €${annualTotal}/year + Partner Vault Box →
        </button>
        <div class="trust-row">
          <span>🔒 Secure checkout</span>
          <span>🛡️ 30-day guarantee</span>
          <span>↩️ Cancel anytime</span>
        </div>
        <p class="final-monthly-note">Prefer monthly? <button class="link-btn" type="button" data-action="claim" data-plan="monthly" data-name="${name}">Start at €${monthly}/month →</button></p>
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
            <div class="faq-a">You pay for 10 months and get 12 — saving €${annualSaving}. But the bigger reason is the Partner Vault Box: a curated physical box of premium toys and treats from local partners. These don't sell in any store. We made a limited number specifically for founding annual members. Monthly members don't get it. Once it's gone, it's gone.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">What's actually in the Partner Vault Box?<span class="faq-toggle">+</span></div>
            <div class="faq-a">High-quality toys and treats we sourced from local Vienna partners — items you genuinely won't find on Amazon or in pet stores. We kept the quantity very small on purpose. Think of it as a real "thank you" for being one of the first people to believe in this.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">What do I get access to on day one?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Immediately: your personalized health plan, the live dashboard, smart reminders, the education library, the product vault, and the community. Your Welcome Box and Vienna Vet Network ship separately. Annual founding members also get their Partner Vault Box reserved and shipped as soon as possible.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">Can I actually cancel anytime?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Yes. Monthly members can cancel any time — no notice, no fees. Annual members can cancel within 30 days for a full refund under our guarantee. After 30 days, the annual fee is non-refundable but your access runs until the end of the year.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">${name} is already in good health. Is this still worth it?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Healthy is actually the best time to start. The things that shorten pet lifespans usually build slowly and quietly — and the earlier you have a system tracking them, the better position you're in. Maintaining is always easier than catching up. And at €29/month locked in, you're paying today's price for a product that's only going to get more valuable.</div>
          </div>

        </div>
      </div>

      <p class="legal-foot text-center">VitaPet provides educational tools only — not veterinary advice, diagnosis, or treatment. Always consult a licensed veterinarian for your pet's health. Educational content references published veterinary research.</p>

    </div>
  </section>
  `;
}
