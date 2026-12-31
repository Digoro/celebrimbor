/* 앱별 설명 모션. 각 장면은 시간 t(ms)만 받아 화면을 그리는 함수라서 반복, 일시정지, 되감기가 쉽다.
   앱의 실제 동작(README 기준)을 스티커 일러스트로 단순화한 것이며 실제 녹화 화면이 아니다. */
(function () {
  const INK = "#10272E", PAPER = "#FBF7EE", WHITE = "#FFFFFF";
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const rp = (t, a, b) => cl((t - a) / (b - a));
  const ez = x => 1 - Math.pow(1 - x, 3);
  const eb = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, x) => a + (b - a) * x;
  const put = (el, { x = 0, y = 0, s = 1, r = 0, o = 1 } = {}) => {
    el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(s, 0.001).toFixed(3)})`);
    el.style.opacity = o.toFixed(3);
  };
  const R = (x, y, w, h, r, fill, sw = 4, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" ${extra}/>`;
  const SH = (x, y, w, h, r, fill, d = 6) => `<rect x="${x + d}" y="${y + d}" width="${w}" height="${h}" rx="${r}" fill="${INK}"/>` + R(x, y, w, h, r, fill);
  const TX = (x, y, s, size = 22, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w || 700}" fill="${o.fill || INK}" text-anchor="${o.anchor || "start"}"${o.k ? ` data-k="${o.k}"` : ""}${o.op ? ` opacity="${o.op}"` : ""}>${s}</text>`;
  const KEY = (k, x, y, w, label, size = 22) => `<g transform="translate(${x} ${y})"><rect x="3" y="6" width="${w}" height="44" rx="10" fill="${INK}"/><g data-k="${k}">${R(0, 0, w, 44, 10, PAPER)}${TX(w / 2, 30, label, size, { w: 800, anchor: "middle" })}</g></g>`;
  const keyDown = (el, on, col) => { put(el, { y: on ? 5 : 0 }); el.firstElementChild.setAttribute("fill", on ? col : PAPER); };
  const shell = (id, bg, inner) => `<svg class="demo" viewBox="0 0 640 400" role="img" aria-hidden="true" overflow="visible"><defs><clipPath id="cp-${id}"><rect x="4" y="4" width="624" height="376" rx="26"/></clipPath></defs>` +
    `<rect x="12" y="12" width="624" height="376" rx="26" fill="${INK}"/><rect x="4" y="4" width="624" height="376" rx="26" fill="${bg}"/>` +
    `<g clip-path="url(#cp-${id})"><g data-k="G">${inner}</g></g><rect x="4" y="4" width="624" height="376" rx="26" fill="none" stroke="${INK}" stroke-width="4"/></svg>`;
  const keys = root => { const m = {}; root.querySelectorAll("[data-k]").forEach(e => { m[e.dataset.k] = e; }); return m; };
  const edge = (t, dur) => Math.min(rp(t, 0, 300), 1 - rp(t, dur - 450, dur));
  const mark = (a, gid, sc, sw = 14) => `<g transform="translate(${-50 * sc} ${-50 * sc}) scale(${sc})"><path d="${a.path}"${a.transform ? ` transform="${a.transform}"` : ""} fill="none" stroke="${INK}" stroke-width="${sw + 9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${a.path}"${a.transform ? ` transform="${a.transform}"` : ""} fill="none" stroke="url(#${gid})" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const grad = (a, gid) => `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="96" y2="0"><stop offset="0" stop-color="${a.color[0]}"/><stop offset="1" stop-color="${a.color[1]}"/></linearGradient>`;

  const S = {};

  /* ---------- Beluga: Docker Desktop에 취소선 → 바다에 Beluga → 컨테이너가 둥둥 ---------- */
  S.beluga = (root, a) => {
    const c0 = a.color[0], c1 = a.color[1];
    const wy = (x, t, o = 0) => 236 + o + 7 * Math.sin(x * .016 + t * .0022) + 4 * Math.sin(x * .037 - t * .003);
    const wave = (t, o, ph) => { let d = `M-20 ${wy(-20, t + ph, o).toFixed(1)}`; for (let x = 0; x <= 660; x += 20) d += ` L${x} ${wy(x, t + ph, o).toFixed(1)}`; return d + " L660 400 L-20 400 Z"; };
    const boxes = [["web", "#7B86FF"], ["api", "#FF6F8E"], ["db", "#FFBE55"], ["cache", "#FFFFFF"]];
    const cx = [150, 262, 374, 486];
    const cloud = k => `<g data-k="${k}"><path d="M-44 12 C-60 12 -60 -14 -40 -14 C-40 -34 -6 -38 2 -20 C14 -34 44 -26 40 -6 C58 -6 58 12 40 12 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
    const ring = k => `<ellipse data-k="${k}" rx="14" ry="4" fill="none" stroke="${INK}" stroke-width="3"/>`;
    root.innerHTML = shell("beluga", "#FFF9EC", `
      ${cloud("cl1")}${cloud("cl2")}
      <g data-k="dock">${SH(-150, -37, 300, 74, 18, WHITE)}${TX(0, 12, "Docker Desktop", 34, { w: 800, anchor: "middle" })}
        <path data-k="strike" d="M-164 6 L166 -8" stroke="#FF3D63" stroke-width="9" stroke-linecap="round" fill="none" stroke-dasharray="340" stroke-dashoffset="340"/></g>
      <g data-k="setup">${SH(-62, -22, 124, 44, 10, WHITE, 4)}${TX(0, 8, "setup.exe", 21, { w: 800, anchor: "middle" })}</g>
      <path data-k="seaB" fill="${c1}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <g data-k="whale">
        <path d="M-66 10 C-88 8 -104 -4 -112 -24 C-96 -26 -82 -18 -70 -4 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-66 14 C-86 20 -102 32 -108 50 C-92 50 -78 42 -66 28 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-70 6 C-72 -26 -34 -44 10 -42 C40 -41 62 -30 74 -12 C84 2 80 18 62 24 C34 32 -16 36 -46 26 C-60 21 -68 16 -70 6 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-6 22 C-14 40 -2 52 18 50 C16 40 12 30 8 24 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="38" cy="8" r="7" fill="#FFB0C0" opacity=".8"/><circle cx="52" cy="-10" r="4.5" fill="${INK}"/>
        <path d="M60 6 C66 11 73 9 77 2" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/></g>
      <path data-k="seaF" fill="${c0}" opacity=".26"/>
      ${ring("rg1")}${ring("rg2")}${[0, 1, 2, 3].map(i => ring("rp" + i)).join("")}
      ${boxes.map(([n, col], i) => `<g data-k="b${i}"><rect x="-48" y="-29" width="96" height="58" rx="8" fill="${col}" stroke="${INK}" stroke-width="4"/><path d="M-26 -29 V29 M26 -29 V29" stroke="${INK}" stroke-width="3" opacity=".22"/>${TX(0, 8, n, 24, { w: 800, anchor: "middle" })}</g>`).join("")}
      <g data-k="chip">${SH(-100, -20, 200, 40, 20, INK, 0).replace(`fill="${INK}" stroke`, `fill="${INK}" stroke`)}${TX(0, 7, "WSL2 · 전용 엔진", 20, { w: 800, anchor: "middle", fill: PAPER })}</g>
      <g data-k="local">${SH(-100, -20, 200, 40, 20, WHITE, 4)}${TX(0, 7, "localhost:8080", 21, { w: 800, anchor: "middle" })}<path d="M-34 20 L-48 38 L-14 20" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-44 17 L-18 17" stroke="${WHITE}" stroke-width="6"/></g>
    `);
    const k = keys(root);
    return {
      dur: 9600, still: 8400,
      steps: [
        { at: 0, label: "Docker Desktop 없이", d: "Docker Desktop 없이도 Windows에서 Docker를 써요." },
        { at: 3200, label: "설치 한 번", d: "설치 한 번으로 전용 WSL2에 엔진이 자리 잡아요. 관리자 권한은 필요 없어요." },
        { at: 6400, label: "컨테이너가 둥둥", d: "컨테이너는 Compose 프로젝트별로 정리되고, 터미널의 docker는 그대로예요." },
      ],
      render(t) {
        k.G.style.opacity = edge(t, this.dur).toFixed(3);
        k.seaB.setAttribute("d", wave(t, 0, 0));
        k.seaF.setAttribute("d", wave(t, 26, 1300));
        put(k.cl1, { x: ((90 + t * .012) % 760) - 60, y: 56, s: 1 });
        put(k.cl2, { x: ((420 + t * .008) % 760) - 60, y: 98, s: .72 });
        // 1단계
        const pin = eb(rp(t, 0, 520));
        const sink = rp(t, 2000, 3000), ssi = sink * sink;
        const wig = rp(t, 1500, 1950);
        put(k.dock, { x: 316, y: lerp(118, 330, ssi), r: Math.sin(wig * 12) * 3 * (1 - wig) + ssi * 26, s: pin, o: t > 3100 ? 0 : 1 });
        k.strike.setAttribute("stroke-dashoffset", (340 * (1 - ez(rp(t, 800, 1350)))).toFixed(1));
        const rg = (el, t0, x) => { const q = rp(t, t0, t0 + 700); put(el, { x, y: 236 + 3, s: .6 + q * 3.2, o: q > 0 && q < 1 ? (1 - q) : 0 }); };
        rg(k.rg1, 2420, 316);
        // 2단계: 설치 → 고래
        const fall = rp(t, 3200, 3750);
        put(k.setup, { x: 316, y: lerp(-40, 250, fall * fall), r: -5 + fall * 8, o: t > 3200 && t < 3790 ? 1 : 0 });
        rg(k.rg2, 3700, 316);
        const sw = rp(t, 3900, 5200);
        const wx = t < 5200 ? lerp(-200, 200, ez(sw)) : 200 + 36 * Math.sin((t - 5200) / 1200);
        put(k.whale, { x: wx, y: 310 + 8 * Math.sin(t / 520), r: -3 + 3 * Math.sin(t / 760), o: t > 3880 ? 1 : 0 });
        put(k.chip, { x: 466, y: 322, s: eb(rp(t, 5000, 5400)), r: -2, o: rp(t, 5000, 5100) });
        // 3단계: 컨테이너
        boxes.forEach((b, i) => {
          const t0 = 6400 + i * 340, p = rp(t, t0, t0 + 620), x = cx[i];
          const w = wy(x, t);
          const sl = Math.atan(7 * .016 * Math.cos(x * .016 + t * .0022) + 4 * .037 * Math.cos(x * .037 - t * .003)) * 57.3;
          put(k["b" + i], { x, y: w - 17 + lerp(-270, 0, eb(p)) + 3 * Math.sin(t / 430 + i * 1.7), r: sl + Math.sin(t / 520 + i) * 2.4 + (1 - p) * 10, o: p > 0 ? 1 : 0 });
          const q = rp(t, t0 + 430, t0 + 1000);
          put(k["rp" + i], { x, y: w + 3, s: .6 + q * 3.4, o: q > 0 && q < 1 ? 1 - q : 0 });
        });
        put(k.local, { x: 210, y: 158 + 4 * Math.sin(t / 420), s: eb(rp(t, 7900, 8300)), o: rp(t, 7900, 8000) });
      },
    };
  };

  /* ---------- Myorb: 복사 → 출처와 함께 저장 → 초성으로 찾아 붙여넣기 ---------- */
  S.myorb = (root, a) => {
    const c0 = a.color[0], c1 = a.color[1], gid = "gm-" + a.id;
    const rows = [["TXT", c0, "서울특별시 중구 세종대로 110", "Chrome · 지도"], ["CMD", "#7B86FF", "npm run build", "명령 프롬프트 · my-website"], ["URL", "#0FC2A8", "https://ko.wikipedia.org/", "Chrome · 위키백과"], ["TXT", c0, "회의록 초안 · 금요일 15시", "Outlook · 주간 회의"]];
    const row = i => `<g data-k="r${i}"><rect data-k="rb${i}" width="380" height="58" rx="14" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>${R(10, 11, 46, 36, 9, rows[i][1], 3)}${TX(33, 36, rows[i][0], 16, { w: 800, anchor: "middle" })}${TX(68, 27, rows[i][2], 21, { w: 800 })}${TX(68, 49, rows[i][3], 16, { w: 600, op: .62 })}</g>`;
    const memoText = "회의록 초안 · 금요일 15시";
    root.innerHTML = shell("myorb", "#FFF6E4", `<defs>${grad(a, gid)}</defs>
      <g data-k="page">${SH(0, 0, 330, 204, 20, WHITE)}<path d="M2 36 V22 A20 20 0 0 1 22 2 H308 A20 20 0 0 1 328 22 V36 Z" fill="${c1}"/><path d="M2 36 H328" stroke="${INK}" stroke-width="4"/>${TX(18, 28, "Chrome · 지도", 18, { w: 800 })}
        <rect x="18" y="58" width="220" height="12" rx="6" fill="${INK}" opacity=".13"/><rect data-k="sel" x="14" y="86" width="0" height="42" rx="8" fill="${c0}" opacity=".5"/>${TX(18, 116, "서울특별시 중구 세종대로 110", 22, { w: 700 })}<rect x="18" y="148" width="270" height="12" rx="6" fill="${INK}" opacity=".13"/><rect x="18" y="172" width="180" height="12" rx="6" fill="${INK}" opacity=".13"/></g>
      <g data-k="ks">${KEY("kc1", 0, 0, 84, "Ctrl", 22)}${KEY("kc2", 100, 0, 50, "C", 24)}</g>
      <g data-k="fly">${R(-112, -20, 224, 40, 20, c0)}${TX(0, 7, "서울특별시 중구 세종…", 19, { w: 800, anchor: "middle" })}</g>
      <g data-k="orb">${mark(a, gid, 1.45)}</g>
      <g data-k="list">${SH(0, 0, 408, 320, 22, PAPER)}${TX(22, 36, "클립보드 기록", 22, { w: 800, k: "lt" })}
        <g data-k="sf">${R(12, 8, 384, 40, 20, WHITE, 3)}<circle cx="38" cy="27" r="8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M44 33 L51 40" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${TX(64, 36, "", 22, { w: 800, k: "sq" })}</g>
        ${[0, 1, 2, 3].map(row).join("")}
        <g data-k="one"><circle r="17" fill="${INK}"/>${TX(0, 8, "1", 22, { w: 800, anchor: "middle", fill: PAPER })}</g></g>
      <g data-k="stamp">${R(-55, -15, 110, 30, 15, INK, 3)}${TX(0, 6, "출처 저장", 18, { w: 800, anchor: "middle", fill: PAPER })}</g>
      <g data-k="ks3">${KEY("k3a", 0, 0, 62, "Ctrl", 19)}${KEY("k3b", 70, 0, 52, "Alt", 19)}${KEY("k3c", 130, 0, 42, "V", 22)}</g>
      <g data-k="ks4">${KEY("k4", 0, 0, 50, "1", 24)}</g>
      <g data-k="memo"><g transform="rotate(-2)">${SH(0, 0, 300, 118, 14, "#FFE98A")}${TX(18, 30, "메모", 17, { w: 800, op: .6 })}${TX(18, 72, "", 23, { w: 800, k: "mt" })}</g></g>
    `);
    const k = keys(root);
    const rowY = i => 62 + i * 64;
    return {
      dur: 10200, still: 9400,
      steps: [
        { at: 0, label: "복사", d: "평소처럼 Ctrl+C. 구슬이 알아서 삼켜요." },
        { at: 3300, label: "출처 기록", d: "어느 앱, 어느 창, 어느 웹 주소에서 복사했는지 함께 남아요." },
        { at: 6600, label: "찾아서 붙여넣기", d: "ㅎㅇㄹ만 쳐도 회의록을 찾고, 숫자 키 한 번이면 붙여넣어요." },
      ],
      render(t) {
        k.G.style.opacity = edge(t, this.dur).toFixed(3);
        // ---- 1단계
        const out1 = ez(rp(t, 3300, 3800));
        put(k.page, { x: 36 - out1 * 420, y: 56, s: eb(rp(t, 0, 500)), o: 1 - out1 });
        k.sel.setAttribute("width", (ez(rp(t, 600, 1300)) * 300).toFixed(1));
        put(k.ks, { x: 60 - out1 * 420, y: 296, o: (1 - out1) * rp(t, 900, 1100) });
        keyDown(k.kc1, t >= 1400 && t < 2100, c1); keyDown(k.kc2, t >= 1550 && t < 2100, c1);
        const fp = rp(t, 1800, 2500);
        put(k.fly, { x: lerp(190, 505, ez(fp)), y: lerp(144, 200, ez(fp)) - Math.sin(fp * Math.PI) * 50, s: lerp(1, .22, ez(fp)), o: fp > 0 && fp < 1 ? 1 : 0 });
        // 구슬: 삼킬 때 찌그러진다
        const gp = rp(t, 2400, 3000), g = Math.sin(gp * Math.PI) * Math.exp(-gp * 1.2);
        const ox = lerp(505, 98, ez(rp(t, 3400, 4100))), oy = lerp(200, 112, ez(rp(t, 3400, 4100)));
        const os = lerp(1, .82, ez(rp(t, 3400, 4100)));
        k.orb.setAttribute("transform", `translate(${ox.toFixed(1)} ${(oy + Math.sin(t / 500) * 4).toFixed(1)}) scale(${(os * (1 + g * .16)).toFixed(3)} ${(os * (1 - g * .18)).toFixed(3)})`);
        // ---- 2단계
        const lin = ez(rp(t, 3700, 4300)), lout = 0;
        const lpulse = 1 + Math.sin(rp(t, 6700, 7000) * Math.PI) * .03;
        put(k.list, { x: 200 + (1 - lin) * 440, y: 36, s: lpulse, o: lin });
        const search = ez(rp(t, 6900, 7200));
        k.lt.style.opacity = (1 - search).toFixed(3);
        put(k.sf, { y: (1 - search) * -6, o: search });
        const q = ["", "ㅎ", "ㅎㅇ", "ㅎㅇㄹ"][(t >= 7350) + (t >= 7650) + (t >= 7950)];
        k.sq.textContent = q + (search > .9 && Math.floor(t / 380) % 2 === 0 && t < 8600 ? "|" : "");
        const filt = ez(rp(t, 8250, 8700));
        for (let i = 0; i < 4; i++) {
          const nw = i === 0 ? ez(rp(t, 4300, 4800)) : 1;
          let y = rowY(i), o = lin * nw, s = 1;
          if (i < 3) { o *= 1 - filt; y -= filt * 10; }
          else { y = lerp(rowY(3), rowY(0), filt); }
          if (i === 0) { s = eb(rp(t, 4300, 4800)); y += (1 - nw) * -30; }
          put(k["r" + i], { x: 14, y, s: i === 0 ? s : 1, o });
        }
        k.rb0.setAttribute("fill", t > 4800 && t < 8250 ? c1 : WHITE);
        k.rb3.setAttribute("fill", filt > .5 ? c1 : WHITE);
        put(k.stamp, { x: 538, y: 36 + rowY(0) + 48, s: eb(rp(t, 5000, 5450)), r: -6 + Math.sin(rp(t, 5450, 6000) * 14) * 3 * (1 - rp(t, 5450, 6000)), o: (rp(t, 5000, 5100)) * (1 - rp(t, 6500, 6800)) });
        // ---- 3단계
        const k3 = rp(t, 6700, 7000);
        put(k.ks3, { x: 18, y: 212, s: eb(k3), o: k3 > 0 ? 1 : 0 });
        keyDown(k.k3a, t >= 6900 && t < 7500, c1); keyDown(k.k3b, t >= 6950 && t < 7500, c1); keyDown(k.k3c, t >= 7050 && t < 7500, c1);
        const k4 = rp(t, 8800, 9050);
        put(k.ks4, { x: 18, y: 276, s: eb(k4), o: k4 > 0 ? 1 : 0 });
        keyDown(k.k4, t >= 9000 && t < 9500, c1);
        put(k.one, { x: 14 + 380 - 28, y: rowY(0) + 29, s: eb(rp(t, 8700, 9000)), o: rp(t, 8700, 8780) });
        const mp = rp(t, 9100, 9250);
        put(k.memo, { x: 232, y: 36 + 150, s: eb(mp), o: mp > 0 ? 1 : 0 });
        k.mt.textContent = memoText.slice(0, Math.floor(rp(t, 9300, 9900) * memoText.length));
      },
    };
  };

  /* ---------- Bifrost: 보이는 창만 → 바로 검색 → 손 떼면 전환 ---------- */
  S.bifrost = (root, a) => {
    const c0 = a.color[0], c1 = a.color[1], gid = "gb-" + a.id;
    const bar = (x, y, w, f = INK, op = .18) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="${f}" opacity="${op}"/>`;
    const body = [
      `<rect x="-47" y="-52" width="94" height="16" rx="8" fill="${c1}"/>${bar(-47, -22, 94)}${bar(-47, -4, 70)}${bar(-47, 14, 84)}${bar(-47, 32, 50)}`,
      `${bar(-47, -48, 40, "#FF6F8E", 1)}${bar(-35, -30, 64, "#FFBE55", 1)}${bar(-35, -12, 52, "#0FC2A8", 1)}${bar(-47, 6, 70, "#7B86FF", 1)}${bar(-35, 24, 44, "#FF6F8E", 1)}`,
      `${TX(-47, -22, "&gt;_", 34, { w: 800, fill: c1 })}${bar(-47, 6, 80, WHITE, .55)}${bar(-47, 24, 56, WHITE, .55)}${bar(-47, 42, 70, WHITE, .55)}`,
      `<rect x="-47" y="-52" width="94" height="14" rx="7" fill="#FFE680"/>${bar(-47, -22, 90)}${bar(-47, -4, 76)}${bar(-47, 14, 88)}${bar(-47, 32, 40)}`,
    ];
    const names = ["Chrome", "VS Code", "터미널", "메모장"];
    const card = i => `<g data-k="w${i}">${SH(-59, -66, 118, 132, 14, i === 2 ? INK : WHITE, 6)}${body[i]}${i === 2 ? `<rect data-k="sel" x="-67" y="-74" width="134" height="148" rx="20" fill="none" stroke="${c0}" stroke-width="7"/>` : ""}${TX(0, 98, names[i], 21, { w: 800, anchor: "middle" })}</g>`;
    const ghost = (k, n) => `<g data-k="${k}"><rect x="-62" y="-16" width="124" height="32" rx="16" fill="${WHITE}" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6" opacity=".9"/>${TX(0, 7, n, 19, { w: 700, anchor: "middle" })}</g>`;
    const bx = [116, 252, 388, 524];
    root.innerHTML = shell("bifrost", "#F1F2FF", `<defs>${grad(a, gid)}</defs>
      <g transform="translate(316 232) scale(4.6)" opacity=".16"><g transform="translate(-50 -50)"><path d="${a.path}"${a.transform ? ` transform="${a.transform}"` : ""} fill="none" stroke="${c0}" stroke-width="14" stroke-linecap="round"/></g></g>
      ${KEY("kAlt", 36, 22, 76, "Alt", 23)}${KEY("kTab", 128, 22, 76, "Tab", 23)}
      <g data-k="sp">${SH(-170, -23, 340, 46, 23, WHITE, 5)}<circle cx="-138" cy="-2" r="9" fill="none" stroke="${INK}" stroke-width="3.4"/><path d="M-131 5 L-123 13" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>${TX(-106, 8, "", 25, { w: 800, k: "sq" })}</g>
      ${[0, 1, 2, 3].map(card).join("")}
      <g data-k="tb">${R(36, 322, 556, 46, 23, "#E3E6FF", 4)}</g>
      ${ghost("g0", "Slack")}${ghost("g1", "Excel")}
      <g data-k="x0"><circle r="14" fill="#FF3D63" stroke="${INK}" stroke-width="3"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="${WHITE}" stroke-width="3.4" stroke-linecap="round"/></g>
      <g data-k="x1"><circle r="14" fill="#FF3D63" stroke="${INK}" stroke-width="3"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="${WHITE}" stroke-width="3.4" stroke-linecap="round"/></g>
      <g data-k="st"><rect x="-96" y="-18" width="192" height="36" rx="18" fill="${INK}"/>${TX(0, 7, "최소화는 빼요", 20, { w: 800, anchor: "middle", fill: PAPER })}</g>
      <g data-k="pop">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 -112 L0 -138" transform="rotate(${i * 60 + 15})" stroke="${c0}" stroke-width="7" stroke-linecap="round"/>`).join("")}</g>
      <g data-k="sw">${R(-70, -26, 140, 52, 26, c0, 4)}${TX(0, 10, "전환!", 29, { w: 800, anchor: "middle", fill: WHITE })}</g>
    `);
    const k = keys(root);
    return {
      dur: 9600, still: 8600,
      steps: [
        { at: 0, label: "보이는 창만", d: "Alt+Tab을 누르면 지금 보이는 창만 나와요. 최소화한 창은 빠져요." },
        { at: 3000, label: "바로 검색", d: "전환하는 중에 바로 타이핑하면 돼요. 한글도 돼요." },
        { at: 6200, label: "손 떼면 전환", d: "Alt에서 손을 떼는 순간 그 창으로 넘어가요." },
      ],
      render(t) {
        k.G.style.opacity = edge(t, this.dur).toFixed(3);
        const altOn = t >= 450 && t < 6400;
        keyDown(k.kAlt, altOn, c1);
        keyDown(k.kTab, (t >= 800 && t < 1050) || (t >= 3100 && t < 3350), c1);
        const keyFade = 1 - ez(rp(t, 6700, 7100));
        k.kAlt.parentNode.style.opacity = keyFade.toFixed(3); k.kTab.parentNode.style.opacity = keyFade.toFixed(3);
        const dim = ez(rp(t, 4200, 4650)), zoom = eb(rp(t, 6500, 7200));
        for (let i = 0; i < 4; i++) {
          const p = rp(t, 700 + i * 150, 1150 + i * 150);
          let x = bx[i], y = 168, s = eb(p), o = p > 0 ? 1 : 0;
          if (i === 2) { x = lerp(x, 316, zoom); y = lerp(168 - 12 * dim, 180, zoom); s *= lerp(1 + .1 * dim, 1.8, zoom); }
          else { s *= lerp(1, .86, dim); o *= lerp(1, .32, dim) * (1 - rp(t, 6400, 6800)); }
          put(k["w" + i], { x, y, s, o });
        }
        k.sel.style.opacity = (ez(rp(t, 4500, 4800)) * (1 - zoom * .7)).toFixed(3);
        // 최소화한 창은 들어오지 못한다
        const tbo = (1 - rp(t, 6000, 6400)) * rp(t, 500, 800);
        put(k.tb, { o: tbo });
        const hop = (t0) => { const p = rp(t, t0, t0 + 800); return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0; };
        const h0 = hop(1500), h1 = hop(1950);
        put(k.g0, { x: 190, y: 345 - h0 * 50, o: tbo }); put(k.g1, { x: 442, y: 345 - h1 * 50, o: tbo });
        put(k.x0, { x: 190 + 64, y: 345 - h0 * 50 - 18, s: eb(rp(t, 1700, 1900)), o: h0 > 0 ? tbo : 0 });
        put(k.x1, { x: 442 + 64, y: 345 - h1 * 50 - 18, s: eb(rp(t, 2150, 2350)), o: h1 > 0 ? tbo : 0 });
        put(k.st, { x: 316, y: 295, s: eb(rp(t, 2800, 3200)), r: -2, o: rp(t, 2800, 2900) * (1 - rp(t, 3700, 4000)) * tbo });
        // 검색
        const spOn = eb(rp(t, 3300, 3650));
        put(k.sp, { x: 420, y: 46, s: spOn, o: (t > 3300 ? 1 : 0) * keyFade });
        const q = ["", "터", "터미"][(t >= 3900) + (t >= 4150)];
        k.sq.textContent = q + (Math.floor(t / 380) % 2 === 0 && t < 6400 && t > 3600 ? "|" : "");
        // 전환
        put(k.pop, { x: 316, y: 192, s: lerp(.5, 1, ez(rp(t, 6900, 7400))), o: rp(t, 6900, 7000) * (1 - rp(t, 7500, 8000)) });
        put(k.sw, { x: 486, y: 70, s: eb(rp(t, 7100, 7500)), r: -8, o: rp(t, 7100, 7200) });
      },
    };
  };

  /* ---------- Wally: 파일을 잡은 프로세스 → 포트 → 기록 ---------- */
  S.wally = (root, a) => {
    const c0 = a.color[0], c1 = a.color[1];
    const N = 36, pts = [];
    for (let i = 0; i <= N; i++) { const u = i / N; const v = .30 + .08 * Math.sin(u * 11) + .05 * Math.sin(u * 27 + 1) + .62 * Math.exp(-Math.pow((u - .72) / .045, 2)); pts.push([84 + u * 460, 316 - v * 190]); }
    const lineD = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const areaD = lineD + ` L544 316 L84 316 Z`;
    const peak = pts.reduce((m, p) => (p[1] < m[1] ? p : m), pts[0]);
    const seg = ["1시간", "24시간", "7일"];
    root.innerHTML = shell("wally", "#FFF3F1", `
      <g data-k="g1">
        <rect data-k="zone" x="296" y="52" width="324" height="270" rx="28" fill="${c1}" fill-opacity=".28" stroke="${INK}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
        ${TX(458, 98, "파일을 여기로", 24, { w: 800, anchor: "middle", k: "zl" })}
        <g data-k="file"><path d="M0 0 H76 L110 34 V140 H0 Z" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M76 0 V34 H110" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${R(14, 62, 82, 36, 9, "#33C27A", 3)}${TX(55, 88, "xlsx", 21, { w: 800, anchor: "middle", fill: WHITE })}${TX(55, 166, "보고서.xlsx", 20, { w: 800, anchor: "middle" })}
          <g data-k="lock" transform="translate(70 96)"><path d="M6 12 V6 A10 10 0 0 1 26 6 V12" fill="none" stroke="${INK}" stroke-width="5"/>${R(0, 12, 32, 26, 7, c0, 4)}</g></g>
        <g data-k="cur"><path d="M0 0 L0 30 L9 22 L16 38 L24 34 L17 19 L29 18 Z" fill="${INK}" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/></g>
        <g data-k="proc">${SH(0, 0, 168, 74, 16, WHITE, 5)}${TX(84, 34, "EXCEL.EXE", 24, { w: 800, anchor: "middle" })}${TX(84, 58, "PID 4120", 17, { w: 700, anchor: "middle", op: .6 })}</g>
      </g>
      <g data-k="g2">
        <path data-k="cord" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <g data-k="port">${SH(0, 0, 170, 170, 24, WHITE, 6)}${R(10, 36, 40, 16, 8, INK, 0)}${R(10, 118, 40, 16, 8, INK, 0)}${TX(112, 98, "8080", 38, { w: 800, anchor: "middle" })}${TX(112, 128, "PORT", 17, { w: 800, anchor: "middle", op: .5 })}</g>
        <g data-k="plug"><rect x="196" y="26" width="38" height="14" rx="5" fill="${INK}"/><rect x="196" y="62" width="38" height="14" rx="5" fill="${INK}"/>${SH(0, 0, 200, 100, 20, c0, 6)}${TX(100, 46, "node.exe", 27, { w: 800, anchor: "middle" })}${TX(100, 74, "PID 7316", 17, { w: 700, anchor: "middle", op: .65 })}</g>
        <g data-k="spark">${[0, 1, 2, 3, 4].map(i => `<path d="M0 -22 L0 -40" transform="rotate(${i * 72 - 24})" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join("")}</g>
      </g>
      <g data-k="g3">
        <g data-k="segw">${SH(0, 0, 330, 46, 23, WHITE, 5)}<rect data-k="segh" x="4" y="4" width="104" height="38" rx="19" fill="${c0}" stroke="${INK}" stroke-width="3"/>${seg.map((s, i) => TX(58 + i * 107, 31, s, 21, { w: 800, anchor: "middle" })).join("")}</g>
        <g data-k="chart">${SH(0, 0, 524, 236, 22, WHITE, 6)}${[1, 2, 3].map(i => `<path d="M24 ${i * 56 + 12} H500" stroke="${INK}" stroke-width="2" opacity=".1"/>`).join("")}</g>
        <path data-k="area" d="${areaD}" fill="${c1}" opacity="0"/>
        <path data-k="line" d="${lineD}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <g data-k="dot"><circle r="11" fill="${c0}" stroke="${INK}" stroke-width="4"/></g>
        <g data-k="tip">${SH(-210, 12, 200, 92, 16, WHITE, 5)}${TX(-196, 46, "자원 많이 쓴 순위", 17, { w: 700, op: .6 })}${TX(-196, 70, "1위  chrome.exe", 21, { w: 800 })}${TX(-196, 94, "2위  node.exe", 21, { w: 700 })}</g>
      </g>
    `);
    const k = keys(root);
    const fx = 320, fy = 118;
    return {
      dur: 10200, still: 9000,
      steps: [
        { at: 0, label: "파일 점유", d: "파일을 끌어다 놓으면 그 파일을 잡고 있는 프로세스를 찾아요." },
        { at: 3300, label: "포트", d: "8080 포트를 누가 열었는지 바로 보여줘요." },
        { at: 6700, label: "기록", d: "1시간·24시간·7일 기록에서 자원을 많이 쓴 프로세스 순위를 봐요." },
      ],
      render(t) {
        k.G.style.opacity = edge(t, this.dur).toFixed(3);
        const o1 = (1 - rp(t, 3100, 3400)), o2 = rp(t, 3500, 3800) * (1 - rp(t, 6500, 6800)), o3 = rp(t, 6900, 7200);
        k.g1.style.opacity = o1.toFixed(3); k.g2.style.opacity = o2.toFixed(3); k.g3.style.opacity = o3.toFixed(3);
        // 1: 끌어다 놓기
        const dp = rp(t, 700, 1900), de = ez(dp);
        const fxp = lerp(54, fx, de), fyp = lerp(130, fy, de) - Math.sin(dp * Math.PI) * 34;
        const landed = rp(t, 1900, 2200);
        put(k.file, { x: fxp, y: fyp, s: 1 + Math.sin(landed * Math.PI) * .05, r: dp < 1 ? lerp(-8, 0, de) + Math.sin(dp * 9) * 3 * (1 - dp) : 0, o: eb(rp(t, 0, 400)) > 0 ? 1 : 0 });
        put(k.cur, { x: fxp + 84, y: fyp + 22, s: 1 - landed * .0, o: t > 400 && t < 2300 ? 1 : 0 });
        k.zl.style.opacity = (1 - ez(rp(t, 1900, 2200))).toFixed(3);
        k.zone.setAttribute("stroke-dasharray", t > 1900 ? "none" : "4 12");
        k.zone.setAttribute("fill-opacity", t > 1900 ? .5 : .28);
        put(k.lock, { x: 70, y: 96, s: eb(rp(t, 2100, 2450)), o: rp(t, 2100, 2200) });
        k.lock.setAttribute("transform", `translate(${(70 + 16 - 16 * eb(rp(t, 2100, 2450))).toFixed(1)} ${(96 + 19 - 19 * eb(rp(t, 2100, 2450))).toFixed(1)}) scale(${Math.max(.001, eb(rp(t, 2100, 2450))).toFixed(3)})`);
        put(k.proc, { x: 440 + (1 - ez(rp(t, 2350, 2800))) * 60, y: 150, s: eb(rp(t, 2350, 2800)), o: rp(t, 2350, 2450) });
        // 2: 포트
        const pl = ez(rp(t, 3700, 4500));
        const plugX = lerp(-170, 156, pl), bump = Math.sin(rp(t, 4500, 4800) * Math.PI);
        put(k.port, { x: 376 + bump * 3, y: 104, o: 1 });
        put(k.plug, { x: plugX, y: 140, o: 1 });
        k.cord.setAttribute("d", `M${plugX.toFixed(1)} 190 C${(plugX - 70).toFixed(1)} 190 ${(plugX - 40).toFixed(1)} 300 -30 290`);
        const sp = rp(t, 4500, 5200);
        put(k.spark, { x: 392, y: 190, s: .6 + sp * 1.1, r: sp * 20, o: sp > 0 && sp < 1 ? 1 - sp : 0 });
        // 3: 기록
        put(k.segw, { x: 60, y: 38, s: eb(rp(t, 7000, 7350)), o: o3 });
        const ph = t < 7700 ? 0 : t < 8200 ? ez(rp(t, 7700, 8100)) * 1 : 1;
        k.segh.setAttribute("x", (4 + ph * 107).toFixed(1));
        put(k.chart, { x: 60, y: 96 + (1 - ez(rp(t, 7100, 7500))) * 30, o: o3 });
        k.line.setAttribute("stroke-dashoffset", (1 - ez(rp(t, 7800, 8900))).toFixed(3));
        k.area.style.opacity = (rp(t, 8700, 9300) * .45).toFixed(3);
        put(k.dot, { x: peak[0] + 60 - 60, y: peak[1] + 96 - 96, s: eb(rp(t, 8850, 9150)), o: rp(t, 8850, 8950) });
        put(k.tip, { x: peak[0] - 22, y: peak[1] - 6, s: eb(rp(t, 9150, 9550)), o: rp(t, 9150, 9250) });
      },
    };
  };

  window.SCENES = S;
  window.SCENE_UTIL = { cl, rp, ez };
})();
