/* 앱별 설명 모션. 각 장면은 시간 t(ms)만 받아 화면을 그리는 함수라서 반복, 일시정지, 되감기가 쉽다.
   앱의 실제 동작(README 기준)을 단순화한 일러스트이며 실제 녹화 화면이 아니다. */
(function () {
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const rp = (t, a, b) => cl((t - a) / (b - a));
  const ez = x => 1 - Math.pow(1 - x, 3);
  const eb = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, x) => a + (b - a) * x;
  const put = (el, { x = 0, y = 0, s = 1, r = 0, o = 1 } = {}) => {
    el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})`);
    el.style.opacity = o.toFixed(3);
  };
  const svg = inner => `<svg class="demo" viewBox="0 0 640 400" role="img" aria-hidden="true"><rect width="640" height="400" fill="#0E161D"/>${inner}</svg>`;
  const keys = root => { const m = {}; root.querySelectorAll("[data-k]").forEach(e => { m[e.dataset.k] = e; }); return m; };
  const cap = (k, w, label) => `<g data-k="${k}"><rect y="4" width="${w}" height="30" rx="8" fill="#16212A"/><g data-k="${k}t"><rect width="${w}" height="30" rx="8" fill="#2D3D4B" stroke="#4F667A" stroke-width="1.5"/><text x="${w / 2}" y="20" text-anchor="middle" class="tx sm b">${label}</text></g></g>`;
  const win = (k, w, h, title, body = "") => `<g data-k="${k}"><rect width="${w}" height="${h}" rx="12" class="sw"/><path d="M0 12a12 12 0 0 1 12-12h${w - 24}a12 12 0 0 1 12 12v18H0z" class="tb"/><circle cx="16" cy="15" r="4" fill="#FF6B6B"/><circle cx="30" cy="15" r="4" fill="#FFC857"/><circle cx="44" cy="15" r="4" fill="#5BD98A"/><text x="62" y="19" class="dim sm">${title}</text>${body}</g>`;
  const bars = (x, y, ws, gap = 18) => ws.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="9" rx="4.5" class="bar"/>`).join("");
  const markG = (a, k, sc) => `<g data-k="${k}"><g transform="translate(${-50 * sc} ${-50 * sc}) scale(${sc})"><path d="${a.path}"${a.transform ? ` transform="${a.transform}"` : ""} class="mks"/></g></g>`;

  const S = {};

  /* ---------- Myorb: 복사 → 출처와 함께 저장 → 호출 → 초성 검색 → 붙여넣기 ---------- */
  S.myorb = (root, a) => {
    root.innerHTML = svg(`
      <g data-k="A">
        ${win("w1", 304, 214, "지도 · Chrome", `${bars(18, 46, [268, 190], 20)}<rect data-k="sel" x="16" y="96" width="0" height="26" rx="5" fill="var(--acc)" opacity=".38"/><text x="22" y="115" class="tx md">서울특별시 중구 세종대로 110</text>${bars(18, 142, [230, 150], 20)}`)}
        ${cap("c1", 56, "Ctrl")}${cap("c2", 38, "C")}
        <g data-k="orbG"><circle data-k="glow" r="46" fill="var(--acc)" opacity="0"/>${markG(a, "orb", .56)}</g>
        <g data-k="fly"><rect x="-74" y="-12" width="148" height="24" rx="12" fill="var(--acc)"/><text y="5" text-anchor="middle" fill="#10272E" class="sm b">서울특별시 중구 세종대로…</text></g>
        <g data-k="panel"><rect width="252" height="268" rx="14" class="sw" stroke="#2E4152"/><text x="18" y="26" class="tx md b">myorb</text>
          <g data-k="r2"><rect x="12" width="228" height="46" rx="8" class="bar"/><rect x="22" y="14" width="34" height="18" rx="5" fill="#3A5064"/><text x="39" y="27" text-anchor="middle" class="tx xs b">CMD</text><text x="66" y="20" class="tx sm">npm run build</text><text x="66" y="37" class="dim xs">명령 프롬프트 · my-website</text></g>
          <g data-k="r3"><rect x="12" width="228" height="46" rx="8" class="bar"/><rect x="22" y="14" width="34" height="18" rx="5" fill="#3A5064"/><text x="39" y="27" text-anchor="middle" class="tx xs b">URL</text><text x="66" y="20" class="tx sm">https://ko.wikipedia.org/</text><text x="66" y="37" class="dim xs">Chrome · 위키백과</text></g>
          <g data-k="r1"><rect x="12" width="228" height="46" rx="8" fill="var(--acc)" opacity=".22"/><rect x="22" y="14" width="34" height="18" rx="5" fill="var(--acc)"/><text x="39" y="27" text-anchor="middle" fill="#10272E" class="xs b">TXT</text><text x="66" y="20" class="tx sm">서울특별시 중구 세종대로 110</text><text x="66" y="37" class="dim xs">Chrome · 지도</text><text data-k="src" x="66" y="37" fill="var(--acc)" class="xs b" opacity="0">Chrome · 지도</text>
            <g data-k="chip"><rect x="-2" y="-10" width="44" height="20" rx="10" fill="var(--acc)"/><text y="4" x="20" text-anchor="middle" fill="#10272E" class="xs b">출처 저장</text></g></g>
        </g>
      </g>
      <g data-k="B">
        <rect x="-190" y="-126" width="380" height="252" rx="16" fill="#111B23" stroke="var(--acc)" stroke-width="1.6"/>
        <rect x="-176" y="-112" width="352" height="34" rx="10" fill="#0A1218"/><circle cx="-156" cy="-95" r="6" fill="none" stroke="#7F90A0" stroke-width="2"/><path d="M-151 -90l5 5" stroke="#7F90A0" stroke-width="2" stroke-linecap="round"/>
        <text data-k="q" x="-136" y="-90" class="tx md"></text><rect data-k="caret" x="-136" y="-102" width="2" height="18" fill="var(--acc)"/>
        <g data-k="b0"><rect x="-176" y="-66" width="352" height="40" rx="9" data-k="hl" fill="var(--acc)" opacity=".16"/><rect x="-166" y="-56" width="20" height="20" rx="6" fill="var(--acc)"/><text x="-156" y="-42" text-anchor="middle" fill="#10272E" class="sm b">1</text><text x="-132" y="-51" class="tx sm b">회의록 초안 · 금요일 15시</text><text x="-132" y="-37" class="dim xs">Outlook · 주간 회의</text></g>
        <g data-k="b1"><rect x="-166" y="-16" width="20" height="20" rx="6" fill="#2D3D4B"/><text x="-156" y="-2" text-anchor="middle" class="tx sm">2</text><text x="-132" y="-9" class="tx sm">npm run build</text><text x="-132" y="5" class="dim xs">명령 프롬프트 · my-website</text></g>
        <g data-k="b2"><rect x="-166" y="30" width="20" height="20" rx="6" fill="#2D3D4B"/><text x="-156" y="44" text-anchor="middle" class="tx sm">3</text><text x="-132" y="37" class="tx sm">https://ko.wikipedia.org/</text><text x="-132" y="51" class="dim xs">Chrome · 위키백과</text></g>
        <g data-k="b3"><rect x="-166" y="76" width="20" height="20" rx="6" fill="#2D3D4B"/><text x="-156" y="90" text-anchor="middle" class="tx sm">4</text><text x="-132" y="83" class="tx sm">서울특별시 중구 세종대로 110</text><text x="-132" y="97" class="dim xs">Chrome · 지도</text></g>
      </g>
      ${cap("h1", 56, "Ctrl")}${cap("h2", 46, "Alt")}${cap("h3", 38, "V")}${cap("h4", 38, "1")}
      <g data-k="D">${win("dw", 400, 200, "메모장 · 회의 메모", `<text data-k="dt" x="24" y="76" class="tx lg"></text><rect data-k="dc" x="24" y="90" width="2" height="22" fill="var(--acc)"/>`)}
        <g data-k="done"><rect x="268" y="150" width="112" height="30" rx="15" fill="var(--acc)"/><text x="324" y="170" text-anchor="middle" fill="#10272E" class="sm b">붙여넣기 완료</text></g></g>`);
    const k = keys(root);
    put(k.w1, { x: 28, y: 36 }); put(k.panel, { x: 360, y: 112 });
    const text = "회의록 초안 · 금요일 15시";
    return {
      dur: 10800, still: 10200,
      steps: [
        { at: 0, label: "복사", d: "평소처럼 Ctrl+C. 더 할 일은 없어요." },
        { at: 2600, label: "출처 저장", d: "내용과 함께 어느 앱, 어느 창에서 복사했는지도 남겨요." },
        { at: 4400, label: "호출", d: "단축키 한 번이면 커서 옆에 기록이 열려요." },
        { at: 5500, label: "초성 검색", d: "ㅎㅇㄹ만 쳐도 회의록을 찾아요." },
        { at: 7300, label: "붙여넣기", d: "숫자 키 한 번이면 바로 붙여넣어요." },
      ],
      render(t) {
        put(k.A, { o: 1 - rp(t, 4300, 4800) * .86 });
        k.sel.setAttribute("width", lerp(0, 232, ez(rp(t, 500, 1200))));
        const kc = rp(t, 1000, 1200) * (1 - rp(t, 2300, 2600)), pr = t > 1350 && t < 1750 ? 3 : 0;
        put(k.c1, { x: 60, y: 270, o: kc }); put(k.c2, { x: 124, y: 270, o: kc }); put(k.c1t, { y: pr }); put(k.c2t, { y: pr });
        const p = rp(t, 1750, 2500);
        put(k.fly, { x: lerp(150, 505, ez(p)), y: lerp(112, 62, p) - Math.sin(p * Math.PI) * 54, s: lerp(1, .3, p), o: p > 0 && p < 1 ? 1 : 0 });
        const q = rp(t, 2450, 3300), pulse = Math.sin(q * Math.PI);
        put(k.orbG, { x: 505, y: 62 }); put(k.orb, { s: 1 + pulse * .3, o: 1, x: 0, y: 0 });
        put(k.glow, { o: pulse * .55, s: 1 + q * .5 });
        const p1 = ez(rp(t, 2700, 3200));
        put(k.r1, { y: 48 - (1 - p1) * 22, o: p1 }); put(k.r2, { y: lerp(48, 102, p1) }); put(k.r3, { y: lerp(102, 156, p1) });
        k.src.style.opacity = (rp(t, 3100, 3300) * (1 - rp(t, 4500, 4800))).toFixed(2);
        put(k.chip, { x: 168, y: -34, s: eb(rp(t, 3400, 3800)) || .001, o: rp(t, 3400, 3500) * (1 - rp(t, 4500, 4800)) });
        const bp = ez(rp(t, 4500, 5000));
        put(k.B, { x: 320, y: 196, s: lerp(.92, 1, bp), o: bp * (1 - rp(t, 8000, 8400)) });
        const hk = rp(t, 4200, 4400) * (1 - rp(t, 5300, 5600)), hp = t > 4700 && t < 5100 ? 3 : 0;
        put(k.h1, { x: 206, y: 352, o: hk }); put(k.h2, { x: 268, y: 352, o: hk }); put(k.h3, { x: 322, y: 352, o: hk });
        put(k.h1t, { y: hp }); put(k.h2t, { y: hp }); put(k.h3t, { y: hp });
        const n = (t >= 5600) + (t >= 6000) + (t >= 6400);
        k.q.textContent = "ㅎㅇㄹ".slice(0, n);
        k.caret.setAttribute("x", -136 + n * 15 + 2); k.caret.style.opacity = (Math.floor(t / 400) % 2 ? 0 : 1);
        const f = ez(rp(t, 6700, 7100));
        [k.b1, k.b2, k.b3].forEach((e, i) => put(e, { y: -f * (14 + i * 6) + 0, o: 1 - f }));
        put(k.b0, { y: -f * 0, o: 1 });
        put(k.h4, { x: 301, y: 352, o: rp(t, 7300, 7500) * (1 - rp(t, 8000, 8300)) }); put(k.h4t, { y: t > 7650 && t < 7950 ? 3 : 0 });
        const dp = ez(rp(t, 8200, 8700));
        put(k.D, { x: 120, y: 100, s: lerp(.94, 1, dp), o: dp });
        const len = Math.floor(rp(t, 8800, 9900) * text.length);
        k.dt.textContent = text.slice(0, len);
        k.dc.setAttribute("x", 24 + len * 13.2); k.dc.style.opacity = (Math.floor(t / 400) % 2 ? 0 : 1) * dp;
        put(k.done, { x: 0, y: 0, s: 1, o: 0 }); k.done.setAttribute("transform", `translate(${324 * (1 - eb(rp(t, 9900, 10300)))} ${160 * (1 - eb(rp(t, 9900, 10300)))}) scale(${Math.max(.001, eb(rp(t, 9900, 10300)))})`); k.done.style.opacity = rp(t, 9900, 10000).toFixed(2);
      },
    };
  };

  /* ---------- Bifrost: Alt+Tab → 보이는 창만 → 검색 → 전환 ---------- */
  S.bifrost = (root, a) => {
    const cards = [
      { n: "README.md", c: "#37536B" }, { n: "작업 관리자", c: "#33506A" }, { n: "파일 탐색기", c: "#3C5166" },
      { n: "터미널", c: "#10171D" }, { n: "메모장", c: "#3A4A59", min: 1 }, { n: "브라우저", c: "#3A4A59", min: 1 },
    ];
    const term = k => win(k, 270, 168, "터미널", `<text x="16" y="52" class="tx sm" style="font-family:ui-monospace,Consolas,monospace">$ docker ps</text><text x="16" y="72" class="dim sm" style="font-family:ui-monospace,Consolas,monospace">web   Up 3 minutes</text><text x="16" y="92" class="tx sm" style="font-family:ui-monospace,Consolas,monospace">$ <tspan fill="var(--acc)">▌</tspan></text>`);
    root.innerHTML = svg(`
      ${term("wT")}
      ${win("wF", 260, 170, "파일 탐색기", `<rect x="18" y="48" width="44" height="34" rx="6" fill="#E9B949"/><rect x="76" y="48" width="44" height="34" rx="6" fill="#E9B949"/><rect x="134" y="48" width="44" height="34" rx="6" fill="#E9B949"/>${bars(18, 100, [200, 140], 18)}`)}
      ${win("wK", 230, 150, "작업 관리자", `<path d="M16 110 L50 80 L80 96 L116 58 L150 84 L214 44" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>${bars(16, 48, [120], 0)}`)}
      ${win("wR", 250, 168, "README.md", bars(18, 48, [180, 210, 150, 196, 120], 20))}
      <rect y="366" width="640" height="34" fill="#0A1117"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<g data-k="ti${i}"><rect x="${232 + i * 34}" y="372" width="22" height="22" rx="6" fill="${i > 3 ? "#2C3A47" : "#3B5368"}"/>${i > 3 ? "" : `<rect x="${238 + i * 34}" y="392" width="10" height="2.5" rx="1.2" fill="var(--acc)"/>`}</g>`).join("")}
      <g data-k="P">
        <rect x="-280" y="-100" width="560" height="200" rx="16" fill="#101A22" stroke="#2E4152"/>
        <g data-k="sf"><rect x="40" y="-92" width="228" height="26" rx="8" fill="#0A1218"/><text data-k="sq" x="52" y="-74" class="tx sm"></text><text x="256" y="-74" text-anchor="end" class="dim xs">검색</text></g>
        ${cards.map((c, i) => `<g data-k="cd${i}"><rect width="80" height="58" rx="7" fill="${c.c}" ${c.min ? 'stroke="#7F90A0" stroke-dasharray="4 3"' : ""}/><rect width="80" height="12" rx="6" fill="#00000033"/><rect x="8" y="24" width="${40 + (i % 3) * 8}" height="6" rx="3" fill="#ffffff44"/><rect x="8" y="36" width="${30 + (i % 2) * 14}" height="6" rx="3" fill="#ffffff2a"/><text x="40" y="76" text-anchor="middle" class="tx xs b">${c.n}</text></g>`).join("")}
        <rect data-k="ring" width="88" height="86" rx="10" fill="none" stroke="var(--acc)" stroke-width="2.5"/>
      </g>
      <g data-k="stamp"><rect x="-96" y="-14" width="192" height="28" rx="14" fill="var(--acc)"/><text y="5" text-anchor="middle" fill="#10272E" class="sm b">최소화한 창은 빼요</text></g>
      ${cap("ka", 46, "Alt")}${cap("kt", 46, "Tab")}
      ${term("wTF")}`);
    const k = keys(root);
    put(k.wR, { x: 26, y: 22 }); put(k.wF, { x: 330, y: 30 }); put(k.wK, { x: 190, y: 60 }); put(k.wT, { x: 120, y: 150 });
    const px = i => 15 + i * 90;
    return {
      dur: 10000, still: 7400,
      steps: [
        { at: 0, label: "Alt+Tab", d: "평소처럼 Alt+Tab을 누르면 전환 화면이 열려요." },
        { at: 2500, label: "보이는 창만", d: "최소화한 창은 빼고, 지금 보이는 창만 실시간 미리보기로 보여 줘요." },
        { at: 4000, label: "바로 검색", d: "글자를 치면 바로 걸러져요. 한글도 돼요." },
        { at: 6100, label: "손 떼면 전환", d: "Alt를 떼면 고른 창이 앞으로 나와요." },
      ],
      render(t) {
        const bob = i => Math.sin(t / 700 + i) * 1.6;
        put(k.wR, { x: 26, y: 22 + bob(0) }); put(k.wK, { x: 190, y: 60 + bob(1) }); put(k.wF, { x: 330, y: 30 + bob(2) }); put(k.wT, { x: 120, y: 150 + bob(3), o: 1 - rp(t, 6600, 6800) });
        const ap = ez(rp(t, 1300, 1800)) * (1 - ez(rp(t, 6300, 6800)));
        put(k.P, { x: 320, y: 190, s: lerp(.9, 1, ap), o: ap });
        const rm = ez(rp(t, 2700, 3500)), fl = ez(rp(t, 4900, 5500));
        const q = rp(t, 4100, 4300) * 1;
        const n = (t >= 4500) + (t >= 5000);
        k.sq.textContent = "터미".slice(0, n); put(k.sf, { o: rp(t, 4000, 4300) });
        const selIdx = t < 2300 ? 0 : (fl > 0 ? 3 : 1);
        let selX = 0;
        cards.forEach((c, i) => {
          let x = i < 4 ? lerp(px(i), 105 + i * 90, rm) : px(i);
          if (i === 3) x = lerp(x, 240, fl);
          let o = 1, s = 1;
          if (i > 3) { o = 1 - rm; s = lerp(1, .6, rm); }
          if (i < 3) o = 1 - fl;
          const idx = i === selIdx;
          if (idx) selX = x;
          put(k["cd" + i], { x: -280 + x + 40 * (1 - s), y: -52 + 20 * (1 - s), s, o });
        });
        const selO = rp(t, 1400, 1600) * (1 - ez(rp(t, 6300, 6700)));
        put(k.ring, { x: -280 + selX - 4, y: -58, o: selO });
        put(k.stamp, { x: 320, y: 62, s: eb(rp(t, 2800, 3300)) || .001, o: rp(t, 2800, 3000) * (1 - rp(t, 4000, 4400)) });
        const kv = rp(t, 800, 1000) * (1 - rp(t, 6800, 7100));
        const alt = t > 1100 && t < 6200 ? 3 : 0, tab = (t > 1150 && t < 1450) || (t > 2150 && t < 2450) ? 3 : 0;
        put(k.ka, { x: 250, y: 296, o: kv }); put(k.kt, { x: 306, y: 296, o: kv }); put(k.kat, { y: alt }); put(k.ktt, { y: tab });
        const fp = eb(rp(t, 6600, 7300));
        put(k.wTF, { x: lerp(120, 185, ez(rp(t, 6600, 7300))), y: lerp(150, 90, ez(rp(t, 6600, 7300))), s: lerp(.95, 1.04, fp > 1 ? 1 : fp) , o: rp(t, 6500, 6700) });
        for (let i = 0; i < 6; i++) put(k["ti" + i], { o: 1 });
      },
    };
  };

  /* ---------- Beluga: Docker Desktop 없이 → 설치 → 엔진 → compose → localhost ---------- */
  S.beluga = (root, a) => {
    const cubes = ["web", "api", "db", "cache"];
    root.innerHTML = svg(`
      <path d="M0 296 H640" stroke="none"/>
      <g data-k="dd"><rect x="-96" y="-17" width="192" height="34" rx="17" fill="#22313D"/><text y="6" text-anchor="middle" class="tx md b">Docker Desktop</text><path data-k="strike" d="M-100 0 H100" stroke="var(--acc)" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>
      <g data-k="ins"><rect x="-160" y="-62" width="320" height="124" rx="16" class="sw" stroke="#2E4152"/><text x="-136" y="-30" class="tx md b">Beluga 설치</text>
        <rect x="-136" y="-6" width="272" height="12" rx="6" fill="#243442"/><rect data-k="pg" x="-136" y="-6" width="0" height="12" rx="6" fill="var(--acc)"/>
        <g data-k="ib"><rect x="64" y="22" width="72" height="28" rx="14" fill="var(--acc)"/><text x="100" y="41" text-anchor="middle" fill="#10272E" class="sm b">설치</text></g>
        <g data-k="adm"><rect x="-136" y="22" width="190" height="28" rx="14" fill="none" stroke="var(--acc)" stroke-width="1.6"/><text x="-41" y="41" text-anchor="middle" fill="var(--acc)" class="xs b">관리자 권한 필요 없음</text></g></g>
      <g data-k="tank"><rect x="-212" y="-98" width="424" height="196" rx="18" fill="#0F2430" stroke="var(--acc)" stroke-width="2" stroke-dasharray="7 6"/><text x="-190" y="-72" fill="var(--acc)" class="sm b">WSL2 · Beluga 엔진</text>
        <path data-k="wave" d="" fill="var(--acc)" opacity=".16"/>
        ${markG(a, "whale", .6)}</g>
      ${cubes.map((c, i) => `<g data-k="cb${i}"><rect x="-30" y="-24" width="60" height="48" rx="9" fill="#243D4F" stroke="#4F7A96" stroke-width="1.4"/><text y="5" text-anchor="middle" class="tx sm b">${c}</text><circle data-k="dot${i}" cx="20" cy="-14" r="5" fill="#6B7C89"/></g>`).join("")}
      <g data-k="term"><rect x="40" y="326" width="560" height="48" rx="10" fill="#0A1218" stroke="#2E4152"/><text x="58" y="355" class="md" style="font-family:ui-monospace,Consolas,monospace" fill="var(--acc)">&gt;</text><text data-k="cmd" x="78" y="355" class="tx md" style="font-family:ui-monospace,Consolas,monospace"></text></g>
      <g data-k="port"><rect x="-88" y="-16" width="176" height="32" rx="16" fill="var(--acc)"/><text y="5" text-anchor="middle" fill="#10272E" class="sm b">localhost:8080 →</text></g>`);
    const k = keys(root);
    const cmd = "docker compose up -d";
    return {
      dur: 10500, still: 9200,
      steps: [
        { at: 0, label: "Docker Desktop 없이", d: "Docker Desktop 없이도 Windows에서 Docker를 써요." },
        { at: 2000, label: "설치 한 번", d: "설치 파일 하나로 끝나고, 관리자 권한은 필요 없어요." },
        { at: 4000, label: "전용 엔진", d: "앱 전용 WSL2 안에 Docker 엔진이 준비돼요." },
        { at: 4800, label: "docker 그대로", d: "터미널의 docker, docker compose는 평소처럼 써요." },
        { at: 8000, label: "localhost로", d: "게시한 포트는 Windows의 localhost로 이어져요." },
      ],
      render(t) {
        const dp = ez(rp(t, 300, 700)), sp = rp(t, 1000, 1600);
        put(k.dd, { x: 320, y: lerp(56, 40, ez(rp(t, 1700, 2100))), s: lerp(1, .8, ez(rp(t, 1700, 2100))), o: dp * (1 - .6 * rp(t, 1700, 2100)) });
        k.strike.setAttribute("stroke-dashoffset", (1 - ez(sp)).toFixed(3));
        const ip = ez(rp(t, 1900, 2300)) * (1 - ez(rp(t, 4000, 4500)));
        put(k.ins, { x: 320, y: lerp(176, 150, ez(rp(t, 4000, 4500))), s: lerp(.94, 1, ez(rp(t, 1900, 2300))), o: ip });
        k.pg.setAttribute("width", lerp(0, 272, ez(rp(t, 2500, 3500))));
        put(k.ib, { x: 0, y: 0, s: 1, o: 1 }); k.ib.setAttribute("transform", t > 2300 && t < 2500 ? "translate(100 36) scale(.92) translate(-100 -36)" : "");
        put(k.adm, { s: eb(rp(t, 3500, 3900)) || .001, x: -41 * (1 - eb(rp(t, 3500, 3900))), y: 36 * (1 - eb(rp(t, 3500, 3900))), o: rp(t, 3500, 3600) });
        const tk = ez(rp(t, 4100, 4700));
        put(k.tank, { x: 320, y: 214, s: lerp(.9, 1, tk), o: tk });
        let wv = "M-212 40 "; for (let x = -212; x <= 212; x += 12) wv += `L${x} ${(36 + Math.sin(x / 34 + t / 420) * 5).toFixed(1)} `; wv += "L212 98 L-212 98Z"; k.wave.setAttribute("d", wv);
        put(k.whale, { x: Math.sin(t / 1300) * 120, y: 54 + Math.sin(t / 650) * 6, r: Math.cos(t / 1300) * 5, o: 1 });
        put(k.term, { y: 0, o: rp(t, 4700, 5000) });
        const n = Math.floor(rp(t, 5000, 6100) * cmd.length); k.cmd.textContent = cmd.slice(0, n) + (Math.floor(t / 400) % 2 && n < cmd.length ? "▌" : "");
        cubes.forEach((c, i) => {
          const s = rp(t, 6200 + i * 330, 6900 + i * 330), x = 320 - 114 + i * 76, y = lerp(-40, 232 - (i % 2) * 0, eb(s));
          put(k["cb" + i], { x, y: s > 0 ? y : -80, o: s > 0 ? 1 : 0 });
          k["dot" + i].setAttribute("fill", t > 7500 + i * 150 ? "#4ADE80" : "#6B7C89");
        });
        put(k.port, { x: 480, y: 292, s: eb(rp(t, 8000, 8500)) || .001, o: rp(t, 8000, 8100) });
      },
    };
  };

  /* ---------- Wally: 프로세스 → 파일 점유 → 포트 → 기록 ---------- */
  S.wally = (root, a) => {
    const rowsP = [["Code.exe (27)", 62, "1.4 GB"], ["chrome.exe (14)", 48, "2.1 GB"], ["node.exe", 30, "420 MB"], ["wsl.exe", 22, "1.0 GB"], ["EXCEL.EXE", 12, "310 MB"]];
    let hist = "M0 90"; const pts = [90, 80, 84, 60, 66, 40, 22, 38, 52, 46, 58, 50];
    hist = pts.map((y, i) => `${i ? "L" : "M"}${i * 46} ${y}`).join(" ");
    root.innerHTML = svg(`
      ${win("W", 560, 336, "Wally", "")}
      ${["프로세스", "포트", "파일 점유", "기록"].map((n, i) => `<text x="${34 + i * 100}" y="74" class="tx sm b" data-k="tab${i}" transform="translate(40 30)">${n}</text>`).join("")}
      <rect data-k="ind" x="0" y="82" width="58" height="3" rx="1.5" fill="var(--acc)"/>
      <g data-k="P">${rowsP.map((r, i) => `<g transform="translate(0 ${i * 40})"><text x="22" y="22" class="tx sm">${r[0]}</text><rect x="260" y="12" width="150" height="10" rx="5" fill="#243442"/><rect data-k="cpu${i}" x="260" y="12" width="60" height="10" rx="5" fill="var(--acc)"/><text x="430" y="22" class="dim sm">${r[2]}</text></g>`).join("")}</g>
      <g data-k="F"><rect x="22" y="0" width="516" height="64" rx="12" fill="none" stroke="#3A5064" stroke-dasharray="6 5"/><text x="280" y="38" text-anchor="middle" class="dim sm">파일을 끌어다 놓으세요</text>
        <g data-k="f1"><rect x="22" y="80" width="516" height="44" rx="9" fill="var(--acc)" opacity=".2"/><text x="40" y="107" class="tx sm b">EXCEL.EXE</text><text x="150" y="107" class="dim xs">PID 4128</text><text x="518" y="107" text-anchor="end" fill="var(--acc)" class="sm b">이 파일을 잡고 있어요</text></g>
        <g data-k="f2"><rect x="22" y="132" width="516" height="44" rx="9" class="bar"/><text x="40" y="159" class="tx sm">OneDrive.exe</text><text x="150" y="159" class="dim xs">PID 9312</text></g></g>
      <g data-k="O"><rect x="22" y="0" width="516" height="34" rx="9" fill="#0A1218"/><text data-k="pq" x="38" y="22" class="tx sm"></text>
        <g data-k="o1"><rect x="22" y="48" width="516" height="40" rx="9" class="bar"/><text x="40" y="73" class="tx sm">:3000</text><text x="140" y="73" class="dim sm">vite</text></g>
        <g data-k="o2"><rect x="22" y="94" width="516" height="40" rx="9" fill="var(--acc)" opacity=".22"/><text x="40" y="119" class="tx sm b">:8080</text><text x="140" y="119" class="tx sm b">node.exe</text><text x="518" y="119" text-anchor="end" fill="var(--acc)" class="sm b">열고 있는 프로세스</text></g>
        <g data-k="o3"><rect x="22" y="140" width="516" height="40" rx="9" class="bar"/><text x="40" y="165" class="tx sm">:5432</text><text x="140" y="165" class="dim sm">postgres</text></g></g>
      <g data-k="H"><text x="22" y="14" class="dim xs">시스템 CPU</text>
        ${["1시간", "24시간", "7일"].map((n, i) => `<g transform="translate(${400 + i * 46} -6)"><rect width="42" height="22" rx="11" ${i === 1 ? 'fill="var(--acc)"' : 'fill="#243442"'}/><text x="21" y="15" text-anchor="middle" ${i === 1 ? 'fill="#10272E"' : 'class="dim"'} class="xs b">${n}</text></g>`).join("")}
        <g transform="translate(22 30)"><path data-k="area" d="${hist} L506 120 L0 120Z" fill="var(--acc)" opacity="0"/><path data-k="line" d="${hist}" fill="none" stroke="var(--acc)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><circle data-k="peak" cx="276" cy="22" r="7" fill="#fff" stroke="var(--acc)" stroke-width="3"/></g>
        <g data-k="tip"><rect x="0" y="0" width="200" height="62" rx="10" fill="#101A22" stroke="var(--acc)"/><text x="12" y="20" class="dim xs">이 시간대 자원 순위</text><text x="12" y="38" class="tx sm b">1  Code.exe</text><text x="12" y="54" class="tx sm">2  chrome.exe</text></g></g>
      <g data-k="drag"><rect x="-34" y="-22" width="68" height="44" rx="8" fill="#1D6F42"/><text y="6" text-anchor="middle" fill="#fff" class="sm b">보고서.xlsx</text></g>`);
    const k = keys(root);
    put(k.W, { x: 40, y: 32 });
    [k.tab0, k.tab1, k.tab2, k.tab3].forEach(e => e.removeAttribute("transform"));
    const tabX = [74, 174, 274, 374];
    return {
      dur: 10500, still: 9400,
      steps: [
        { at: 0, label: "프로세스", d: "CPU·메모리를 프로세스별로, 같은 프로그램은 묶어서 봐요." },
        { at: 2500, label: "파일 점유", d: "파일을 끌어다 놓으면 그 파일을 잡고 있는 프로세스를 찾아요." },
        { at: 5400, label: "포트", d: "어느 프로세스가 8080 포트를 열었는지 바로 보여요." },
        { at: 7900, label: "기록", d: "지난 1시간·24시간·7일, 자원을 많이 쓴 프로세스 순위까지." },
      ],
      render(t) {
        const tabAt = t < 2500 ? 0 : t < 5400 ? 2 : t < 7900 ? 1 : 3;
        const sx = tabX[tabAt]; k.ind.setAttribute("x", sx - 34 + 0);
        [0, 1, 2, 3].forEach(i => { k["tab" + i].setAttribute("x", 74 + i * 100 - 40 - 0); k["tab" + i].style.opacity = i === tabAt ? 1 : .5; });
        const ix = parseFloat(k.ind.dataset.x || sx - 34); const nx = lerp(ix, sx - 34, .25); k.ind.dataset.x = nx; k.ind.setAttribute("x", nx);
        const show = (el, on, y = 100) => put(el, { x: 62, y, o: on });
        show(k.P, tabAt === 0 ? 1 : 0); show(k.F, tabAt === 2 ? 1 : 0); show(k.O, tabAt === 1 ? 1 : 0); show(k.H, tabAt === 3 ? 1 : 0);
        rowsP.forEach((r, i) => k["cpu" + i].setAttribute("width", Math.max(4, 150 * (r[1] / 100) * (.75 + .25 * Math.sin(t / 380 + i * 1.7)))));
        const dp = rp(t, 1100, 2500);
        put(k.drag, { x: lerp(560, 350, ez(dp)), y: lerp(330, 220, ez(dp)) - Math.sin(dp * Math.PI) * 30, s: lerp(1, 1, dp), o: dp > 0 && dp < 1 ? 1 : 0 });
        put(k.f1, { y: 0, o: 0 }); put(k.f1, { x: 0, y: 0, o: ez(rp(t, 3300, 3800)) * (1 + Math.sin(t / 260) * .08) });
        put(k.f2, { o: ez(rp(t, 3500, 4000)) });
        const n = (t >= 5800) + (t >= 6100) + (t >= 6400) + (t >= 6700);
        k.pq.textContent = "8080".slice(0, n) + (Math.floor(t / 400) % 2 && t > 5600 && t < 7400 ? "|" : "");
        const f = ez(rp(t, 7000, 7500));
        put(k.o1, { y: -f * 20, o: 1 - f }); put(k.o3, { y: -f * 70, o: 1 - f }); put(k.o2, { y: -f * 46, o: 1 });
        k.line.setAttribute("stroke-dashoffset", (1 - ez(rp(t, 8100, 9100))).toFixed(3));
        k.area.style.opacity = (rp(t, 8900, 9500) * .22).toFixed(3);
        put(k.peak, { x: 276, y: 22 + 0, s: eb(rp(t, 9100, 9500)) || .001, o: rp(t, 9100, 9200) });
        k.peak.setAttribute("transform", "");
        put(k.tip, { x: 22 + 276 - 100 + 62, y: 30 + 22 + 130 - 40, s: eb(rp(t, 9400, 9900)) || .001, o: rp(t, 9400, 9500) });
      },
    };
  };

  window.SCENES = S;
  window.SCENE_UTIL = { cl, rp, ez };
})();
