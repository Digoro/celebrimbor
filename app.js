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
        `<ul class="feat">${a.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` +
        `<a class="btn" href="https://github.com/${esc(a.repo)}/releases/latest" target="_blank" rel="noopener">다운로드 →</a>` +
      `</div>` +
      `<div class="vis${duo ? " duo" : ""}">${mark(a, { cls: "wm" })}${shots}</div>`;
    list.appendChild(wrap);
  });

  const next = document.createElement("div");
  next.className = "soon-card reveal";
  next.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14 V86 M14 50 H86"/></svg>다음 도구 준비 중`;
  list.appendChild(next);

  document.getElementById("names").textContent = apps.map(a => a.name).join(" · ");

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
})();
