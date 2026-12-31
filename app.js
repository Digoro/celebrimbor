(async () => {
  const list = document.getElementById("list");
  const chips = document.getElementById("chips");
  const fmarks = document.getElementById("fmarks");
  let apps = [];
  try { apps = await (await fetch("apps.json")).json(); } catch (e) { console.error(e); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 한 줄(round cap)로 그리는 마크. grad=true면 가로 그라데이션, 아니면 currentColor/CSS로 색을 정한다.
  const mark = (a, { grad = false, cls = "" } = {}) => {
    const gid = `g-${a.id}-${Math.random().toString(36).slice(2, 7)}`;
    const defs = grad ? `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="96" y2="0"><stop offset="0" stop-color="${esc(a.color[0])}"/><stop offset="1" stop-color="${esc(a.color[1])}"/></linearGradient></defs>` : "";
    const stroke = grad ? ` stroke="url(#${gid})"` : "";
    const tr = a.transform ? ` transform="${esc(a.transform)}"` : "";
    return `<svg class="mk draw ${cls}" viewBox="0 0 100 100" aria-hidden="true">${defs}<path d="${esc(a.path)}"${tr} pathLength="1"${stroke}/></svg>`;
  };

  chips.innerHTML = apps.map(a => `<a class="chip" href="#${esc(a.id)}">${mark(a, { grad: true })}${esc(a.name)}</a>`).join("");
  fmarks.innerHTML = apps.map(a => `<a href="#${esc(a.id)}" aria-label="${esc(a.name)}">${mark(a, { grad: true })}</a>`).join("");

  apps.forEach((a, i) => {
    const wrap = document.createElement("article");
    wrap.className = "card reveal" + (i % 2 ? " flip" : "");
    wrap.id = a.id;
    wrap.style.cssText = `--i:${i};--c:${a.color[0]};--c2:${a.color[1]};--fg:${a.fg};--ink-c:${a.ink}`;
    const duo = a.screens.length > 1;
    const shots = a.screens.map(s => `<img class="win" src="${esc(s)}" alt="${esc(a.screenAlt)}" loading="lazy">`).join("");
    wrap.innerHTML =
      `<div class="txt">` +
        `<div class="head">${mark(a)}<h2 class="name">${esc(a.name)}</h2></div>` +
        `<span class="tag">${esc(a.tagline)}</span>` +
        `<p class="desc">${esc(a.description)}</p>` +
        `<ul class="feat">${a.features.map((f, k) => `<li style="--k:${k}">${esc(f)}</li>`).join("")}</ul>` +
        `<a class="btn" href="https://github.com/${esc(a.repo)}/releases/latest" target="_blank" rel="noopener">다운로드 <span>→</span></a>` +
      `</div>` +
      `<div class="vis${duo ? " duo" : ""}">${mark(a, { cls: "wm" })}${shots}</div>`;
    list.appendChild(wrap);
  });

  const next = document.createElement("div");
  next.className = "soon-card reveal";
  next.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14 V86 M14 50 H86"/></svg>다음 도구 준비 중`;
  list.appendChild(next);

  document.getElementById("names").textContent = apps.map(a => a.name).join(" · ");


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
  const spots = { bifrost: ["4%", "6%", 190, 30, 5.2, -6, 8], beluga: ["46%", "0%", 160, 18, 6.4, 7, 14], wally: ["40%", "74%", 150, 40, 4.8, -5, 10], myorb: ["60%", "46%", 200, 24, 5.8, 8, 22] };
  stage.innerHTML = apps.map((a, i) => {
    const s = spots[a.id] || ["10%", "10%", 150, 20, 5, 5, 0];
    return `<div class="fm draw" style="--x:${s[0]};--y:${s[1]};--s:${s[2]}px;--d:${s[3]};--t:${s[4]}s;--r:${s[5]}deg;--dl:-${s[6] / 4}s">${mark(a, { grad: true })}</div>`;
  }).join("");

  // 흐르는 띠
  const track = document.getElementById("track");
  const unit = apps.map(a => `<span>${mark(a, { grad: true })}${esc(a.name)}</span>`).join("") ;
  const phrase = `<span>Built, not explained.</span>`;
  const one = apps.map(a => `${phrase}<span>${mark(a, { grad: true })}</span>`).join("");
  track.innerHTML = one + one + one + one;
  track.querySelectorAll(".mk").forEach(m => m.classList.add("on"));

  // 그려지는 애니메이션과 등장 효과
  const draws = [...document.querySelectorAll(".draw")];
  const strike = document.querySelector(".strike");
  const reveals = [...document.querySelectorAll(".reveal")];
  if (reduce || !("IntersectionObserver" in window)) {
    draws.forEach(d => d.classList.add("on")); if (strike) strike.classList.add("on"); reveals.forEach(r => r.classList.add("on")); return;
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
  // 취소선은 처음 화면에서 살짝 늦게 그린다
  if (strike) { setTimeout(() => strike.classList.add("on"), 500); }

  // 스크롤과 마우스에 반응하는 움직임
  const cards = [...document.querySelectorAll(".card")];
  let mx = 0, my = 0, tx = 0, ty = 0, x = 0, lastY = scrollY, vel = 0, tw = 0;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  cards.forEach(c => {
    const v = c.querySelector(".vis");
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      v.style.setProperty("--ry", (px * 9).toFixed(2) + "deg");
      v.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
    }, { passive: true });
    c.addEventListener("pointerleave", () => { v.style.setProperty("--ry", "0deg"); v.style.setProperty("--rx", "0deg"); });
  });
  const tick = () => {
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
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
