(async () => {
  const list = document.getElementById("list");
  const chips = document.getElementById("chips");
  let apps = [];
  try { apps = await (await fetch("apps.json")).json(); } catch (e) { console.error(e); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // 한 줄(round cap)로 그리는 마크
  const mark = (a, { grad = false, cls = "" } = {}) => {
    const gid = `g-${a.id}-${Math.random().toString(36).slice(2, 7)}`;
    const defs = grad ? `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="96" y2="0"><stop offset="0" stop-color="${esc(a.color[0])}"/><stop offset="1" stop-color="${esc(a.color[1])}"/></linearGradient></defs>` : "";
    const stroke = grad ? ` stroke="url(#${gid})"` : "";
    const tr = a.transform ? ` transform="${esc(a.transform)}"` : "";
    return `<svg class="mk draw ${cls}" viewBox="0 0 100 100" aria-hidden="true">${defs}<path d="${esc(a.path)}"${tr} pathLength="1"${stroke}/></svg>`;
  };

  chips.innerHTML = apps.map(a => `<a class="chip" href="#${esc(a.id)}">${mark(a, { grad: true })}${esc(a.name)}</a>`).join("");
  document.getElementById("menu").innerHTML = apps.map(a =>
    `<a href="#${esc(a.id)}" style="--mc:${esc(a.color[0])};--mf:${esc(a.fg)}"><b>${esc(a.flavor)}</b>${esc(a.name)} · ${esc(a.tagline)}</a>`).join("");

  // 카드
  const scenes = [];
  apps.forEach((a, i) => {
    const wrap = document.createElement("article");
    wrap.className = "card reveal" + (i % 2 ? " flip" : "");
    wrap.id = a.id;
    wrap.style.cssText = `--i:${i};--c:${a.color[0]};--c2:${a.color[1]};--a:${a.acc};--fg:${a.fg};--ink-c:${a.ink}`;
    const real = a.screens.length > 1
      ? `<img class="h" src="${esc(a.screens[0])}" alt="${esc(a.screenAlt)}" loading="lazy"><img class="p" src="${esc(a.screens[1])}" alt="" loading="lazy">`
      : `<img class="one" src="${esc(a.screens[0])}" alt="${esc(a.screenAlt)}" loading="lazy">`;
    wrap.innerHTML =
      `<div class="txt">` +
        `<div class="head">${mark(a)}<h2 class="name">${esc(a.name)}</h2></div>` +
        `<span class="flv">${esc(a.flavor)} <small>· ${esc(a.tagline)}</small></span>` +
        `<p class="desc">${esc(a.description)}</p>` +
        `<ul class="feat">${a.features.map((f, k) => `<li style="--k:${k}">${esc(f)}</li>`).join("")}</ul>` +
        `<a class="btn" href="https://github.com/${esc(a.repo)}/releases/latest" target="_blank" rel="noopener">다운로드 <span>→</span></a><span class="plat">Windows용</span>` +
      `</div>` +
      `<div class="vis">${mark(a, { cls: "wm" })}` +
        `<div class="box"><div class="demo-slot"></div><div class="real">${real}</div>` +
          `<button class="swap" type="button" aria-pressed="false">실제 화면 보기</button></div>` +
        `<div class="steps" role="list"></div><p class="sd" aria-live="polite"></p>` +
      `</div>`;
    list.appendChild(wrap);

    const slot = wrap.querySelector(".demo-slot");
    const sc = window.SCENES && window.SCENES[a.id] ? window.SCENES[a.id](slot, a) : null;
    if (!sc) return;
    const svg = slot.querySelector("svg"); slot.replaceWith(svg);
    const stepsEl = wrap.querySelector(".steps"), sd = wrap.querySelector(".sd");
    stepsEl.innerHTML = sc.steps.map((s, k) => `<button type="button" role="listitem" data-k="${k}"><i><b>${k + 1}</b></i>${esc(s.label)}</button>`).join("");
    const btns = [...stepsEl.children];
    const st = { sc, t: reduce ? sc.still : 0, vis: false, step: -1 };
    const show = t => {
      sc.render(t);
      let k = 0; sc.steps.forEach((s, j) => { if (t >= s.at) k = j; });
      if (k !== st.step) { st.step = k; btns.forEach((b, j) => b.classList.toggle("on", j === k)); sd.textContent = sc.steps[k].d; }
    };
    btns.forEach((b, k) => b.addEventListener("click", () => { st.t = sc.steps[k].at + 40; show(st.t); }));
    const vis = wrap.querySelector(".vis"), flip = wrap.querySelector(".swap");
    flip.addEventListener("click", () => {
      const on = vis.classList.toggle("isreal");
      flip.setAttribute("aria-pressed", on); flip.textContent = on ? "설명 모션 보기" : "실제 화면 보기";
    });
    show(st.t);
    st.show = show; st.el = wrap;
    scenes.push(st);
  });

  // 다음 맛
  const next = document.createElement("div");
  next.className = "soon-card reveal";
  next.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14 V86 M14 50 H86"/></svg>다음 맛 준비 중`;
  list.appendChild(next);

  // 맨 위 '오늘의 맛'
  const today = document.getElementById("today"), tt = document.getElementById("todayText");
  let ti = 0;
  const setToday = () => { const a = apps[ti % apps.length]; today.style.setProperty("--tc", a.color[0]); today.style.setProperty("--tf", a.fg); tt.textContent = `오늘의 맛 · ${a.flavor} (${a.name})`; ti++; };
  setToday(); if (!reduce) setInterval(setToday, 2300);

  // 제목 글자가 한 글자씩 튀어 오르게
  const h1 = document.getElementById("h1");
  if (h1 && !reduce) {
    let n = 0;
    const split = node => [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const f = document.createDocumentFragment();
        [...ch.textContent].forEach(c => { if (c === " ") { f.appendChild(document.createTextNode(" ")); return; } const s = document.createElement("span"); s.className = "ch"; s.setAttribute("aria-hidden", "true"); s.style.setProperty("--n", n++); s.textContent = c; f.appendChild(s); });
        ch.replaceWith(f);
      } else if (ch.nodeType === 1 && ch.tagName !== "I" && ch.tagName !== "BR") split(ch);
    });
    split(h1);
  }

  // 히어로에 떠 있는 마크들
  const stage = document.getElementById("stage");
  const spots = { bifrost: ["2%", "0%", 150, 30, 5.2, -6, 8], beluga: ["28%", "28%", 120, 18, 6.4, 7, 14], wally: ["52%", "0%", 120, 40, 4.8, -5, 10], myorb: ["72%", "22%", 150, 24, 5.8, 8, 22] };
  stage.innerHTML = apps.map(a => {
    const s = spots[a.id] || ["10%", "10%", 120, 20, 5, 5, 0];
    return `<div class="fm draw" style="--x:${s[0]};--y:${s[1]};--s:${s[2]}px;--d:${s[3]};--t:${s[4]}s;--r:${s[5]}deg;--dl:-${s[6] / 4}s">${mark(a, { grad: true })}</div>`;
  }).join("");

  // 흐르는 띠
  const track = document.getElementById("track");
  const phrase = `<span>Useful, in many flavors.</span>`;
  const one = apps.map(a => `${phrase}<span class="fl">${mark(a, { grad: true })}${esc(a.flavor)}</span>`).join("");
  track.innerHTML = one + one + one + one;
  track.querySelectorAll(".mk").forEach(m => m.classList.add("on"));

  const draws = [...document.querySelectorAll(".draw")];
  const strike = document.querySelector(".strike");
  const reveals = [...document.querySelectorAll(".reveal")];
  if (reduce || !("IntersectionObserver" in window)) {
    draws.forEach(d => d.classList.add("on")); if (strike) strike.classList.add("on"); reveals.forEach(r => r.classList.add("on"));
    scenes.forEach(s => { s.show(s.sc.still); });
    return;
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("on");
    e.target.querySelectorAll(".draw").forEach(d => d.classList.add("on"));
    io.unobserve(e.target);
  }), { threshold: .12 });
  reveals.forEach(r => io.observe(r));
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("on"); io2.unobserve(e.target); }
  }), { threshold: .3 });
  [...draws].filter(d => !d.closest(".reveal")).forEach(d => io2.observe(d));
  if (strike) setTimeout(() => strike.classList.add("on"), 500);

  // 무대는 화면에 보일 때만 재생한다
  const io3 = new IntersectionObserver(es => es.forEach(e => {
    const s = scenes.find(x => x.el === e.target); if (s) s.vis = e.isIntersecting;
  }), { threshold: .35 });
  scenes.forEach(s => io3.observe(s.el));

  // 스크롤과 마우스에 반응하는 움직임
  const cards = [...document.querySelectorAll(".card")];
  let mx = 0, my = 0, tx = 0, ty = 0, x = 0, lastY = scrollY, vel = 0, tw = 0, last = performance.now(), tintId = "";
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  cards.forEach(c => {
    const v = c.querySelector(".vis");
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      v.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      v.style.setProperty("--rx", (-py * 5).toFixed(2) + "deg");
    }, { passive: true });
    c.addEventListener("pointerleave", () => { v.style.setProperty("--ry", "0deg"); v.style.setProperty("--rx", "0deg"); });
  });
  const tick = now => {
    const dt = Math.min(64, now - last); last = now;
    mx += (tx - mx) * .06; my += (ty - my) * .06;
    stage.style.setProperty("--mx", mx.toFixed(3));
    stage.style.setProperty("--my", my.toFixed(3));
    stage.style.setProperty("--sy", scrollY);
    const dy = scrollY - lastY; lastY = scrollY; vel += (dy - vel) * .12;
    x -= 0.9 + Math.min(Math.abs(vel), 40) * .35;
    tw = tw || track.scrollWidth / 4;
    if (x <= -tw) x += tw;
    track.style.transform = `translateX(${x}px)`;
    const vh = innerHeight;
    let best = null, bd = 1e9;
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (next && innerWidth > 900) {
        const t = next.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - (t - 40) / (vh * .8)));
        c.style.setProperty("--sc", (1 - p * .06).toFixed(4));
        c.style.setProperty("--dim", (p * .22).toFixed(3));
      }
      const r = c.getBoundingClientRect();
      c.style.setProperty("--py", (((r.top + r.height / 2) - vh / 2) * -.12).toFixed(1) + "px");
      const d = Math.abs(r.top + r.height / 2 - vh / 2);
      if (r.top < vh * .6 && r.bottom > vh * .4 && d < bd) { bd = d; best = c; }
    });
    // 지금 보고 있는 맛의 색으로 바탕을 아주 연하게 물들인다
    const id = best ? best.id : "";
    if (id !== tintId) {
      tintId = id;
      const a = apps.find(z => z.id === id);
      if (a) { root.style.setProperty("--tint", a.color[1]); root.style.setProperty("--amt", "30%"); }
      else { root.style.setProperty("--amt", "0%"); }
    }
    scenes.forEach(s => {
      if (!s.vis || document.hidden) return;
      s.t += dt;
      if (s.t >= s.sc.dur) s.t -= s.sc.dur;
      s.show(s.t);
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  window.__demo = scenes;
})();
