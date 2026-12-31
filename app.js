(async () => {
  const list = document.getElementById("list");
  let apps = [];
  try { apps = await (await fetch("apps.json")).json(); } catch (e) { console.error(e); }
  const el = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  apps.forEach((a, i) => {
    const wrap = el("article", "app");
    wrap.id = a.id;
    const grad = `linear-gradient(90deg,${esc(a.color[0])},${esc(a.color[1])})`;
    let html =
      `<div class="row">` +
      `<div class="idx">${String(i + 1).padStart(2, "0")}</div>` +
      `<img class="mk" src="assets/apps/${esc(a.id)}/mark.svg" alt="${esc(a.name)} 마크">` +
      `<div class="name">${esc(a.name)}</div>` +
      `<div class="info"><div class="t">${esc(a.tagline)}</div><div class="d">${esc(a.description)}</div></div>` +
      (a.status === "soon"
        ? `<span class="btn soon">곧 공개</span>`
        : `<a class="btn" style="background:${grad}" href="https://github.com/${esc(a.repo)}/releases/latest" target="_blank" rel="noopener">다운로드 →</a>`) +
      `</div>`;
    if (a.screen || (a.features && a.features.length)) {
      html += `<div class="detail">`;
      if (a.screen) html += `<figure class="shot"><img src="${esc(a.screen)}" alt="${esc(a.screenAlt || a.name)}" loading="lazy">${a.screenNote ? `<figcaption>${esc(a.screenNote)}</figcaption>` : ""}</figure>`;
      if (a.features && a.features.length) {
        html += `<ul class="feat" style="--c:${esc(a.color[0])}">` + a.features.map(f => `<li>${esc(f)}</li>`).join("") + `</ul>`;
      }
      html += `</div>`;
    }
    wrap.innerHTML = html;
    list.appendChild(wrap);
  });
  const next = el("div", "row next");
  next.innerHTML = `<div class="idx">${String(apps.length + 1).padStart(2, "0")}</div><div class="plus">+</div><div class="t">다음 도구 준비 중</div>`;
  list.appendChild(next);
  document.getElementById("names").textContent = apps.map(a => a.name).join(" · ");
})();
