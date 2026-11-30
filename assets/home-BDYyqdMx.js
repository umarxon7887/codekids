const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/profile-DYj4CyVq.js","assets/index-BCEqG_OJ.js","assets/index-CMtrLwpu.css","assets/coin-Dp3B3FcW.js","assets/profile-CWIoCVcP.css"])))=>i.map(i=>d[i]);
import{t as a,b as f,h as C,l as x,e as r,c as F,d as M,_ as S,a as g,B as T,j as E,k as _,g as G}from"./index-BCEqG_OJ.js";/* empty css             *//* empty css                */import{a as k}from"./coin-Dp3B3FcW.js";const h=c=>`${T}${c}`,j={logo:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',kb:'<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',maze:'<path d="M3 3h18v18H3zM8 3v8h8M16 21v-6M3 14h5"/>',term:'<path d="M4 17l6-5-6-5M12 19h8"/>',blocks:'<rect x="3" y="4" width="11" height="6" rx="2"/><rect x="7" y="14" width="14" height="6" rx="2"/><path d="M8 10v4"/>'},m=(c,e=26,p=2)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round">${j[c]}</svg>`;function w(c){let e={};try{e=JSON.parse(localStorage.getItem(`ck_kl_${c?.id??"guest"}`)||"{}")||{}}catch{}const p=Object.keys(e).length,i=Object.values(e).reduce((l,d)=>l+(Number(d)||0),0);return p?a("home.klProgress",{done:p,stars:i}):a("home.klD")}function D(c){let e={};try{e=JSON.parse(localStorage.getItem(`ck_kl_${c?.id??"guest"}`)||"{}")||{}}catch{}return{done:Object.keys(e).length,stars:Object.values(e).reduce((p,i)=>p+(Number(i)||0),0)}}function z(c,e,p){const i=e.nickname||a("app.friend");let l=f();const d=C(`
    <section class="hm" data-mode="${l}">
      <header class="hm-top">
        <div class="hm-brand">
          <span class="hm-logo">${m("logo",22,2.2)}</span>CodeKids
          <a class="hm-about-link" href="#/welcome">${a("lp.aboutBtn")}</a>
        </div>
        <div class="hm-right">
          <div class="mode-switch" role="group" aria-label="${a("mode.switchLabel")}">
            <button type="button" data-mode="kids" aria-pressed="${l==="kids"}">🐣 ${a("mode.kidsShort")}</button>
            <button type="button" data-mode="teen" aria-pressed="${l==="teen"}">🚀 ${a("mode.teenShort")}</button>
          </div>
          ${x()}
          <a class="ck-coins hm-coins" href="#/typing-lessons" title="${a("home.coins")}" hidden>${k(22)}<b>0</b><span class="sr">coin</span></a>
          <button class="hm-me" id="me"><span class="hm-ava">${r(i[0].toUpperCase())}</span>${r(i)}</button>
          <button class="btn btn--ghost hm-out hm-out--top" data-out>${a("app.logout")}</button>
        </div>
      </header>
      <div class="hm-toprow">
        <div class="hm-hi">
          <div class="hm-hi-txt">
            <h1 id="hm-greeting">${l==="teen"?a("home.teenHi",{name:r(i)}):a("home.hi",{name:r(i)})}</h1>
            <p id="hm-sub">${l==="teen"?a("home.pyLabSub"):a("home.today")}</p>
            <span class="hm-bubble" data-bubble hidden></span>
          </div>
          <img class="hm-hi-kibi" src="${h("it/kibi/salom.webp")}" alt="" loading="lazy">
        </div>
        <aside class="hm-stats" aria-label="${a("home.myStats")}">
          <h2>${a("home.myStats")}</h2>
          <a class="hm-st" href="#/typing-lessons">
            <span class="hm-st-ic" style="background:#FFF1C9">${k(30)}</span>
            <b>${a("home.coins")}</b><span class="hm-st-coins" data-st-coins>0</span>
            <small class="hm-st-sub">${a("home.coinsD")}</small>
          </a>
          <a class="hm-st" href="#/typing-lessons">
            <span class="hm-st-ic" style="background:var(--butter);color:#6B4E00">${m("kb",22)}</span>
            <b>${a("home.tl")}</b><small data-st-tl>0 / 30</small>
            <span class="hm-st-bar"><i data-st-tlbar style="width:0%"></i></span>
          </a>
          <a class="hm-st" href="#/kod-labirint">
            <span class="hm-st-ic" style="background:var(--peach)"><img src="${h("kl/kibi-head.webp")}" alt="" width="30" height="30"></span>
            <b>${a("home.kl")}</b><small data-st-kl>0 / 50 · ⭐ 0</small>
            <span class="hm-st-bar"><i data-st-klbar style="width:0%"></i></span>
          </a>
        </aside>
      </div>
      <div class="hm-teen-sec" id="teen-sec" ${l==="teen"?"":"hidden"}>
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
        <a class="hm-card hm-c-race" href="#/typing" style="background:var(--sky)">
          <img class="hm-art" src="${h("cars/car-01.webp")}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-ic" style="color:#1F5C8A">${m("kb")}</span>
            <b>Typing Race</b><span class="d" style="color:#3F5566">${a("home.raceD")}</span>
            <span class="hm-go">${a("home.start")}</span>
          </span>
        </a>
        <a class="hm-card hm-c-tl" href="#/typing-lessons" style="background:var(--butter)">
          <img class="hm-art" src="${h("coin/coin-256.webp")}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic">${k(34)}</span><span class="hm-new" style="color:#7A5A00">${a("home.new")}</span></span>
            <b>${a("home.tl")}</b><span class="d" data-tl style="color:#6B4E00">${a("home.tlD")}</span>
            <span class="hm-mbar"><i data-tlbar style="width:0%"></i></span>
            <span class="hm-go">${a("home.toLessons")}</span>
          </span>
        </a>
        <form class="hm-card hm-c-join" id="join" style="background:var(--mint)" novalidate>
          <div class="hm-body">
            <span class="hm-ic" style="color:#1F5C41">${m("maze")}</span>
            <b>${a("home.join")}</b><span class="d" style="color:#335646">${a("home.joinD")}</span>
            <div class="hm-join">
              <input id="code" maxlength="6" placeholder="${a("home.codePh")}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${a("home.codeLabel")}">
              <button class="btn" type="submit">${a("home.enter")}</button>
            </div>
          </div>
        </form>
        <a class="hm-card hm-c-kl" href="#/kod-labirint" style="background:var(--peach)">
          <img class="hm-art" src="${h("kl/kibi-front.webp")}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic" style="color:#2F63C9">${m("blocks")}</span><span class="hm-new" style="color:#2F63C9">${a("home.new")}</span></span>
            <b>${a("home.kl")}</b><span class="d" data-kl style="color:#3F5566">${w(e)}</span>
            <span class="hm-go">${a("home.start")}</span>
          </span>
        </a>
        <button class="hm-card hm-c-it" id="it" style="background:var(--lav)">
          <img class="hm-art" src="${h("it/kibi/tushuntirish.webp")}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic" style="color:#5B45B0">${m("term")}</span><span class="hm-new">${a("home.new")}</span></span>
            <b>${a("home.it")}</b><span class="d" style="color:#4A3D80">${a("home.itD")}</span>
            <span class="hm-chips" data-it-chips></span>
            <span class="hm-go hm-go--desk">${a("home.start")}</span>
          </span>
        </button>
      </div>
      <button class="btn btn--ghost hm-out" data-out>${a("app.logout")}</button>
    </section>`),t=s=>d.querySelector(s),u=async()=>{await E.logout(),_(),p()};d.querySelectorAll("[data-out]").forEach(s=>{s.onclick=u}),d.querySelectorAll("[data-mode]").forEach(s=>{s.onclick=()=>{l=s.dataset.mode,F(l),d.dataset.mode=l,d.querySelectorAll("[data-mode]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.mode===l))),t("#teen-sec").hidden=l!=="teen";const n=t("#me").textContent.slice(1)||i;t("#hm-greeting").textContent=l==="teen"?a("home.teenHi",{name:n}):a("home.hi",{name:n}),t("#hm-sub").textContent=l==="teen"?a("home.pyLabSub"):a("home.today")}}),t("#join").onsubmit=s=>{s.preventDefault();const n=t("#code").value.trim().toUpperCase();if(n.length!==6){M(a("home.code6"),"error"),t("#code").focus();return}location.hash=`#/room/${n}`},t("#it").onclick=()=>{location.hash="#/it"},t("#me").onclick=async()=>{const{openProfile:s}=await S(async()=>{const{openProfile:n}=await import("./profile-DYj4CyVq.js");return{openProfile:n}},__vite__mapDeps([0,1,2,3,4]));s({onLogout:u,onChange:n=>{const o=n.nickname||a("app.friend");t("#me").innerHTML=`<span class="hm-ava">${r(o[0].toUpperCase())}</span>${r(o)}`,t(".hm-hi h1").textContent=a("home.hi",{name:o})}})};const y=()=>{const s=D(e);t("[data-st-kl]").textContent=`${s.done} / 50 · ⭐ ${s.stars}`,t("[data-st-klbar]").style.width=`${Math.min(100,Math.round(s.done/50*100))}%`};return y(),c.replaceChildren(d),g.get("/typing-lessons",{query:{lang:G()}}).then(({stats:s})=>{const n=t(".hm-coins");n.querySelector("b").textContent=String(s.coins),n.hidden=!1,t("[data-tl]").textContent=s.done?a("home.tlProgress",s):a("home.tlD");const o=Number(s.total)||0,b=Number(s.done)||0,$=o?Math.round(b/o*100):0;if(t("[data-st-coins]").textContent=String(s.coins??0),t("[data-st-tl]").textContent=`${b} / ${o}`,t("[data-st-tlbar]").style.width=`${$}%`,t("[data-tlbar]").style.width=`${$}%`,o&&b<o){const v=t("[data-bubble]");v.textContent=a("home.nextTl",{n:b+1}),v.hidden=!1}}).catch(()=>{}),g.get("/kodlab").then(({progress:s})=>{try{localStorage.setItem(`ck_kl_${e?.id??"guest"}`,JSON.stringify(s))}catch{}t("[data-kl]").textContent=w(e),y()}).catch(()=>{}),g.get("/it/path").then(({sections:s})=>{const n=t("[data-it-chips]");n.innerHTML=(s||[]).slice(0,6).map(o=>`<span>${r(o.title)}</span>`).join("")}).catch(()=>{}),()=>{}}export{z as mountHome};
