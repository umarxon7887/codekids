/* empty css                */import{b as N,h as P,t as a,l as G,c as E,d as R,f as q,i as B}from"./index-BCEqG_OJ.js";const C=`
  <svg class="lp-emblem" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="lpNvGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#76B900"/>
        <stop offset="55%" stop-color="#00E599"/>
        <stop offset="100%" stop-color="#3B66FF"/>
      </linearGradient>
    </defs>
    <rect x="2" y="7" width="16" height="10" rx="4" fill="url(#lpNvGrad)"/>
    <rect x="10" y="2" width="10" height="16" rx="4" fill="url(#lpNvGrad)" fill-opacity="0.9"/>
    <rect x="17" y="17" width="8" height="8" rx="2.5" fill="#76B900"/>
  </svg>
`,l={plus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',up:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',chev:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',left:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',right:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',check:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'},L=[44,62,82],T=[5,10,25];function U(M){let i=N(),r=i==="teen"?0:1,m=1,h=1,v=40,u=0,k=28;const p=!!(q()&&B()),s=P(`<div class="lp" data-mode="${i}"></div>`);function c(){s.dataset.mode=i;const o=i==="teen",d=L[m],b=T[h],g=[{kicker:"PYTHON ENGINEERING · 11–16 YOSH",label:"Python Studio",tabTitle:"7 ta Python o'yini (tayyorlanmoqda)",title:a("lp.heroTeenTitle"),sub:a("lp.heroTeenSub"),modeTarget:"teen"},{kicker:"ALGORITHMIC COMPUTING · 7–10 YOSH",label:"Foundation & Algoritm",tabTitle:"50 bosqichli Kibi labirinti va IT asoslari",title:a("lp.heroKidsTitle"),sub:a("lp.heroKidsSub"),modeTarget:"kids"},{kicker:"HIGH-SPEED MOTORICS · UZ / RU",label:"Touch Typing Engine",tabTitle:"6 darajali klaviatura kursi va botlar poygasi",title:"Klaviaturada tez va aniq yozishni o'rganing",sub:"6 daraja: har birida 4 ta dars va imtihon. Tangalar, yulduzlar, tezlik (WPM) va aniqlik ko'rsatkichi. O'zbek va rus tilida.",modeTarget:i},{kicker:"CLASSROOM INFRASTRUCTURE · REAL-TIME",label:"Maktab va Ustozlar",tabTitle:"6 xonali kod, CSV savollar va 3D Labirint",title:"Sinflar, jonli musobaqalar va sinf statistikasi",sub:"Ustoz CSV fayldan savollar yuklaydi va 6 xonali kod bilan butun sinf uchun jonli Typing Race yoki 3D Labirint ochadi.",modeTarget:i}],f=g[r]||g[0],S=[{tag:"STAGE 01 · SYSTEM OBSERVATION",title:a("lp.how1T"),desc:a("lp.how1D"),code:`# 01. Tizim holati va telemetriya
engine = CodeKidsRuntime(fps=60, arch="${o?"python_3":"foundation"}")
engine.attach_inspector(physics=True, collision_grid=True)`,metric:"O'yinni kuzatish"},{tag:"STAGE 02 · ARCHITECTURE DECOMPOSITION",title:a("lp.how2T"),desc:a("lp.how2D"),code:`# 02. Arxitekturaviy qatlamlarga ajratish
pipeline = [
  "input_controller",   # Klaviatura va hodisalar
  "kinematics_core",    # Koordinata (x, y) va vektorlar
  "state_evaluator"     # Ball, shartlar va g'alaba
]`,metric:"3 ta mantiqiy qatlam"},{tag:"STAGE 03 · CODE & SYNTAX ANALYSIS",title:a("lp.how3T"),desc:a("lp.how3D"),code:`# 03. Har bir qator vazifasini o'qish
if target.distance_to(cursor) <= ${d}:
    session.score += ${b}
    target.relocate_next()`,metric:"Qatorma-qator o'qish"},{tag:"STAGE 04 · LIVE MODIFICATION",title:a("lp.how4T"),desc:a("lp.how4D"),code:`# 04. Parametrlarni o'zgartirib sinash
target_radius = ${d}   # Real vaqtda o'zgaradi
reward_step   = +${b}  # Joriy ball: ${v}`,metric:"O'zgartirib sinash"}],y=S[u]||S[0],$=o?[{tag:"PYTHON | MODULE 01",code:"PY-101",title:a("lp.pyGame1"),desc:a("lp.pyGame1Topic"),status:a("lp.soonTag"),live:!1,accent:"green"},{tag:"PYTHON | MODULE 02",code:"PY-102",title:a("lp.pyGame2"),desc:a("lp.pyGame2Topic"),status:a("lp.soonTag"),live:!1,accent:"blue"},{tag:"PYTHON | MODULE 03",code:"PY-103",title:a("lp.pyGame3"),desc:a("lp.pyGame3Topic"),status:a("lp.soonTag"),live:!1,accent:"purple"},{tag:"PYTHON | MODULE 04",code:"PY-104",title:a("lp.pyGame4"),desc:a("lp.pyGame4Topic"),status:a("lp.soonTag"),live:!1,accent:"green"},{tag:"PYTHON | MODULE 05",code:"PY-201",title:a("lp.pyGame5"),desc:a("lp.pyGame5Topic"),status:a("lp.soonTag"),live:!1,accent:"blue"},{tag:"PYTHON | MODULE 06",code:"PY-202",title:a("lp.pyGame6"),desc:a("lp.pyGame6Topic"),status:a("lp.soonTag"),live:!1,accent:"purple"},{tag:"PYTHON | MODULE 07",code:"PY-301",title:a("lp.pyGame7"),desc:a("lp.pyGame7Topic"),status:a("lp.soonTag"),live:!1,accent:"green"}]:[{tag:"ALGORITM | 50 DARAJA",code:"ALG-50",title:a("home.kl"),desc:a("home.klD"),status:"Active",live:!0,accent:"green"},{tag:"MOTORIKA | 6 BOSQICH",code:"WPM-06",title:a("home.tl"),desc:a("home.tlD"),status:"Active",live:!0,accent:"blue"},{tag:"NAZARIYA | 4 DARS",code:"IT-CORE",title:a("home.it"),desc:a("home.itD"),status:"Active",live:!0,accent:"purple"},{tag:"MULTIPLAYER | 3D & POYGA",code:"RT-LAB",title:"Typing Race & 3D Labirint",desc:a("home.raceD"),status:"Active",live:!0,accent:"green"}];s.innerHTML=`
      <!-- 1. Top Sticky White Navbar (NVIDIA + Lovable Clean Header) -->
      <header class="lp-nav">
        <div class="lp-nav-inner">
          <div class="lp-nav-left">
            <a class="lp-brand" href="#/">
              ${C}
              <span class="lp-brand-name">CodeKids</span>
              <span class="lp-nv-badge">EDTECH</span>
            </a>
            <nav class="lp-links" aria-label="Primary">
              <a href="#bento" data-scroll="bento">${a("lp.navPrograms")} ${l.chev}</a>
              <a href="#carousel-sec" data-scroll="carousel-sec">Modullar ${l.chev}</a>
              <a href="#methodology" data-scroll="methodology">${a("lp.navMethod")}</a>
              <a href="#institutions" data-scroll="institutions">${a("lp.navSchools")}</a>
            </nav>
          </div>

          <div class="lp-nav-right">
            <div class="lp-top-seg" role="group" aria-label="${a("mode.switchLabel")}">
              <button type="button" data-mode="kids" aria-pressed="${!o}">7–10 Foundation</button>
              <button type="button" data-mode="teen" aria-pressed="${o}">11–16 Python</button>
            </div>
            ${G()}
            ${p?`<a class="lp-btn lp-btn--nv" href="#/dashboard">${a("lp.backApp")}</a>`:`<a class="lp-btn lp-btn--light" href="#/login">${a("lp.ctaLogin")}</a>
                 <a class="lp-btn lp-btn--nv" href="#/register">${a("lp.ctaStart")}</a>`}
          </div>
        </div>
      </header>

      <!-- 2. NVIDIA Announcement Ribbon -->
      <div class="lp-nv-ribbon">
        <div class="lp-nv-ribbon-inner">
          <span class="lp-nv-ribbon-tag">YANGI</span>
          <span>Kibi labirinti (50 daraja), Typing darslari (UZ / RU) va 4 ta IT darsi ishlamoqda. Python o'yinlari tayyorlanmoqda.</span>
          <a href="#/guest">Demo sinab ko'rish →</a>
        </div>
      </div>

      <!-- 3. Hero Section: NVIDIA Carbon Black + Split Layout + Lovable Aurora & Interactive Workspace + NVIDIA Bottom Progress Tabs -->
      <section class="lp-hero-nv">
        <div class="lp-hero-grid">
          <!-- Left Column: NVIDIA Authoritative Typography & Electric Green CTAs -->
          <div class="lp-hero-copy">
            <div class="lp-hero-kicker">
              <span class="lp-nv-square"></span>
              <span>${f.kicker}</span>
            </div>
            <h1>${f.title}</h1>
            <p class="lp-hero-lead">${f.sub}</p>

            <div class="lp-hero-ctas">
              ${p?`<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/dashboard">${a("lp.backApp")} ${l.arrow}</a>`:`<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/register">${a("lp.ctaStart")} ${l.arrow}</a>
                   <a class="lp-btn lp-btn--dark-outline lp-btn--lg" href="#/guest">${a("lp.ctaGuest")}</a>`}
            </div>
          </div>

          <!-- Right Column: Lovable Interactive Workspace Capsule fused with NVIDIA GPU/Python Telemetry -->
          <div class="lp-hero-stage">
            <div class="lp-fusion-console">
              <div class="lp-fusion-top">
                <div class="lp-dots"><i></i><i></i><i></i></div>
                <span class="lp-fusion-file">space_aim.py · Interaktiv demo</span>
                <span class="lp-nv-live-pill">● DEMO</span>
              </div>

              <!-- Live Code & Interactive Simulation -->
              <div class="lp-fusion-ide">
                <div class="lp-fusion-code">
                  <div><span class="cm"># Parametr ustiga bosing — o'yin shu zahoti o'zgaradi</span></div>
                  <div>target_radius = <button type="button" class="lp-nv-chip" id="tw-size">${d}px</button></div>
                  <div>reward_points = <button type="button" class="lp-nv-chip" id="tw-bonus">+${b}</button></div>
                  <div><span class="kw">if</span> sensor.hit_target: score += reward_points</div>
                </div>
                <div class="lp-fusion-arena">
                  <div class="lp-arena-telemetry">
                    <span>TELEMETRY.SCORE</span>
                    <strong id="dm-score">${v}</strong>
                    <small>${a("lp.demoClickHint")}</small>
                  </div>
                  <button
                    type="button"
                    class="lp-nv-orb"
                    id="dm-orb"
                    style="width:${d}px;height:${d}px"
                    title="${a("lp.demoClickHint")}"
                  >
                    <span></span>
                  </button>
                </div>
              </div>

              <!-- Lovable-Style White Prompt / PIN Capsule nested inside the Hero Stage -->
              <form class="lp-lovable-bar" id="lp-capsule-form" novalidate>
                <a class="lp-circle-btn" href="#/guest" title="${a("lp.ctaGuest")}">${l.plus}</a>
                <input
                  id="lp-pin-input"
                  type="text"
                  maxlength="40"
                  autocomplete="off"
                  placeholder="${a("lp.promptPh")}"
                  aria-label="${a("lp.promptPh")}"
                />
                <button type="button" class="lp-mode-pill" data-mode="${o?"kids":"teen"}">
                  ${o?"Python · 11–16":"Kids · 7–10"} ${l.chev}
                </button>
                <button type="submit" class="lp-nv-submit" title="${a("lp.ctaStart")}" aria-label="${a("lp.ctaStart")}">
                  ${l.up}
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- NVIDIA Signature Bottom Hero Carousel Progress Tabs -->
        <div class="lp-nv-tabs" role="tablist" aria-label="Hero Highlights">
          ${g.map((t,e)=>`
            <button
              type="button"
              class="lp-nv-tab ${r===e?"is-active":""}"
              data-hero-tab="${e}"
              role="tab"
              aria-selected="${r===e}"
            >
              <span class="lp-nv-tab-bar"></span>
              <span class="lp-nv-tab-cat">${t.label}</span>
              <strong class="lp-nv-tab-title">${t.tabTitle}</strong>
            </button>
          `).join("")}
        </div>
      </section>

      <!-- 4. Main Content -->
      <main class="lp-container">
        <!-- Section A: Lovable 3-Column Bento Grid with NVIDIA Green Accents -->
        <section class="lp-section" id="bento">
          <div class="lp-sec-center">
            <span class="lp-kicker-green">ARCHITECTURE &amp; CAPABILITIES</span>
            <h2>${a("lp.bentoTitle")}</h2>
            <p>${a("lp.bentoSub")}</p>
          </div>

          <div class="lp-bento-grid">
            <article class="lp-bento-card">
              <div class="lp-bento-visual">
                <div class="lp-mock-window">
                  <div class="lp-mock-top">
                    <span>ALG-50 · WPM-06</span>
                    <span class="lp-tag-green">Aniqlik %</span>
                  </div>
                  <div class="lp-mock-blocks">
                    <div class="lp-code-pill">move_forward(3)</div>
                    <div class="lp-code-pill lp-code-pill--indigo">repeat_until(goal)</div>
                    <div class="lp-code-pill lp-code-pill--amber">typing_speed: WPM</div>
                  </div>
                </div>
              </div>
              <div class="lp-bento-copy">
                <span class="lp-card-eyebrow">FOUNDATION · 7–10 YOSH</span>
                <h3>${a("lp.ov1Title")}</h3>
                <p>${a("lp.ov1Desc")}</p>
              </div>
            </article>

            <article class="lp-bento-card">
              <div class="lp-bento-visual lp-bento-visual--dark">
                <div class="lp-mini-ide">
                  <div class="lp-mini-ide-bar">
                    <span>engine_core.py</span>
                    <span class="lp-tag-live">PYTHON</span>
                  </div>
                  <div class="lp-mini-code">
                    <div><span class="kw">class</span> <span class="fn">GameEntity</span>:</div>
                    <div>&nbsp;&nbsp;velocity = (${d}, ${b})</div>
                    <div>&nbsp;&nbsp;active_score = ${v}</div>
                  </div>
                  <div class="lp-mini-stage">
                    <span class="lp-mini-score">STATUS: <b>TAYYORLANMOQDA</b></span>
                    <span class="lp-tag-green">7 ta o'yin</span>
                  </div>
                </div>
              </div>
              <div class="lp-bento-copy">
                <span class="lp-card-eyebrow">PYTHON STUDIO · 11–16 YOSH</span>
                <h3>${a("lp.ov2Title")}</h3>
                <p>${a("lp.ov2Desc")}</p>
              </div>
            </article>

            <article class="lp-bento-card">
              <div class="lp-bento-visual">
                <div class="lp-mock-window">
                  <div class="lp-mock-top">
                    <span>ROOM PIN: <b>482 910</b></span>
                    <span class="lp-tag-green">Online</span>
                  </div>
                  <div class="lp-mock-bars">
                    <div class="lp-mock-row"><span>7-A Sinf · Labirint</span><i style="width:88%"></i></div>
                    <div class="lp-mock-row"><span>Typing Musobaqa</span><i style="width:74%"></i></div>
                    <div class="lp-mock-row"><span>Zaif mavzular</span><i style="width:92%"></i></div>
                  </div>
                </div>
              </div>
              <div class="lp-bento-copy">
                <span class="lp-card-eyebrow">CLASSROOM TELEMETRY</span>
                <h3>${a("lp.ov3Title")}</h3>
                <p>${a("lp.ov3Desc")}</p>
              </div>
            </article>
          </div>
        </section>

        <!-- Section B: NVIDIA Signature 2-Column Domain Carousel (Left Context + Right Horizontal Cards & #76B900 Controls + Progress Bar) -->
        <section class="lp-section lp-nv-domain" id="carousel-sec">
          <div class="lp-nv-domain-left">
            <span class="lp-kicker-green">CURRICULUM STREAM</span>
            <h2>${o?a("lp.secTracksTeen"):a("lp.secTracksKids")}</h2>
            <p>${a("lp.secTracksSub")}</p>

            <div class="lp-curr-switch" role="group" aria-label="${a("mode.switchLabel")}">
              <button type="button" data-mode="kids" aria-pressed="${!o}">${a("mode.kids")}</button>
              <button type="button" data-mode="teen" aria-pressed="${o}">${a("mode.teen")}</button>
            </div>

            <div class="lp-nv-quicklinks">
              <div class="lp-nv-ql-title">${l.check} Tezkor havolalar</div>
              <a href="#/guest">Klaviatura trenajori (Demo) →</a>
              <a href="#/register">O'quvchi sifatida boshlash →</a>
              <a href="#/register">Ustoz sifatida sinf ochish →</a>
            </div>
          </div>

          <div class="lp-nv-domain-right">
            <div class="lp-nv-carousel-controls">
              <span class="lp-nv-count">${o?`${$.length} modul rejada`:`${$.length} modul mavjud`}</span>
              <div class="lp-nv-arrows">
                <button type="button" class="lp-nv-arrow" id="cr-prev" aria-label="Oldingi">${l.left}</button>
                <button type="button" class="lp-nv-arrow" id="cr-next" aria-label="Keyingi">${l.right}</button>
              </div>
            </div>

            <div class="lp-nv-track" id="nv-track">
              ${$.map(t=>`
                <article class="lp-nv-card">
                  <div class="lp-nv-card-banner lp-nv-card-banner--${t.accent}">
                    <span class="lp-nv-card-code">${t.code}</span>
                    <span class="lp-nv-card-status ${t.live?"is-live":""}">${t.status}</span>
                  </div>
                  <div class="lp-nv-card-body">
                    <span class="lp-nv-card-tag">${t.tag}</span>
                    <h3>${t.title}</h3>
                    <p>${t.desc}</p>
                    <a class="lp-nv-card-link" href="${p?"#/dashboard":"#/register"}">
                      Modulni ochish ${l.arrow}
                    </a>
                  </div>
                </article>
              `).join("")}
            </div>

            <!-- NVIDIA Signature Green Horizontal Progress Bar -->
            <div class="lp-nv-progress">
              <div class="lp-nv-progress-thumb" id="nv-prog" style="width:${k}%"></div>
            </div>
          </div>
        </section>

        <!-- Section C: Obsidian Dark 4-Stage Methodology Block (Lovable × NVIDIA) -->
        <section class="lp-section" id="methodology">
          <div class="lp-dark-box">
            <div class="lp-dark-head">
              <span class="lp-kicker-green">ENGINEERING METHODOLOGY</span>
              <h2>${a("lp.secHow")}</h2>
              <p>${a("lp.secHowSub")}</p>
            </div>

            <div class="lp-dark-split">
              <div class="lp-dark-tabs" role="tablist">
                ${[{num:"01",t:a("lp.how1T"),d:a("lp.how1D")},{num:"02",t:a("lp.how2T"),d:a("lp.how2D")},{num:"03",t:a("lp.how3T"),d:a("lp.how3D")},{num:"04",t:a("lp.how4T"),d:a("lp.how4D")}].map((t,e)=>`
                  <button
                    type="button"
                    class="lp-dark-tab ${u===e?"is-active":""}"
                    data-step="${e}"
                    role="tab"
                    aria-selected="${u===e}"
                  >
                    <div class="lp-dark-tab-top">
                      <span class="lp-dark-num">${t.num}</span>
                      <b>${t.t}</b>
                    </div>
                    <p>${t.d}</p>
                  </button>
                `).join("")}
              </div>

              <div class="lp-dark-stage">
                <div class="lp-stage-glass">
                  <div class="lp-stage-glass-top">
                    <div class="lp-dots"><i></i><i></i><i></i></div>
                    <span>${y.tag}</span>
                  </div>
                  <pre class="lp-stage-pre"><code>${y.code}</code></pre>
                  <div class="lp-stage-glass-foot">
                    <span class="lp-stage-metric">${y.metric}</span>
                    <a class="lp-btn lp-btn--nv" href="${p?"#/dashboard":"#/register"}">${a("lp.ctaStart")} ${l.arrow}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Section D: Big Impact Numbers -->
        <section class="lp-section lp-numbers-sec" id="institutions">
          <div class="lp-numbers-grid">
            <div class="lp-num-item">
              <strong>${a("lp.stat1Val")}</strong>
              <span>${a("lp.stat1Lbl")}</span>
            </div>
            <div class="lp-num-item">
              <strong>${a("lp.stat2Val")}</strong>
              <span>${a("lp.stat2Lbl")}</span>
            </div>
            <div class="lp-num-item">
              <strong>${a("lp.stat3Val")}</strong>
              <span>${a("lp.stat3Lbl")}</span>
            </div>
            <div class="lp-num-item">
              <strong>${a("lp.stat4Val")}</strong>
              <span>${a("lp.stat4Lbl")}</span>
            </div>
          </div>
        </section>
      </main>

      <!-- 5. NVIDIA Pitch-Black Corporate Footer with #76B900 Links + Lovable Aurora Top Banner + White Legal Bar -->
      <footer class="lp-nv-footer">
        <div class="lp-nv-footer-cta">
          <h2>${a("lp.bottomTitle")}</h2>
          <p>${a("lp.bottomSub")}</p>
          <div class="lp-bottom-btns">
            ${p?`<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/dashboard">${a("lp.backApp")}</a>`:`<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/register">${a("lp.ctaStart")} ${l.arrow}</a>
                 <a class="lp-btn lp-btn--dark-outline lp-btn--lg" href="#/guest">${a("lp.ctaGuest")}</a>`}
          </div>
        </div>

        <div class="lp-nv-footer-main">
          <div class="lp-nv-footer-col">
            <h4>O'quv Yo'nalishlari</h4>
            <a href="#carousel-sec" data-mode="kids">Foundation Dasturi (7–10 yosh)</a>
            <a href="#carousel-sec" data-mode="teen">Python Engineering (11–16 yosh)</a>
            <a href="#/guest">Klaviatura trenajori</a>
            <a href="#bento" data-scroll="bento">50 Bosqichli Kibi Labirinti</a>
          </div>

          <div class="lp-nv-footer-col">
            <h4>Maktab va Ustozlar</h4>
            <a href="#/register">Ustoz sifatida ro'yxatdan o'tish</a>
            <a href="#bento" data-scroll="bento">6 xonali kodli xonalar</a>
            <a href="#bento" data-scroll="bento">CSV fayldan savollar yuklash</a>
            <a href="#methodology" data-scroll="methodology">4 bosqichli metodika</a>
          </div>

          <div class="lp-nv-footer-col">
            <h4>Platforma va Hisob</h4>
            <a href="#/login">${a("lp.ctaLogin")}</a>
            <a href="#/register">${a("lp.ctaRegister")}</a>
            <a href="#/guest">${a("lp.ctaGuest")}</a>
            <a href="#institutions" data-scroll="institutions">Raqamlarda CodeKids</a>
          </div>
        </div>

        <div class="lp-nv-legal">
          <div class="lp-nv-legal-inner">
            <div class="lp-brand">
              ${C}
              <span class="lp-brand-name">CodeKids</span>
            </div>
            <span>© ${new Date().getFullYear()} CodeKids. ${a("lp.footerRights")}</span>
            <div class="lp-nv-legal-links">
              <a href="#/login">Kirish</a>
              <a href="#/register">Ro'yxatdan o'tish</a>
              <a href="#/guest">Demo</a>
            </div>
          </div>
        </div>
      </footer>
    `,s.querySelectorAll("[data-mode]").forEach(t=>{t.onclick=e=>{t.tagName==="A"&&e.preventDefault(),i=t.dataset.mode,r=i==="teen"?0:1,E(i),c()}}),s.querySelectorAll("[data-hero-tab]").forEach(t=>{t.onclick=()=>{r=Number(t.dataset.heroTab)||0;const e=g[r]?.modeTarget;e&&e!==i&&(i=e,E(i)),c()}}),s.querySelectorAll("[data-scroll]").forEach(t=>{t.onclick=e=>{e.preventDefault(),s.querySelector(`#${t.dataset.scroll}`)?.scrollIntoView({behavior:"smooth",block:"start"})}});const w=s.querySelector("#lp-capsule-form");w&&(w.onsubmit=t=>{t.preventDefault();const e=s.querySelector("#lp-pin-input")?.value.trim().toUpperCase()||"";if(/^[A-Z0-9]{6}$/.test(e)){location.hash=`#/room/${e}`;return}if(e.length>0&&e.length<6){R(a("home.code6"),"error");return}location.hash=p?"#/dashboard":"#/register"});const n=s.querySelector("#nv-track"),A=s.querySelector("#nv-prog");if(n&&A){const t=()=>{const e=Math.max(1,n.scrollWidth-n.clientWidth);k=Math.min(100,Math.max(20,Math.round(20+n.scrollLeft/e*80))),A.style.width=`${k}%`};n.addEventListener("scroll",t,{passive:!0}),s.querySelector("#cr-prev")?.addEventListener("click",()=>{n.scrollBy({left:-320,behavior:"smooth"})}),s.querySelector("#cr-next")?.addEventListener("click",()=>{n.scrollBy({left:320,behavior:"smooth"})})}s.querySelectorAll("[data-step]").forEach(t=>{t.onclick=()=>{u=Number(t.dataset.step)||0,c()}});const I=s.querySelector("#tw-size");I&&(I.onclick=()=>{m=(m+1)%L.length,c()});const O=s.querySelector("#tw-bonus");O&&(O.onclick=()=>{h=(h+1)%T.length,c()});const D=s.querySelector("#dm-orb");D&&(D.onclick=()=>{v+=T[h];const t=s.querySelector("#dm-score");t&&(t.textContent=String(v))})}return c(),M.replaceChildren(s),()=>{}}export{U as mountLanding};
