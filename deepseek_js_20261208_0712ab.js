/* ==========================================================================
   LANDING — hero particles, timeline, careers, counters
   ========================================================================== */
(function(){
  // Nav scroll effect
  const nav = document.getElementById('landing-nav');
  window.addEventListener('scroll', ()=>{
    if(nav) nav.classList.toggle('scrolled', window.scrollY > 30);
  });

  // Theme toggle
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>
    b.addEventListener('click', ()=>toggleTheme()));

  // Hero particles
  Animations.particles('hero-canvas');

  // Typewriter on hero
  Animations.typewriter(document.getElementById('hero-typed'),
    ['Technology Creator','AI Engineer','Systems Architect','Startup Founder','Data Scientist'],
    {speed:70, pause:1800});

  // Scroll reveals
  Animations.reveal();
  Animations.counters();
  Animations.ripple();
  Animations.tilt('.feature-card');

  // Timeline
  const timeline = document.getElementById('timeline');
  if(timeline && typeof CURRICULUM !== 'undefined'){
    timeline.innerHTML = CURRICULUM.map((l,i)=>`
      <div class="timeline-item animate-on-scroll">
        <div class="timeline-dot"></div>
        <div class="timeline-body">
          <span class="timeline-num">${String(l.id).padStart(2,'0')}</span>
          <span class="timeline-title">${l.title}</span>
          <span class="timeline-zone">${l.zone}</span>
          <span class="timeline-tier">${l.tier}</span>
        </div>
      </div>
    `).join('');
    Animations.reveal();
  }

  // Feature grid
  const features = [
    {i:'✨',t:'NOVA AI Mentor',d:'A contextual mentor in 6 modes — Teacher, Socratic, Debugger, Coach — that adapts to your level.'},
    {i:'🧪',t:'14 Practice Labs',d:'Tokenizers, prompt scorers, Python sandboxes, SQL runners, logic tracers — hands-on every step.'},
    {i:'🗺',t:'20-Zone World Map',d:'A single coherent path from CPU basics to pretraining mini-GPTs. No jumps, no gaps.'},
    {i:'🎯',t:'18 Career Tracks',d:'Every track lists exact levels, projects, tools, and interview questions. Know where you're headed.'},
    {i:'🏆',t:'Ranks & Badges',d:'11 ranks, 15 achievements, XP that compounds. Progression that respects your time.'},
    {i:'📴',t:'100% Offline-First',d:'Save progress to localStorage. Export JSON. No signup, no tracking, no subscription.'}
  ];
  const fg = document.getElementById('feature-grid');
  if(fg) fg.innerHTML = features.map(f=>`
    <div class="feature-card animate-on-scroll">
      <div class="feature-icon">${f.i}</div>
      <h3>${f.t}</h3>
      <p class="muted">${f.d}</p>
    </div>`).join('');

  // Careers marquee
  const cm = document.getElementById('career-marquee');
  if(cm && typeof CAREERS !== 'undefined'){
    cm.innerHTML = CAREERS.map(c=>`
      <div class="career-chip animate-on-scroll">
        <span class="career-chip-dot" style="background:${c.color}"></span>
        <span class="career-chip-name">${c.title}</span>
        <span class="career-chip-cat">${c.cat}</span>
      </div>`).join('');
  }

  // Re-run reveal for injected content
  setTimeout(()=>{ Animations.reveal(); Animations.tilt('.feature-card'); }, 100);
})();