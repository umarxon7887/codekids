const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/profile-Bfct7ka1.js","assets/index-CmI7VU_t.js","assets/index-CMtrLwpu.css","assets/coin-iJLi-hTO.js","assets/profile-CWIoCVcP.css"])))=>i.map(i=>d[i]);
import{t as a,b as g,h as k,l as y,e as d,c as $,d as f,_ as w,a as b,j as C,k as F,g as M}from"./index-CmI7VU_t.js";/* empty css             *//* empty css                */import{a as v}from"./coin-iJLi-hTO.js";const T={logo:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',kb:'<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',maze:'<path d="M3 3h18v18H3zM8 3v8h8M16 21v-6M3 14h5"/>',term:'<path d="M4 17l6-5-6-5M12 19h8"/>',blocks:'<rect x="3" y="4" width="11" height="6" rx="2"/><rect x="7" y="14" width="14" height="6" rx="2"/><path d="M8 10v4"/>'},h=(r,l=26,p=2)=>`<svg aria-hidden="true" width="${l}" height="${l}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round">${T[r]}</svg>`;function u(r){let l={};try{l=JSON.parse(localStorage.getItem(`ck_kl_${r?.id??"guest"}`)||"{}")||{}}catch{}const p=Object.keys(l).length,c=Object.values(l).reduce((t,n)=>t+(Number(n)||0),0);return p?a("home.klProgress",{done:p,stars:c}):a("home.klD")}function D(r,l,p){const c=l.nickname||a("app.friend");let t=g();const n=k(`
    <section class="hm" data-mode="${t}">
      <header class="hm-top">
        <div class="hm-brand">
          <span class="hm-logo">${h("logo",22,2.2)}</span>CodeKids
          <a class="hm-about-link" href="#/welcome">${a("lp.aboutBtn")}</a>
        </div>
        <div class="hm-right">
          <div class="mode-switch" role="group" aria-label="${a("mode.switchLabel")}">
            <button type="button" data-mode="kids" aria-pressed="${t==="kids"}">🐣 ${a("mode.kidsShort")}</button>
            <button type="button" data-mode="teen" aria-pressed="${t==="teen"}">🚀 ${a("mode.teenShort")}</button>
          </div>
          ${y()}
          <a class="ck-coins hm-coins" href="#/typing-lessons" title="${a("home.coins")}" hidden>${v(22)}<b>0</b><span class="sr">coin</span></a>
          <button class="hm-me" id="me"><span class="hm-ava">${d(c[0].toUpperCase())}</span>${d(c)}</button>
          <button class="btn btn--ghost hm-out hm-out--top" data-out>${a("app.logout")}</button>
        </div>
      </header>
      <div class="hm-hi">
        <h1 id="hm-greeting">${t==="teen"?a("home.teenHi",{name:d(c)}):a("home.hi",{name:d(c)})}</h1>
        <p id="hm-sub">${t==="teen"?a("home.pyLabSub"):a("home.today")}</p>
      </div>
      <div class="hm-teen-sec" id="teen-sec" ${t==="teen"?"":"hidden"}>
        <div class="hm-teen-head">
          <h2>🐍 ${a("home.pyLabTitle")}</h2>
        </div>
        <div class="lp-tracks">
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FFE4E6">🎯</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>1. ${a("lp.pyGame1")}</b><span class="lp-pill">${a("lp.readyTag")}</span></div>
              <span>${a("lp.pyGame1Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#E0F2FE">🏓</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>2. ${a("lp.pyGame2")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame2Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FEF3C7">🐦</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>3. ${a("lp.pyGame3")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame3Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#DCFCE7">🐍</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>4. ${a("lp.pyGame4")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame4Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#F3E8FF">🚗</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>5. ${a("lp.pyGame5")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame5Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#E0E7FF">👾</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>6. ${a("lp.pyGame6")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame6Topic")}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FFEDD5">🏰</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>7. ${a("lp.pyGame7")}</b><span class="lp-pill lp-pill--soon">${a("lp.soonTag")}</span></div>
              <span>${a("lp.pyGame7Topic")}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hm-cards">
        <a class="hm-card" href="#/typing" style="background:var(--sky)">
          <span class="hm-ic" style="color:#1F5C8A">${h("kb")}</span>
          <b>Typing Race</b><span class="d" style="color:#3F5566">${a("home.raceD")}</span>
          <span class="hm-go">${a("home.start")}</span>
        </a>
        <a class="hm-card" href="#/typing-lessons" style="background:var(--butter)">
          <span class="hm-row"><span class="hm-ic">${v(34)}</span><span class="hm-new" style="color:#7A5A00">${a("home.new")}</span></span>
          <b>${a("home.tl")}</b><span class="d" data-tl style="color:#6B4E00">${a("home.tlD")}</span>
          <span class="hm-go">${a("home.toLessons")}</span>
        </a>
        <form class="hm-card" id="join" style="background:var(--mint)" novalidate>
          <span class="hm-ic" style="color:#1F5C41">${h("maze")}</span>
          <b>${a("home.join")}</b><span class="d" style="color:#335646">${a("home.joinD")}</span>
          <div class="hm-join">
            <input id="code" maxlength="6" placeholder="${a("home.codePh")}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${a("home.codeLabel")}">
            <button class="btn" type="submit">${a("home.enter")}</button>
          </div>
        </form>
        <a class="hm-card" href="#/kod-labirint" style="background:var(--peach)">
          <span class="hm-row"><span class="hm-ic" style="color:#2F63C9">${h("blocks")}</span><span class="hm-new" style="color:#2F63C9">${a("home.new")}</span></span>
          <b>${a("home.kl")}</b><span class="d" data-kl style="color:#3F5566">${u(l)}</span>
          <span class="hm-go">${a("home.start")}</span>
        </a>
        <button class="hm-card" id="it" style="background:var(--lav)">
          <span class="hm-row"><span class="hm-ic" style="color:#5B45B0">${h("term")}</span><span class="hm-new">${a("home.new")}</span></span>
          <b>${a("home.it")}</b><span class="d" style="color:#4A3D80">${a("home.itD")}</span>
        </button>
      </div>
      <button class="btn btn--ghost hm-out" data-out>${a("app.logout")}</button>
    </section>`),e=s=>n.querySelector(s),m=async()=>{await C.logout(),F(),p()};return n.querySelectorAll("[data-out]").forEach(s=>{s.onclick=m}),n.querySelectorAll("[data-mode]").forEach(s=>{s.onclick=()=>{t=s.dataset.mode,$(t),n.dataset.mode=t,n.querySelectorAll("[data-mode]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.mode===t))),e("#teen-sec").hidden=t!=="teen";const o=e("#me").textContent.slice(1)||c;e("#hm-greeting").textContent=t==="teen"?a("home.teenHi",{name:o}):a("home.hi",{name:o}),e("#hm-sub").textContent=t==="teen"?a("home.pyLabSub"):a("home.today")}}),e("#join").onsubmit=s=>{s.preventDefault();const o=e("#code").value.trim().toUpperCase();if(o.length!==6){f(a("home.code6"),"error"),e("#code").focus();return}location.hash=`#/room/${o}`},e("#it").onclick=()=>{location.hash="#/it"},e("#me").onclick=async()=>{const{openProfile:s}=await w(async()=>{const{openProfile:o}=await import("./profile-Bfct7ka1.js");return{openProfile:o}},__vite__mapDeps([0,1,2,3,4]));s({onLogout:m,onChange:o=>{const i=o.nickname||a("app.friend");e("#me").innerHTML=`<span class="hm-ava">${d(i[0].toUpperCase())}</span>${d(i)}`,e(".hm-hi h1").textContent=a("home.hi",{name:i})}})},r.replaceChildren(n),b.get("/typing-lessons",{query:{lang:M()}}).then(({stats:s})=>{const o=e(".hm-coins");o.querySelector("b").textContent=String(s.coins),o.hidden=!1,e("[data-tl]").textContent=s.done?a("home.tlProgress",s):a("home.tlD")}).catch(()=>{}),b.get("/kodlab").then(({progress:s})=>{try{localStorage.setItem(`ck_kl_${l?.id??"guest"}`,JSON.stringify(s))}catch{}e("[data-kl]").textContent=u(l)}).catch(()=>{}),()=>{}}export{D as mountHome};
