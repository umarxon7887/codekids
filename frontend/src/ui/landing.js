/**
 * @file CodeKids Bosh sahifa (Lovable.dev × NVIDIA.com uyg'unlashgan dizayn):
 * - NVIDIA Carbon-Black Hero + #76B900 Electric Green urg'ular + 4 ta pastki slayd-tablar
 * - Lovable Aurora Mesh nuri + Interaktiv Workspace / Kod Kapsulasi
 * - Lovable 3-ustunli Bento Grid + NVIDIA gorizontal < > karusel (yashil progress-bar bilan)
 * - Obsidian Dark 4-bosqichli metodika va NVIDIA/Lovable uslubidagi Footer.
 * Platforma ichidagi bolalar dizayniga (.hm va o'yinlarga) ta'sir qilmaydi.
 */
import '../styles/landing.css';
import { getAgeMode, setAgeMode } from '../core/settings.js';
import { getUser, getAccessToken } from '../core/state.js';
import { toast } from '../core/toast.js';
import { t, langButton } from '../i18n/index.js';
import { html } from '../utils/dom.js';

const LOGO_MARK = `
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
`;

const IC = {
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  up: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  chev: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
};

const SIZES = [44, 62, 82];
const BONUSES = [5, 10, 25];

export function mountLanding(root) {
  let mode = getAgeMode();
  let heroTab = mode === 'teen' ? 0 : 1;
  let sizeIdx = 1;
  let bonusIdx = 1;
  let demoScore = 40;
  let activeStep = 0;
  let scrollPct = 28;
  const loggedIn = Boolean(getAccessToken() && getUser());

  const view = html(`<div class="lp" data-mode="${mode}"></div>`);

  function renderContent() {
    view.dataset.mode = mode;
    const isTeen = mode === 'teen';
    const curSize = SIZES[sizeIdx];
    const curBonus = BONUSES[bonusIdx];

    // NVIDIA-style 4 Hero Slides
    const heroSlides = [
      {
        kicker: 'PYTHON ENGINEERING · 11–16 YOSH',
        label: 'Python Studio',
        tabTitle: '7 ta Python o\'yini (tayyorlanmoqda)',
        title: t('lp.heroTeenTitle'),
        sub: t('lp.heroTeenSub'),
        modeTarget: 'teen',
      },
      {
        kicker: 'ALGORITHMIC COMPUTING · 7–10 YOSH',
        label: 'Foundation & Algoritm',
        tabTitle: '50 bosqichli Kibi labirinti va IT asoslari',
        title: t('lp.heroKidsTitle'),
        sub: t('lp.heroKidsSub'),
        modeTarget: 'kids',
      },
      {
        kicker: 'HIGH-SPEED MOTORICS · UZ / RU',
        label: 'Touch Typing Engine',
        tabTitle: '6 darajali klaviatura kursi va botlar poygasi',
        title: 'Klaviaturada tez va aniq yozishni o\'rganing',
        sub: '6 daraja: har birida 4 ta dars va imtihon. Tangalar, yulduzlar, tezlik (WPM) va aniqlik ko\'rsatkichi. O\'zbek va rus tilida.',
        modeTarget: mode,
      },
      {
        kicker: 'CLASSROOM INFRASTRUCTURE · REAL-TIME',
        label: 'Maktab va Ustozlar',
        tabTitle: '6 xonali kod, CSV savollar va 3D Labirint',
        title: 'Sinflar, jonli musobaqalar va sinf statistikasi',
        sub: 'Ustoz CSV fayldan savollar yuklaydi va 6 xonali kod bilan butun sinf uchun jonli Typing Race yoki 3D Labirint ochadi.',
        modeTarget: mode,
      },
    ];

    const curHero = heroSlides[heroTab] || heroSlides[0];

    const stepStages = [
      {
        tag: 'STAGE 01 · SYSTEM OBSERVATION',
        title: t('lp.how1T'),
        desc: t('lp.how1D'),
        code: `# 01. Tizim holati va telemetriya\nengine = CodeKidsRuntime(fps=60, arch="${isTeen ? 'python_3' : 'foundation'}")\nengine.attach_inspector(physics=True, collision_grid=True)`,
        metric: 'O\'yinni kuzatish',
      },
      {
        tag: 'STAGE 02 · ARCHITECTURE DECOMPOSITION',
        title: t('lp.how2T'),
        desc: t('lp.how2D'),
        code: `# 02. Arxitekturaviy qatlamlarga ajratish\npipeline = [\n  "input_controller",   # Klaviatura va hodisalar\n  "kinematics_core",    # Koordinata (x, y) va vektorlar\n  "state_evaluator"     # Ball, shartlar va g'alaba\n]`,
        metric: '3 ta mantiqiy qatlam',
      },
      {
        tag: 'STAGE 03 · CODE & SYNTAX ANALYSIS',
        title: t('lp.how3T'),
        desc: t('lp.how3D'),
        code: `# 03. Har bir qator vazifasini o'qish\nif target.distance_to(cursor) <= ${curSize}:\n    session.score += ${curBonus}\n    target.relocate_next()`,
        metric: 'Qatorma-qator o\'qish',
      },
      {
        tag: 'STAGE 04 · LIVE MODIFICATION',
        title: t('lp.how4T'),
        desc: t('lp.how4D'),
        code: `# 04. Parametrlarni o'zgartirib sinash\ntarget_radius = ${curSize}   # Real vaqtda o'zgaradi\nreward_step   = +${curBonus}  # Joriy ball: ${demoScore}`,
        metric: 'O\'zgartirib sinash',
      },
    ];

    const curStage = stepStages[activeStep] || stepStages[0];

    const carouselItems = isTeen
      ? [
          { tag: 'PYTHON | MODULE 01', code: 'PY-101', title: t('lp.pyGame1'), desc: t('lp.pyGame1Topic'), status: t('lp.soonTag'), live: false, accent: 'green' },
          { tag: 'PYTHON | MODULE 02', code: 'PY-102', title: t('lp.pyGame2'), desc: t('lp.pyGame2Topic'), status: t('lp.soonTag'), live: false, accent: 'blue' },
          { tag: 'PYTHON | MODULE 03', code: 'PY-103', title: t('lp.pyGame3'), desc: t('lp.pyGame3Topic'), status: t('lp.soonTag'), live: false, accent: 'purple' },
          { tag: 'PYTHON | MODULE 04', code: 'PY-104', title: t('lp.pyGame4'), desc: t('lp.pyGame4Topic'), status: t('lp.soonTag'), live: false, accent: 'green' },
          { tag: 'PYTHON | MODULE 05', code: 'PY-201', title: t('lp.pyGame5'), desc: t('lp.pyGame5Topic'), status: t('lp.soonTag'), live: false, accent: 'blue' },
          { tag: 'PYTHON | MODULE 06', code: 'PY-202', title: t('lp.pyGame6'), desc: t('lp.pyGame6Topic'), status: t('lp.soonTag'), live: false, accent: 'purple' },
          { tag: 'PYTHON | MODULE 07', code: 'PY-301', title: t('lp.pyGame7'), desc: t('lp.pyGame7Topic'), status: t('lp.soonTag'), live: false, accent: 'green' },
        ]
      : [
          { tag: 'ALGORITM | 50 DARAJA', code: 'ALG-50', title: t('home.kl'), desc: t('home.klD'), status: 'Active', live: true, accent: 'green' },
          { tag: 'MOTORIKA | 6 BOSQICH', code: 'WPM-06', title: t('home.tl'), desc: t('home.tlD'), status: 'Active', live: true, accent: 'blue' },
          { tag: 'NAZARIYA | 4 DARS', code: 'IT-CORE', title: t('home.it'), desc: t('home.itD'), status: 'Active', live: true, accent: 'purple' },
          { tag: 'MULTIPLAYER | 3D & POYGA', code: 'RT-LAB', title: 'Typing Race & 3D Labirint', desc: t('home.raceD'), status: 'Active', live: true, accent: 'green' },
        ];

    view.innerHTML = `
      <!-- 1. Top Sticky White Navbar (NVIDIA + Lovable Clean Header) -->
      <header class="lp-nav">
        <div class="lp-nav-inner">
          <div class="lp-nav-left">
            <a class="lp-brand" href="#/">
              ${LOGO_MARK}
              <span class="lp-brand-name">CodeKids</span>
              <span class="lp-nv-badge">EDTECH</span>
            </a>
            <nav class="lp-links" aria-label="Primary">
              <a href="#bento" data-scroll="bento">${t('lp.navPrograms')} ${IC.chev}</a>
              <a href="#carousel-sec" data-scroll="carousel-sec">Modullar ${IC.chev}</a>
              <a href="#methodology" data-scroll="methodology">${t('lp.navMethod')}</a>
              <a href="#institutions" data-scroll="institutions">${t('lp.navSchools')}</a>
            </nav>
          </div>

          <div class="lp-nav-right">
            <div class="lp-top-seg" role="group" aria-label="${t('mode.switchLabel')}">
              <button type="button" data-mode="kids" aria-pressed="${!isTeen}">7–10 Foundation</button>
              <button type="button" data-mode="teen" aria-pressed="${isTeen}">11–16 Python</button>
            </div>
            ${langButton()}
            ${loggedIn
              ? `<a class="lp-btn lp-btn--nv" href="#/dashboard">${t('lp.backApp')}</a>`
              : `<a class="lp-btn lp-btn--light" href="#/login">${t('lp.ctaLogin')}</a>
                 <a class="lp-btn lp-btn--nv" href="#/register">${t('lp.ctaStart')}</a>`}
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
              <span>${curHero.kicker}</span>
            </div>
            <h1>${curHero.title}</h1>
            <p class="lp-hero-lead">${curHero.sub}</p>

            <div class="lp-hero-ctas">
              ${loggedIn
                ? `<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/dashboard">${t('lp.backApp')} ${IC.arrow}</a>`
                : `<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/register">${t('lp.ctaStart')} ${IC.arrow}</a>
                   <a class="lp-btn lp-btn--dark-outline lp-btn--lg" href="#/guest">${t('lp.ctaGuest')}</a>`}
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
                  <div>target_radius = <button type="button" class="lp-nv-chip" id="tw-size">${curSize}px</button></div>
                  <div>reward_points = <button type="button" class="lp-nv-chip" id="tw-bonus">+${curBonus}</button></div>
                  <div><span class="kw">if</span> sensor.hit_target: score += reward_points</div>
                </div>
                <div class="lp-fusion-arena">
                  <div class="lp-arena-telemetry">
                    <span>TELEMETRY.SCORE</span>
                    <strong id="dm-score">${demoScore}</strong>
                    <small>${t('lp.demoClickHint')}</small>
                  </div>
                  <button
                    type="button"
                    class="lp-nv-orb"
                    id="dm-orb"
                    style="width:${curSize}px;height:${curSize}px"
                    title="${t('lp.demoClickHint')}"
                  >
                    <span></span>
                  </button>
                </div>
              </div>

              <!-- Lovable-Style White Prompt / PIN Capsule nested inside the Hero Stage -->
              <form class="lp-lovable-bar" id="lp-capsule-form" novalidate>
                <a class="lp-circle-btn" href="#/guest" title="${t('lp.ctaGuest')}">${IC.plus}</a>
                <input
                  id="lp-pin-input"
                  type="text"
                  maxlength="40"
                  autocomplete="off"
                  placeholder="${t('lp.promptPh')}"
                  aria-label="${t('lp.promptPh')}"
                />
                <button type="button" class="lp-mode-pill" data-mode="${isTeen ? 'kids' : 'teen'}">
                  ${isTeen ? 'Python · 11–16' : 'Kids · 7–10'} ${IC.chev}
                </button>
                <button type="submit" class="lp-nv-submit" title="${t('lp.ctaStart')}" aria-label="${t('lp.ctaStart')}">
                  ${IC.up}
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- NVIDIA Signature Bottom Hero Carousel Progress Tabs -->
        <div class="lp-nv-tabs" role="tablist" aria-label="Hero Highlights">
          ${heroSlides.map((s, idx) => `
            <button
              type="button"
              class="lp-nv-tab ${heroTab === idx ? 'is-active' : ''}"
              data-hero-tab="${idx}"
              role="tab"
              aria-selected="${heroTab === idx}"
            >
              <span class="lp-nv-tab-bar"></span>
              <span class="lp-nv-tab-cat">${s.label}</span>
              <strong class="lp-nv-tab-title">${s.tabTitle}</strong>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- 4. Main Content -->
      <main class="lp-container">
        <!-- Section A: Lovable 3-Column Bento Grid with NVIDIA Green Accents -->
        <section class="lp-section" id="bento">
          <div class="lp-sec-center">
            <span class="lp-kicker-green">ARCHITECTURE &amp; CAPABILITIES</span>
            <h2>${t('lp.bentoTitle')}</h2>
            <p>${t('lp.bentoSub')}</p>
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
                <h3>${t('lp.ov1Title')}</h3>
                <p>${t('lp.ov1Desc')}</p>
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
                    <div>&nbsp;&nbsp;velocity = (${curSize}, ${curBonus})</div>
                    <div>&nbsp;&nbsp;active_score = ${demoScore}</div>
                  </div>
                  <div class="lp-mini-stage">
                    <span class="lp-mini-score">STATUS: <b>TAYYORLANMOQDA</b></span>
                    <span class="lp-tag-green">7 ta o'yin</span>
                  </div>
                </div>
              </div>
              <div class="lp-bento-copy">
                <span class="lp-card-eyebrow">PYTHON STUDIO · 11–16 YOSH</span>
                <h3>${t('lp.ov2Title')}</h3>
                <p>${t('lp.ov2Desc')}</p>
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
                <h3>${t('lp.ov3Title')}</h3>
                <p>${t('lp.ov3Desc')}</p>
              </div>
            </article>
          </div>
        </section>

        <!-- Section B: NVIDIA Signature 2-Column Domain Carousel (Left Context + Right Horizontal Cards & #76B900 Controls + Progress Bar) -->
        <section class="lp-section lp-nv-domain" id="carousel-sec">
          <div class="lp-nv-domain-left">
            <span class="lp-kicker-green">CURRICULUM STREAM</span>
            <h2>${isTeen ? t('lp.secTracksTeen') : t('lp.secTracksKids')}</h2>
            <p>${t('lp.secTracksSub')}</p>

            <div class="lp-curr-switch" role="group" aria-label="${t('mode.switchLabel')}">
              <button type="button" data-mode="kids" aria-pressed="${!isTeen}">${t('mode.kids')}</button>
              <button type="button" data-mode="teen" aria-pressed="${isTeen}">${t('mode.teen')}</button>
            </div>

            <div class="lp-nv-quicklinks">
              <div class="lp-nv-ql-title">${IC.check} Tezkor havolalar</div>
              <a href="#/guest">Klaviatura trenajori (Demo) →</a>
              <a href="#/register">O'quvchi sifatida boshlash →</a>
              <a href="#/register">Ustoz sifatida sinf ochish →</a>
            </div>
          </div>

          <div class="lp-nv-domain-right">
            <div class="lp-nv-carousel-controls">
              <span class="lp-nv-count">${isTeen ? `${carouselItems.length} modul rejada` : `${carouselItems.length} modul mavjud`}</span>
              <div class="lp-nv-arrows">
                <button type="button" class="lp-nv-arrow" id="cr-prev" aria-label="Oldingi">${IC.left}</button>
                <button type="button" class="lp-nv-arrow" id="cr-next" aria-label="Keyingi">${IC.right}</button>
              </div>
            </div>

            <div class="lp-nv-track" id="nv-track">
              ${carouselItems.map((c) => `
                <article class="lp-nv-card">
                  <div class="lp-nv-card-banner lp-nv-card-banner--${c.accent}">
                    <span class="lp-nv-card-code">${c.code}</span>
                    <span class="lp-nv-card-status ${c.live ? 'is-live' : ''}">${c.status}</span>
                  </div>
                  <div class="lp-nv-card-body">
                    <span class="lp-nv-card-tag">${c.tag}</span>
                    <h3>${c.title}</h3>
                    <p>${c.desc}</p>
                    <a class="lp-nv-card-link" href="${loggedIn ? '#/dashboard' : '#/register'}">
                      Modulni ochish ${IC.arrow}
                    </a>
                  </div>
                </article>
              `).join('')}
            </div>

            <!-- NVIDIA Signature Green Horizontal Progress Bar -->
            <div class="lp-nv-progress">
              <div class="lp-nv-progress-thumb" id="nv-prog" style="width:${scrollPct}%"></div>
            </div>
          </div>
        </section>

        <!-- Section C: Obsidian Dark 4-Stage Methodology Block (Lovable × NVIDIA) -->
        <section class="lp-section" id="methodology">
          <div class="lp-dark-box">
            <div class="lp-dark-head">
              <span class="lp-kicker-green">ENGINEERING METHODOLOGY</span>
              <h2>${t('lp.secHow')}</h2>
              <p>${t('lp.secHowSub')}</p>
            </div>

            <div class="lp-dark-split">
              <div class="lp-dark-tabs" role="tablist">
                ${[
                  { num: '01', t: t('lp.how1T'), d: t('lp.how1D') },
                  { num: '02', t: t('lp.how2T'), d: t('lp.how2D') },
                  { num: '03', t: t('lp.how3T'), d: t('lp.how3D') },
                  { num: '04', t: t('lp.how4T'), d: t('lp.how4D') },
                ].map((s, idx) => `
                  <button
                    type="button"
                    class="lp-dark-tab ${activeStep === idx ? 'is-active' : ''}"
                    data-step="${idx}"
                    role="tab"
                    aria-selected="${activeStep === idx}"
                  >
                    <div class="lp-dark-tab-top">
                      <span class="lp-dark-num">${s.num}</span>
                      <b>${s.t}</b>
                    </div>
                    <p>${s.d}</p>
                  </button>
                `).join('')}
              </div>

              <div class="lp-dark-stage">
                <div class="lp-stage-glass">
                  <div class="lp-stage-glass-top">
                    <div class="lp-dots"><i></i><i></i><i></i></div>
                    <span>${curStage.tag}</span>
                  </div>
                  <pre class="lp-stage-pre"><code>${curStage.code}</code></pre>
                  <div class="lp-stage-glass-foot">
                    <span class="lp-stage-metric">${curStage.metric}</span>
                    <a class="lp-btn lp-btn--nv" href="${loggedIn ? '#/dashboard' : '#/register'}">${t('lp.ctaStart')} ${IC.arrow}</a>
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
              <strong>${t('lp.stat1Val')}</strong>
              <span>${t('lp.stat1Lbl')}</span>
            </div>
            <div class="lp-num-item">
              <strong>${t('lp.stat2Val')}</strong>
              <span>${t('lp.stat2Lbl')}</span>
            </div>
            <div class="lp-num-item">
              <strong>${t('lp.stat3Val')}</strong>
              <span>${t('lp.stat3Lbl')}</span>
            </div>
            <div class="lp-num-item">
              <strong>${t('lp.stat4Val')}</strong>
              <span>${t('lp.stat4Lbl')}</span>
            </div>
          </div>
        </section>
      </main>

      <!-- 5. NVIDIA Pitch-Black Corporate Footer with #76B900 Links + Lovable Aurora Top Banner + White Legal Bar -->
      <footer class="lp-nv-footer">
        <div class="lp-nv-footer-cta">
          <h2>${t('lp.bottomTitle')}</h2>
          <p>${t('lp.bottomSub')}</p>
          <div class="lp-bottom-btns">
            ${loggedIn
              ? `<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/dashboard">${t('lp.backApp')}</a>`
              : `<a class="lp-btn lp-btn--nv lp-btn--lg" href="#/register">${t('lp.ctaStart')} ${IC.arrow}</a>
                 <a class="lp-btn lp-btn--dark-outline lp-btn--lg" href="#/guest">${t('lp.ctaGuest')}</a>`}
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
            <a href="#/login">${t('lp.ctaLogin')}</a>
            <a href="#/register">${t('lp.ctaRegister')}</a>
            <a href="#/guest">${t('lp.ctaGuest')}</a>
            <a href="#institutions" data-scroll="institutions">Raqamlarda CodeKids</a>
          </div>
        </div>

        <div class="lp-nv-legal">
          <div class="lp-nv-legal-inner">
            <div class="lp-brand">
              ${LOGO_MARK}
              <span class="lp-brand-name">CodeKids</span>
            </div>
            <span>© ${new Date().getFullYear()} CodeKids. ${t('lp.footerRights')}</span>
            <div class="lp-nv-legal-links">
              <a href="#/login">Kirish</a>
              <a href="#/register">Ro'yxatdan o'tish</a>
              <a href="#/guest">Demo</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    // Mode switch handlers
    view.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.onclick = (e) => {
        if (btn.tagName === 'A') e.preventDefault();
        mode = btn.dataset.mode;
        heroTab = mode === 'teen' ? 0 : 1;
        setAgeMode(mode);
        renderContent();
      };
    });

    // NVIDIA Hero Slide Tabs
    view.querySelectorAll('[data-hero-tab]').forEach((tab) => {
      tab.onclick = () => {
        heroTab = Number(tab.dataset.heroTab) || 0;
        const targetMode = heroSlides[heroTab]?.modeTarget;
        if (targetMode && targetMode !== mode) {
          mode = targetMode;
          setAgeMode(mode);
        }
        renderContent();
      };
    });

    // Smooth scroll links
    view.querySelectorAll('[data-scroll]').forEach((link) => {
      link.onclick = (e) => {
        e.preventDefault();
        const target = view.querySelector(`#${link.dataset.scroll}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    // Interactive prompt capsule form submission
    const form = view.querySelector('#lp-capsule-form');
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const raw = view.querySelector('#lp-pin-input')?.value.trim().toUpperCase() || '';
        if (/^[A-Z0-9]{6}$/.test(raw)) {
          location.hash = `#/room/${raw}`;
          return;
        }
        if (raw.length > 0 && raw.length < 6) {
          toast(t('home.code6'), 'error');
          return;
        }
        location.hash = loggedIn ? '#/dashboard' : '#/register';
      };
    }

    // Horizontal NVIDIA Carousel scroll & progress bar
    const track = view.querySelector('#nv-track');
    const prog = view.querySelector('#nv-prog');
    if (track && prog) {
      const updateScroll = () => {
        const max = Math.max(1, track.scrollWidth - track.clientWidth);
        scrollPct = Math.min(100, Math.max(20, Math.round(20 + (track.scrollLeft / max) * 80)));
        prog.style.width = `${scrollPct}%`;
      };
      track.addEventListener('scroll', updateScroll, { passive: true });
      view.querySelector('#cr-prev')?.addEventListener('click', () => {
        track.scrollBy({ left: -320, behavior: 'smooth' });
      });
      view.querySelector('#cr-next')?.addEventListener('click', () => {
        track.scrollBy({ left: 320, behavior: 'smooth' });
      });
    }

    // Dark methodology tabs
    view.querySelectorAll('[data-step]').forEach((tab) => {
      tab.onclick = () => {
        activeStep = Number(tab.dataset.step) || 0;
        renderContent();
      };
    });

    // Interactive Python Simulator controls in Hero
    const twSize = view.querySelector('#tw-size');
    if (twSize) {
      twSize.onclick = () => {
        sizeIdx = (sizeIdx + 1) % SIZES.length;
        renderContent();
      };
    }
    const twBonus = view.querySelector('#tw-bonus');
    if (twBonus) {
      twBonus.onclick = () => {
        bonusIdx = (bonusIdx + 1) % BONUSES.length;
        renderContent();
      };
    }
    const orb = view.querySelector('#dm-orb');
    if (orb) {
      orb.onclick = () => {
        demoScore += BONUSES[bonusIdx];
        const scEl = view.querySelector('#dm-score');
        if (scEl) scEl.textContent = String(demoScore);
      };
    }
  }

  renderContent();
  root.replaceChildren(view);
  return () => {};
}
