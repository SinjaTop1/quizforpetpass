export function renderOfferSection(data) {
  const { name, pet, longevityScore, totalFindings } = data;
  const isExcellent = longevityScore >= 85;

  return `
  <section class="offer-section" id="offer-section">
    <div class="container-wide">

      <!-- OFFER HEADER -->
      <div class="offer-header reveal">
        <div class="offer-badge">FOUNDING MEMBER EXCLUSIVE</div>
        <h2 class="offer-headline">Your Complete Longevity System</h2>
        <p class="offer-sub">${isExcellent
          ? `Everything ${name} needs to stay in the green — handled for you, automatically.`
          : `Close every gap. Protect every year. Everything ${name} needs — handled for you.`
        }</p>
        <p class="offer-teaser">Total Value: <strong>€994+</strong></p>
      </div>

      <!-- VALUE STACK -->
      <div class="vstack reveal">
        <h3 class="vstack-title">Here's Everything You Get:</h3>

        <div class="vs-row">
          <div class="vs-num">1</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Personalized Longevity Protocol + Dynamic Health Dashboard</span>
              <span class="vs-val"><span class="strike">€197</span> value</span>
            </div>
            <p class="vs-desc">Your custom 12-month plan (based on your quiz + quick pet form) updates every month with ${name}'s real progress. The live dashboard tracks weight, dental health, energy and more, then instantly recalculates the longevity score and gives you exact next steps. Most owners never get this level of personalization.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">2</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Smart Preventive Care Engine + Monthly Health Reports</span>
              <span class="vs-val"><span class="strike">€97</span> value</span>
            </div>
            <p class="vs-desc">Timely email + SMS reminders for dental cleanings, vaccines, grooming, check-ups and everything else — so nothing falls through the cracks. Plus a clear monthly report so you always know exactly where ${name} stands. You'll never miss a preventive window again.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">3</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Science &amp; Education Vault (Weekly Newsletter + Full Content Library)</span>
              <span class="vs-val"><span class="strike">€147</span> value</span>
            </div>
            <p class="vs-desc">Every week we send you the newest pet-longevity research (curated by us) plus short videos with real Vienna vets. You also get unlimited access to our growing library of guides and how-to videos (teeth brushing, enrichment games, at-home checks, etc.). We read the studies so you don't have to.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">4</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Hand-Picked Product Guide + Expanding Discount Vault</span>
              <span class="vs-val"><span class="strike">€97</span> value</span>
            </div>
            <p class="vs-desc">Only vet-approved dental chews, supplements and tools with your direct member discounts. The list grows every month as we add more partnerships — you get every new deal from day one.</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">5</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Curated Vienna Vet Network + Emergency Vault <span class="vs-founder-tag">FOUNDER ONLY</span></span>
              <span class="vs-val"><span class="strike">€197</span> value</span>
            </div>
            <p class="vs-desc">We personally visited and called more than 50 clinics across Vienna. You get one-tap access to the absolute best 24/7 clinics for your breed — the ones we'd trust with our own pets. When ${name} has a real problem, you'll know exactly where to go. (And this is just the beginning — more services are coming.)</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">6</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Private Founders Community + Ongoing Support</span>
              <span class="vs-val"><span class="strike">€97</span> value</span>
            </div>
            <p class="vs-desc">Join other conscious pet parents in our private group. Ask questions, share wins, join live Q&amp;A and masterclasses with Vienna vets, and get direct access to us (the founders) for as long as you're a member.</p>
          </div>
        </div>

        <div class="vs-row">
          <div class="vs-num">7</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Trusted Dog Sitter List + Member-Only Discounts</span>
              <span class="vs-val"><span class="strike">€97</span> value</span>
            </div>
            <p class="vs-desc">We don't trust our pets' lives to just anyone. Every sitter on this growing list has either spent real time with our own dogs or is personally trusted by our close friends. We personally vetted them all (hours of calls, meetings, trial sits and background checks). Get exclusive discounted rates and direct booking through us — real peace of mind whenever you travel, knowing ${name} is in truly safe hands (not some random app).</p>
          </div>
        </div>

        <div class="vs-row vs-founder-exclusive">
          <div class="vs-num">8</div>
          <div class="vs-body">
            <div class="vs-head">
              <span class="vs-name">Welcome Box + Special Guides <span class="vs-founder-tag">FOUNDER ONLY</span></span>
              <span class="vs-val"><span class="strike">€65</span> value</span>
            </div>
            <p class="vs-desc">A hand-picked preventive starter kit (dental care essentials + more) shipped straight to your door so you can start Day 1. Plus a vet-co-created food &amp; obesity-prevention guide with portions optimized specifically for ${name} (not the generic bag recommendations). This physical box is only for founding members — it won't be part of the standard membership later.</p>
          </div>
        </div>

        <div class="vs-total">
          <span>Total Real Value:</span>
          <span class="vs-total-amt">€994+</span>
        </div>

        <div class="vs-founder-note">
          <strong>🎁 Founder-Only Bonuses:</strong> The Welcome Box and the Curated Vienna Vet Network are exclusive to the first 100 founding members. They will not be included for anyone who joins after.
        </div>
      </div>

      <!-- FOUNDER DEAL -->
      <div class="founder-deal reveal">
        <div class="founder-label">🔒 THE FOUNDER DEAL</div>
        <h3>The Founder "Locked-In Forever" Deal</h3>
        <p class="founder-subtitle">Why this deal exists</p>
        <p>As one of the first 100 founders, you get <strong>three things no one else will</strong>:</p>
        <div class="founder-exclusives">
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🔒</span>
            <div><strong>€29/month locked in for life</strong><br>The price increases to €49+ after the founding period — your rate never changes.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">📦</span>
            <div><strong>The Welcome Box</strong><br>A hand-picked preventive starter kit shipped to your door. Founder-only — not part of the standard membership.</div>
          </div>
          <div class="founder-excl-item">
            <span class="founder-excl-icon">🏥</span>
            <div><strong>The Curated Vienna Vet Network</strong><br>Our personally vetted list of the best clinics in Vienna — 50+ visited, hours of due diligence. Exclusive to founders.</div>
          </div>
        </div>
        <p class="founder-means"><strong>And it only gets better from here:</strong></p>
        <ul class="founder-list">
          <li>As soon as we have enough members we will roll out <strong>real vet partnerships</strong> (professional dental cleanings, grooming, nail trims, full check-ups, physio and much more). New members will then pay a much higher price for the same access.</li>
          <li>A single professional dental cleaning + check-up can already cost <strong>more than €29</strong>.</li>
          <li>As the network grows, the value of your membership will far exceed <strong>€29/month</strong> — but your rate stays locked in.</li>
        </ul>
        <p class="founder-bottom">You're getting <strong>first access to the entire future system</strong> — plus exclusive bonuses that won't be available later.</p>
      </div>

      <!-- PRICE REVEAL + CTA -->
      <div class="price-reveal reveal text-center">
        <p class="price-value">Total value you're getting today: <strong>€994+</strong></p>
        <p class="price-yours">Your price right now: only</p>
        <p class="price-amount">€29/month</p>
        <p class="price-cancel">(cancel anytime)</p>
        <button class="btn btn-green btn-lg" data-action="claim" data-name="${name}">
          Claim Your Founding Membership →
        </button>
      </div>

      <!-- GUARANTEE -->
      <div class="guarantee reveal">
        <div class="guarantee-icons">🛡️ 🔒 ✓</div>
        <h3>30-Day "Love It or It's Free" Guarantee</h3>
        <p>Try everything risk-free. If you don't see ${name} happier and healthier, cancel and we refund your first month — <strong>you even keep the welcome box and vet list</strong>.</p>
      </div>

      <!-- URGENCY -->
      <div class="urgency reveal">
        <p class="urgency-head">⏳ Founding memberships are limited to <strong>100 spots</strong>.</p>
        <p class="urgency-count">After that, the price increases to <strong>€49/month</strong> — and the Welcome Box + Vienna Vet Network are no longer included.</p>
      </div>

      <!-- FINAL CTA -->
      <div class="final-cta reveal text-center">
        <h3 class="final-headline">Ready to start adding years to ${name}'s life?</h3>
        <button class="btn btn-green btn-lg" data-action="claim" data-name="${name}">
          Claim Your Membership Now →
        </button>
        <div class="trust-row">
          <span>🔒 Secure checkout</span>
          <span>↩️ Cancel anytime</span>
          <span>🛡️ 30-day guarantee</span>
        </div>
      </div>

      <!-- FAQ -->
      <div class="faq-block reveal">
        <h3 class="text-center">Frequently Asked Questions</h3>
        <div class="faq-list">
          <div class="faq-item">
            <div class="faq-q">What exactly do I get when I join?<span class="faq-toggle">+</span></div>
            <div class="faq-a">A personalized longevity protocol for ${name}, a live dashboard that tracks health and recalculates the score monthly, smart reminders so you never miss a preventive window, a weekly research newsletter, a curated Vienna vet network with 24/7 emergency contacts, member product discounts, a private founders community, and a welcome box shipped to your door.</div>
          </div>
          <div class="faq-item">
            <div class="faq-q">What is the Vienna Vet Network?<span class="faq-toggle">+</span></div>
            <div class="faq-a">We personally visited and called 50+ clinics across Vienna — hours of meetings and due diligence — to find the ones we'd trust with our own pets. You get instant access to the best breed-appropriate clinics, emergency contacts, and honest recommendations. No upsells, no uncertainty.</div>
          </div>
          <div class="faq-item">
            <div class="faq-q">Is this just a newsletter?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Far from it. The newsletter is one part of the system. You also get a dynamic health dashboard, personalized care plans, smart reminders, a vet network, product discounts, community access, and a physical welcome box. It's a complete longevity system, not a content subscription.</div>
          </div>
          <div class="faq-item">
            <div class="faq-q">Can I really cancel anytime?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Yes. No contract. Cancel online in 30 seconds. Cancel within 30 days for a full refund of your first month — and keep the welcome box and vet list.</div>
          </div>
          <div class="faq-item">
            <div class="faq-q">My pet is already healthy — is this still worth it?<span class="faq-toggle">+</span></div>
            <div class="faq-a">Healthy is the best time to start. The conditions that shorten pet lifespans develop silently over years. The VitaPet system catches small changes early, keeps all preventive care on schedule, and ensures nothing slips through the cracks — so ${name} stays healthy for as long as possible.</div>
          </div>
        </div>
      </div>

      <p class="legal-foot text-center">Not veterinary advice — always consult your vet. All claims based on published veterinary research.</p>

    </div>
  </section>
  `;
}
