(async () => {
  const list = document.getElementById("list");
  let apps = [];
  try { apps = await (await fetch("apps.json")).json(); } catch (e) { console.error(e); }
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  apps.forEach((a, i) => {
    const row = el("div", "row");
    row.innerHTML =
      `<div class="idx">${String(i + 1).padStart(2, "0")}</div>` +
      `<img class="mk" src="assets/apps/${esc(a.id)}/mark.svg" alt="${esc(a.name)} 마크">` +
      `<div class="name">${esc(a.name)}</div>` +
      `<div class="info"><div class="t">${esc(a.tagline)}</div><div class="d">${esc(a.description)}</div></div>` +
      `<a class="btn" style="background:linear-gradient(90deg,${esc(a.color[0])},${esc(a.color[1])})" href="https://github.com/${esc(a.repo)}/releases/latest" target="_blank" rel="noopener">다운로드 →</a>`;
    list.appendChild(row);
  });
  const next = el("div", "row next");
  next.innerHTML = `<div class="idx">${String(apps.length + 1).padStart(2, "0")}</div><div class="plus">+</div><div class="t">다음 도구 준비 중</div>`;
  list.appendChild(next);
  document.getElementById("names").textContent = apps.map(a => a.name).join(" · ");
})();
