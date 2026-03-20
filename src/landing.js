export function renderLanding() {
  return `
  <!-- HERO -->
  <section class="hero">
    <div class="container">
      <div class="hero-eyebrow">
        <span class="pulse-dot"></span>
        FREE PET LONGEVITY SCORE
      </div>
      <h1>The Small Things You Miss Could Be Taking <em>Years</em> Off Your Pet's Life</h1>
      <p class="hero-sub">Veterinary research shows that pets with consistent preventive care live <strong>significantly longer</strong> — and it's the small gaps most owners don't notice that make the biggest difference. Get your free Pet Longevity Score in 60 seconds and see exactly where your pet stands.</p>
      <button class="btn btn-primary btn-lg" data-action="start-quiz">
        Get My Free Score →
      </button>
      <p class="subtext">Takes 60 seconds. Instant score + recommendations. No payment required.</p>
      <div class="hero-trust">
        <div class="trust-pill"><span class="icon">🔬</span> Evidence-Based Longevity Protocol</div>
        <div class="trust-pill"><span class="icon">✓</span> Built on Published Veterinary Research</div>
      </div>
    </div>
  </section>

  <!-- WHAT DOCTORS SAY -->
  <section class="doctors-section">
    <div class="container-wide text-center">
      <div class="section-label">CLINICAL INSIGHT</div>
      <h2 class="section-title">What Veterinary Research Shows About Pet Longevity</h2>
      <p class="section-desc" style="margin-left:auto;margin-right:auto">The conditions that shorten pet lifespans the most are the ones owners notice the least.</p>
      <div class="doctor-grid">
        <div class="doctor-card reveal">
          <div class="doctor-avatar">🦷</div>
          <p class="doctor-quote">Dental disease doesn't just cause tooth pain. The bacteria migrates to the heart, kidneys, and liver — silently damaging organs over years. A large-scale Banfield study links untreated periodontal disease to measurably shorter lifespans. A consistent prevention routine changes that trajectory entirely.</p>
          <div class="doctor-name">Periodontal Disease &amp; Lifespan</div>
          <div class="doctor-title">Banfield State of Pet Health Report</div>
        </div>
        <div class="doctor-card reveal reveal-delay-1">
          <div class="doctor-avatar">🦴</div>
          <p class="doctor-quote">Overgrown nails alter paw positioning with every step, creating joint stress that compounds over months and years. By the time an owner notices limping, their pet has already lost months of comfortable mobility. Reduced mobility leads to less exercise, more weight gain, and a measurably shorter life.</p>
          <div class="doctor-name">Nail Length &amp; Joint Degeneration</div>
          <div class="doctor-title">Orthopedic Veterinary Research</div>
        </div>
        <div class="doctor-card reveal">
          <div class="doctor-avatar">🔬</div>
          <p class="doctor-quote">Red gums aren't just a dental issue — they're a systemic one. Oral bacteria enters the bloodstream through inflamed tissue and quietly degrades the heart and kidneys over time. Studies show this can take years off a pet's life. Years that could be prevented with basic, consistent oral care.</p>
          <div class="doctor-name">Oral Bacteria &amp; Systemic Disease</div>
          <div class="doctor-title">Veterinary Internal Medicine Research</div>
        </div>
        <div class="doctor-card reveal reveal-delay-1">
          <div class="doctor-avatar">🛡️</div>
          <p class="doctor-quote">A single missed month of heartworm prevention can lead to an infection that damages the heart permanently. Treatment exists, but it can't undo the cardiovascular wear. Pets with consistent year-round protection live the longest, healthiest lives. It's that simple.</p>
          <div class="doctor-name">Parasite Gaps &amp; Cardiovascular Damage</div>
          <div class="doctor-title">AAHA Parasite Prevention Guidelines</div>
        </div>
      </div>
    </div>
  </section>

  <!-- WHAT PET PARENTS SAY -->
  <section class="parents-section">
    <div class="container-wide text-center">
      <div class="section-label">PET PARENT STORIES</div>
      <h2 class="section-title">What Pet Parents Say</h2>
      <p class="section-desc" style="margin-left:auto;margin-right:auto">What pet parents discovered after taking the score.</p>
      <div class="testimonial-grid">
        <div class="testimonial-card reveal">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"The score caught early gum redness I'd completely missed. Our vet confirmed it was the start of periodontal disease — and told me if it had gone another year, it could have affected Max's kidneys. I don't want to think about what that would have meant for his lifespan."</p>
          <div class="testimonial-author">Maria S.</div>
          <div class="testimonial-pet">Golden Retriever, 4 years</div>
        </div>
        <div class="testimonial-card reveal reveal-delay-1">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"Milo's clicking nails were a sign of joint stress I had no idea about. He's on a physio plan now and moves like a kitten again. The vet said early intervention like this is what keeps cats active and healthy into their late teens. That's all I want for him."</p>
          <div class="testimonial-author">Thomas K.</div>
          <div class="testimonial-pet">British Shorthair, 7 years</div>
        </div>
        <div class="testimonial-card reveal">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"We were only doing flea treatment in summer. The score showed us that those 'gap months' were exposing Bella to heartworm — something that can permanently damage her heart. Knowing we're fully covered now gives me real peace of mind about her future."</p>
          <div class="testimonial-author">Julia R.</div>
          <div class="testimonial-pet">Labrador, 3 years</div>
        </div>
        <div class="testimonial-card reveal reveal-delay-1">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"I thought I was a good pet owner. The score showed me three things I was missing that could genuinely shorten Luna's life. No judgment, just clear information. Now everything is handled systematically and I feel like I'm actually giving her the longest, healthiest life I can."</p>
          <div class="testimonial-author">David M.</div>
          <div class="testimonial-pet">Maine Coon, 5 years</div>
        </div>
      </div>
    </div>
  </section>

  <!-- BOTTOM CTA -->
  <section class="cta-section">
    <div class="container">
      <h2>More Healthy Years Start With Knowing Where You Stand</h2>
      <p>Your Pet Longevity Score reveals the hidden gaps in your pet's care — the ones that quietly shorten lifespans — so you can close them before they matter.</p>
      <button class="btn btn-primary btn-lg" data-action="start-quiz">
        Get My Free Score →
      </button>
      <p class="subtext">Designed by veterinarians. Evidence-based. 100% free.</p>
    </div>
  </section>

  <footer class="site-footer">
    <p>&copy; 2026 VitaPet — More Healthy Years. &nbsp;|&nbsp; <a href="#">Privacy</a> &nbsp;|&nbsp; <a href="#">Terms</a></p>
    <p class="footer-disclaimer">The Pet Longevity Score is an educational tool and does not constitute veterinary advice. Always consult a licensed veterinarian for your pet's health decisions. Claims about the relationship between preventive care and pet health outcomes are based on published veterinary research.</p>
  </footer>
  `;
}
