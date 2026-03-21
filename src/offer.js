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

      <!-- VALUE EQUATION -->
      <div class="value-equation reveal">
        <div class="veq-header">
          <span class="veq-icon">🦷</span>
          <div>
            <p class="veq-label">The number that puts everything in perspective</p>
            <h3 class="veq-title">One prevented dental surgery = up to €2,000 saved</h3>
          </div>
        </div>
        <p class="veq-body">We personally talked to tens of vets across Vienna to confirm this. Dental surgeries in dogs and cats are <strong>one of the most common — and most expensive — unexpected costs pet owners face</strong>. The bills regularly run between €800 and €2,000+. And in the vast majority of cases, the vet will tell you the same thing: it could have been prevented with consistent at-home care and earlier professional attention.</p>
        <p class="veq-body">That's not hypothetical. That's what vets across this city told us, again and again.</p>
        <div class="veq-math">
          <div class="veq-math-row">
            <span class="veq-math-label">One prevented dental surgery</span>
            <span class="veq-math-value veq-green">up to €2,000 saved</span>
          </div>
          <div class="veq-math-row">
            <span class="veq-math-label">Annual membership (founding price)</span>
            <span class="veq-math-value">€${annualTotal}/year</span>
          </div>
          <div class="veq-math-row veq-math-result">
            <span class="veq-math-label">That's your membership paid for</span>
            <span class="veq-math-value veq-green"><strong>almost 9 years</strong></span>
          </div>
        </div>
        <p class="veq-foot">And that's just dental. The same logic applies to joint problems caught early, parasite damage avoided, weight managed before it becomes a medical issue. This membership doesn't cost money over time — <strong>for most owners, it saves it. Significantly.</strong></p>
        <p class="veq-foot">Beyond the money: every one of those preventable problems also has a cost that doesn't show up on any bill — time. Healthy, active, comfortable years with your pet that you don't get back once they're gone.</p>
      </div>

      <!-- VISION -->
      <div class="vision-card reveal">
        <p class="vision-label">The big picture</p>
        <blockquote class="vision-quote">"We want pet care to be so simple and accessible that no owner ever feels lost again."</blockquote>
        <p class="vision-body">Right now, looking after your pet properly means juggling reminders in your head, documents scattered across different places, half-remembered vet advice, and products you're not sure actually work. We want to change all of that.</p>
        <p class="vision-body">The goal is one place for everything: ${name}'s health records, vaccination documents, vet history, care routines, reminders, and products. A smart system that knows ${name}'s schedule and keeps you on top of it — automatically. You won't need anything else.</p>
        <p class="vision-soon">What's coming next:</p>
        <ul class="vision-list">
          <li>All pet documents and health records stored securely in one place</li>
          <li>Smart sync that coordinates reminders, vet visits, and care routines</li>
          <li>Direct vet appointment booking from the app</li>
          <li>Preventive care made accessible — grooming, dental, check-ups, all organized for you</li>
          <li>Products, sitters, and trusted services — one membership, one login</li>
        </ul>
        <p class="vision-foot">This is what we're building. Founding members get it all — automatically, at the same €${monthly}/month you locked in today. No upgrades. No extra fees. Ever.</p>
      </div>

      <!-- FOUNDER DEAL -->
      <div class="founder-deal reveal">
        <div class="founder-label">Why founders matter</div>
        <h3>You're deciding if this ever happens.</h3>
        <p class="founder-subtitle">That's not a sales line. It's the truth.</p>
        <p class="founder-deal-body">We started VitaPet because we love our pets and we couldn't find a system that actually made caring for them simple. Most owners — even the ones who care deeply — are one missed reminder away from a gap that quietly costs years. We want to fix that.</p>
        <p class="founder-deal-body">But we're early. We can't build the full vision without the right people backing it. The first 100 founding members aren't just customers — they're the people who decide whether this ever sees the light of day. If you believe that pet care should be this simple, this is the moment to say so.</p>
        <div class="founder-exclusives">
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🔒</span>
            <div><strong>€${monthly}/month — locked in forever.</strong> Monthly members pay €69+ after the founding period. Annual will be at least twice the current price. Your rate never moves — no matter how much the product grows.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">📦</span>
            <div><strong>Founder-only bonuses.</strong> The Welcome Box and Vienna Vet Network won't be included in the standard membership once the founding period closes.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🚀</span>
            <div><strong>Every feature we ship next — already included.</strong> Documents, smart sync, booking, new services. As the vision becomes reality, your membership covers it all. No upgrades. No tiers.</div>
          </div>
        </div>
        <p class="founder-means"><strong>The math is simple:</strong> one prevented dental surgery in Vienna costs between €800 and €2,000+. We confirmed this with tens of vets across the city — it's one of the most common unexpected bills owners face, and in most cases it was preventable. At €${annualTotal}/year, this membership pays for itself <strong>almost nine times over</strong> with a single problem avoided. And beyond the money: every prevented problem is also time — healthy years with ${name} that you don't get back.</p>
      </div>

      <!-- PRICING -->
      <div class="pricing-choose reveal" id="pricing">
        <h3 class="pricing-choose-title">Pick your plan</h3>
        <p class="pricing-choose-sub">Annual gives you <strong>4 months completely free</strong> — and the only way to get the Annual Founder Super Box. At €${(annualTotal / 12).toFixed(2)}/month, a single prevented dental surgery (up to €2,000, confirmed by Vienna vets) pays for almost 9 years of membership.</p>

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
                <p class="partner-vault-desc">A one-of-a-kind physical box from our local partners — <strong>premium toys and treats you won't find in any store</strong>. We built this specifically as a thank you to annual founding members. There is no other way to get one. We have a very small number. When they're gone, they're gone permanently.</p>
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
      </div>

      <div class="price-footnote-row reveal">
        <p class="price-footnote">Annual Founder Super Boxes are strictly limited and reserved for annual founding members only. Start monthly and upgrade any time while boxes remain.</p>
      </div>

      <!-- GUARANTEE -->
      <div class="guarantee reveal">
        <div class="guarantee-icon">🛡️</div>
        <h3>30-Day Money-Back Guarantee</h3>
        <p>Try the full system for 30 days. If it doesn't add real value to your life with ${name} — for any reason — we refund your first payment in full. No hoops. <strong>Keep anything we already shipped.</strong></p>
      </div>

      <!-- URGENCY -->
      <div class="urgency reveal">
        <p class="urgency-head">⏳ <strong>100 founding spots. That's it.</strong></p>
        <p class="urgency-count">Once they fill: monthly price moves to <strong>€69+/month</strong>. Annual will be <strong>at least twice the current price</strong>. Founder bonuses disappear. Annual Founder Super Boxes are gone — permanently. The people who join now lock in a price and a deal that will never exist again.</p>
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
            <div class="faq-a">You pay for 8 months and get 12 — that's 4 months completely free, saving €${annualSaving}. But the real reason is the Annual Founder Super Box: a curated physical box of premium toys and treats from local partners that you genuinely cannot buy anywhere. We built a very small number of these, exclusively for annual founding members, as a proper thank you for believing in the project. Monthly members don't get it. And when they're gone, they're gone permanently. On top of that — annual will be at least twice the current price after the founding period ends. Getting in now locks in the best deal this membership will ever have.</div>
          </div>

          <div class="faq-item">
            <div class="faq-q">What's in the Annual Founder Super Box?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Premium toys and treats we sourced from local Vienna partners — items that don't exist in pet stores or on Amazon. We curated them specifically for this group. The quantity is very small and intentionally limited. This is our way of saying thank you to the people who decided this should exist.</div>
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
