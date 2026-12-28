/* ===== 三角函數簡報：可操控互動圖 ===== */
(function () {
  const PI = Math.PI, TAU = 2 * PI, DEG = PI / 180;
  const { sin, cos, tan, sqrt, abs, atan2, round, min, max } = Math;
  const COL = { sin: '#2563eb', cos: '#dc2626', tan: '#059669', ink: '#1f2430', grid: '#ece8df', axis: '#9ca3af', acc: '#d97706', pur: '#7c3aed', mute: '#6b7280' };
  const FONT = '"Noto Sans TC","Microsoft JhengHei",sans-serif';

  // ---------- 小工具 ----------
  const gcd = (a, b) => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a; };
  function fmtPi(x) {
    const k = round(x / PI * 12);
    if (abs(k * PI / 12 - x) < 1e-6) {
      if (k === 0) return '0';
      const g = gcd(k, 12), n = k / g, d = 12 / g;
      const s = (n < 0 ? '−' : '') + (abs(n) === 1 ? '' : abs(n)) + 'π';
      return d === 1 ? s : s + '/' + d;
    }
    return f3(x);
  }
  const f3 = x => (abs(x) < 5e-4 ? 0 : x).toFixed(3).replace('-', '−');
  const f2 = x => (abs(x) < 5e-3 ? 0 : x).toFixed(2).replace('-', '−');
  const f1 = x => (abs(x) < 5e-2 ? 0 : x).toFixed(1).replace('-', '−');
  // 特殊角精確值
  const EX = { 0: ['0', '1', '0'], 30: ['1/2', '√3/2', '√3/3'], 45: ['√2/2', '√2/2', '1'], 60: ['√3/2', '1/2', '√3'], 90: ['1', '0', null] };
  function exact(deg) {
    const d = ((deg % 360) + 360) % 360;
    const ref = d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
    if (!(ref in EX)) return null;
    const e = EX[ref], sg = v => v < -1e-9 ? '−' : '';
    const sv = sin(d * DEG), cv = cos(d * DEG);
    const S = e[0] === '0' ? '0' : sg(sv) + e[0];
    const C = e[1] === '0' ? '0' : sg(cv) + e[1];
    const T = e[2] === null ? '不存在' : e[2] === '0' ? '0' : sg(sv * cv) + e[2];
    return [S, C, T];
  }
  function canvas(el, W, H) {
    const c = document.createElement('canvas');
    c.width = W * 2; c.height = H * 2; c.style.width = W + 'px'; c.style.height = H + 'px';
    el.appendChild(c);
    const g = c.getContext('2d'); g.scale(2, 2);
    c.addEventListener('pointerdown', e => e.stopPropagation());
    return { c, g, W, H };
  }
  function pos(cv, e) {
    const r = cv.c.getBoundingClientRect();
    return { x: (e.clientX - r.left) * cv.W / r.width, y: (e.clientY - r.top) * cv.H / r.height };
  }
  function drag(cv, onDown, onMove) { // onDown(p) 回傳 true 才開始拖曳
    let on = false;
    cv.c.addEventListener('pointerdown', e => { const p = pos(cv, e); if (onDown(p) !== false) { on = true; cv.c.setPointerCapture(e.pointerId); onMove(p); } });
    cv.c.addEventListener('pointermove', e => { if (on) onMove(pos(cv, e)); });
    cv.c.addEventListener('pointerup', () => on = false);
  }
  function layout(el, col) {
    el.classList.add('wg'); if (col) el.classList.add('col');
    const box = document.createElement('div'); el.appendChild(box);
    const panel = document.createElement('div'); panel.className = 'panel'; el.appendChild(panel);
    const ctrls = document.createElement('div'); ctrls.className = 'ctrls'; panel.appendChild(ctrls);
    const read = document.createElement('div'); read.className = 'read'; panel.appendChild(read);
    return { box, panel, ctrls, read };
  }
  function slider(panel, label, mn, mx, step, val, fmt, on) {
    const w = document.createElement('label'); w.className = 'sl';
    w.innerHTML = `<span>${label}</span><input type="range" min="${mn}" max="${mx}" step="${step}" value="${val}"><output></output>`;
    const i = w.querySelector('input'), o = w.querySelector('output');
    const show = () => o.textContent = fmt ? fmt(+i.value) : i.value;
    i.addEventListener('input', () => { show(); on(); });
    i.addEventListener('pointerup', () => i.blur());
    show(); panel.appendChild(w);
    return { get v() { return +i.value; }, set v(x) { i.value = x; show(); }, el: i };
  }
  function row(panel, html) { const d = document.createElement('div'); d.className = 'row'; d.innerHTML = html; panel.appendChild(d); return d; }
  function check(panel, label, val, on) {
    const l = document.createElement('label'); l.className = 'ck';
    l.innerHTML = `<input type="checkbox" ${val ? 'checked' : ''}> ${label}`;
    const i = l.querySelector('input'); i.addEventListener('change', () => { i.blur(); on(); });
    panel.appendChild(l); return { get v() { return i.checked; } };
  }
  function select(panel, label, opts, on) {
    const l = document.createElement('label'); l.className = 'ck';
    l.innerHTML = `${label} <select>${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
    const s = l.querySelector('select'); s.addEventListener('change', () => { s.blur(); on(); });
    panel.appendChild(l); return { get v() { return s.value; }, set v(x) { s.value = x; } };
  }
  function tex(el, s) { if (window.katex) katex.render(s, el, { throwOnError: false }); else el.textContent = s; }

  // 繪圖輔助
  function line(g, x1, y1, x2, y2, col, w = 2, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function dot(g, x, y, col, r = 6) { g.save(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.restore(); }
  function text(g, s, x, y, col = COL.ink, size = 16, align = 'center', bold = true) { g.save(); g.fillStyle = col; g.font = `${bold ? 700 : 400} ${size}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
  function tagText(g, s, x, y, col, size = 15) { g.save(); g.font = `700 ${size}px ${FONT}`; const w = g.measureText(s).width + 10; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x - w / 2, y - size * .7, w, size * 1.4); g.restore(); text(g, s, x, y, col, size); }
  function arcAng(g, cx, cy, r, a0, a1, col, w = 2) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(cx, cy, r, -a0, -a1, a1 > a0); g.stroke(); g.restore(); }

  function plotter(g, W, H, xr, yr, pad = 34) {
    const X = x => pad + (x - xr[0]) / (xr[1] - xr[0]) * (W - 2 * pad);
    const Y = y => H - pad + 8 - (y - yr[0]) / (yr[1] - yr[0]) * (H - 2 * pad);
    const iX = px => xr[0] + (px - pad) / (W - 2 * pad) * (xr[1] - xr[0]);
    return {
      X, Y, iX,
      axes(ystep = 1, xstepPi = 0.5) {
        g.clearRect(0, 0, W, H);
        for (let k = Math.ceil(xr[0] / (xstepPi * PI)); k * xstepPi * PI <= xr[1] + 1e-9; k++) {
          const x = k * xstepPi * PI; line(g, X(x), Y(yr[0]), X(x), Y(yr[1]), COL.grid, 1);
          if (k) text(g, fmtPi(x), X(x), Y(0) + 15, COL.mute, 13, 'center', false);
        }
        for (let y = Math.ceil(yr[0] / ystep) * ystep; y <= yr[1] + 1e-9; y += ystep) {
          line(g, X(xr[0]), Y(y), X(xr[1]), Y(y), COL.grid, 1);
          if (abs(y) > 1e-9) text(g, String(+y.toFixed(2)).replace('-', '−'), X(0) - 6, Y(y), COL.mute, 13, 'right', false);
        }
        line(g, X(xr[0]), Y(0), X(xr[1]), Y(0), COL.axis, 1.5);
        line(g, X(0), Y(yr[0]), X(0), Y(yr[1]), COL.axis, 1.5);
        text(g, 'x', X(xr[1]) + 10, Y(0), COL.mute, 14); text(g, 'y', X(0), Y(yr[1]) - 10, COL.mute, 14);
      },
      fn(f, col, w = 3, dash, a = xr[0], b = xr[1]) {
        g.save(); g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash);
        g.beginPath(); let pen = false, py = 0;
        const n = 900;
        for (let i = 0; i <= n; i++) {
          const x = a + (b - a) * i / n, y = f(x);
          if (!isFinite(y) || abs(y) > 50 || (pen && abs(y - py) > (yr[1] - yr[0]))) { pen = false; py = y; continue; }
          const yy = max(min(y, yr[1] + 2), yr[0] - 2);
          if (pen) g.lineTo(X(x), Y(yy)); else g.moveTo(X(x), Y(yy));
          pen = true; py = y;
        }
        g.stroke(); g.restore();
      }
    };
  }

  const W = {};

  // ===== 1. 直角三角形三角比 =====
  W.rtri = el => {
    const L = layout(el), cv = canvas(L.box, 560, 400), g = cv.g;
    const th = slider(L.ctrls, '角 θ', 5, 85, 1, 37, v => v + '°', draw);
    const k = slider(L.ctrls, '放大倍率', 0.5, 1.5, 0.05, 1, v => '×' + v.toFixed(2), draw);
    function draw() {
      g.clearRect(0, 0, 560, 400);
      const t = th.v * DEG, hyp = 230 * k.v, A = [50, 370], C = [50 + hyp * cos(t), 370], B = [C[0], 370 - hyp * sin(t)];
      g.fillStyle = 'rgba(217,119,6,.07)'; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.closePath(); g.fill();
      line(g, ...A, ...C, COL.cos, 5); line(g, ...C, ...B, COL.sin, 5); line(g, ...A, ...B, COL.ink, 5);
      const s = 16; g.strokeStyle = COL.ink; g.lineWidth = 2; g.strokeRect(C[0] - s, C[1] - s, s, s);
      arcAng(g, ...A, 46, 0, t, COL.acc, 3); text(g, 'θ', A[0] + 60 * cos(t / 2), A[1] - 60 * sin(t / 2), COL.acc, 20);
      const u = v => (v / 50).toFixed(2);
      const opp = hyp * sin(t), adj = hyp * cos(t);
      tagText(g, '鄰邊 ' + u(adj), (A[0] + C[0]) / 2, 388, COL.cos);
      tagText(g, '對邊 ' + u(opp), C[0] + 52, (C[1] + B[1]) / 2, COL.sin);
      tagText(g, '斜邊 ' + u(hyp), (A[0] + B[0]) / 2 - 40, (A[1] + B[1]) / 2 - 14, COL.ink);
      text(g, 'A', A[0] - 14, A[1] + 4); text(g, 'C', C[0] + 12, C[1] + 12); text(g, 'B', B[0] + 4, B[1] - 14);
      const e = exact(th.v);
      L.read.innerHTML =
        `<b>θ = ${th.v}°</b><br>` +
        `<span class="s">sin θ</span> = 對/斜 = ${u(opp)}/${u(hyp)} = <b>${f3(sin(t))}</b>${e ? '（= ' + e[0] + '）' : ''}<br>` +
        `<span class="c">cos θ</span> = 鄰/斜 = ${u(adj)}/${u(hyp)} = <b>${f3(cos(t))}</b>${e ? '（= ' + e[1] + '）' : ''}<br>` +
        `<span class="t">tan θ</span> = 對/鄰 = ${u(opp)}/${u(adj)} = <b>${f3(tan(t))}</b>${e ? '（= ' + e[2] + '）' : ''}<br>` +
        `sin²θ + cos²θ = <b>${f3(sin(t) ** 2 + cos(t) ** 2)}</b><br>` +
        `<span class="hint">👉 拉「放大倍率」：邊長都變了，但三個比值完全不變！三角比只跟「角度」有關。試試 30°、45°、60°。</span>`;
    }
    draw();
  };

  // ===== 2. 單位圓 =====
  W.ucircle = el => {
    const L = layout(el), cv = canvas(L.box, 500, 500), g = cv.g, O = [250, 250], R = 180;
    const th = slider(L.ctrls, '角 θ', -720, 720, 1, 135, v => v + '°', draw);
    const sn = check(L.ctrls, '吸附 15° 倍數', true, draw);
    const tn = check(L.ctrls, ' 顯示 tan 線', false, draw);
    drag(cv, () => true, p => {
      let a = atan2(O[1] - p.y, p.x - O[0]) / DEG; if (a < 0) a += 360;
      if (sn.v) a = round(a / 15) * 15; else a = round(a);
      const base = th.v - (((th.v % 360) + 360) % 360); th.v = base + (a % 360); draw();
    });
    function draw() {
      g.clearRect(0, 0, 500, 500);
      const d = th.v, t = d * DEG, P = [O[0] + R * cos(t), O[1] - R * sin(t)];
      // 象限
      const qs = [['I 全為正', 1, -1], ['II sin 正', -1, -1], ['III tan 正', -1, 1], ['IV cos 正', 1, 1]];
      qs.forEach(([s, sx, sy]) => text(g, s, O[0] + sx * 175, O[1] + sy * 225, COL.mute, 15));
      line(g, 15, O[1], 485, O[1], COL.axis, 1.5); line(g, O[0], 485, O[0], 15, COL.axis, 1.5);
      g.strokeStyle = COL.ink; g.lineWidth = 2; g.beginPath(); g.arc(...O, R, 0, TAU); g.stroke();
      text(g, '1', O[0] + R + 10, O[1] + 14, COL.mute, 14); text(g, '−1', O[0] - R - 14, O[1] + 14, COL.mute, 14);
      text(g, '1', O[0] - 12, O[1] - R - 8, COL.mute, 14); text(g, '−1', O[0] - 16, O[1] + R + 10, COL.mute, 14);
      // 旋轉軌跡（螺旋顯示超過一圈）
      g.save(); g.strokeStyle = COL.acc; g.lineWidth = 2.5; g.beginPath();
      const n = max(2, abs(round(d))), dir = d >= 0 ? 1 : -1;
      for (let i = 0; i <= n; i++) { const a = dir * i * DEG, rr = 28 + 7 * abs(i) / 360; const x = O[0] + rr * cos(a), y = O[1] - rr * sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); g.restore();
      // 參考角
      const m = ((d % 360) + 360) % 360, ref = m <= 90 ? m : m <= 180 ? 180 - m : m <= 270 ? m - 180 : 360 - m;
      const axisA = m <= 90 ? 0 : m <= 270 ? 180 : 360;
      if (ref > 0 && ref < 90) { g.save(); g.fillStyle = 'rgba(217,119,6,.18)'; g.beginPath(); g.moveTo(...O); g.arc(...O, 70, -axisA * DEG, -m * DEG, m < axisA ? false : true); g.closePath(); g.fill(); g.restore(); }
      if (tn.v && abs(cos(t)) > 1e-6) {
        const ty = tan(t), T = [O[0] + R, O[1] - R * ty];
        line(g, O[0] + R, 0, O[0] + R, 500, COL.tan, 1.5, [6, 5]);
        line(g, ...O, ...(abs(ty) < 3 ? T : [O[0] + R, O[1] - R * max(-3, min(3, ty))]), COL.tan, 1.5, [3, 4]);
        if (abs(ty) < 1.35) { line(g, O[0] + R, O[1], ...T, COL.tan, 5); dot(g, ...T, COL.tan, 5); tagText(g, 'tan', T[0] + 26, T[1], COL.tan); }
      }
      line(g, ...O, ...P, COL.ink, 3);
      line(g, O[0], O[1], P[0], O[1], COL.cos, 6);
      line(g, P[0], O[1], ...P, COL.sin, 6);
      dot(g, ...P, COL.acc, 8);
      tagText(g, 'cos θ', (O[0] + P[0]) / 2, O[1] + (sin(t) >= 0 ? 18 : -18), COL.cos);
      tagText(g, 'sin θ', P[0] + (cos(t) >= 0 ? 34 : -34), (O[1] + P[1]) / 2, COL.sin);
      tagText(g, 'P(cos θ, sin θ)', P[0] + (cos(t) >= 0 ? 60 : -60), P[1] + (sin(t) >= 0 ? -20 : 20), COL.ink, 14);
      const q = m % 90 === 0 ? '在座標軸上（象限角）' : '第 ' + ['一', '二', '三', '四'][Math.floor(m / 90)] + ' 象限';
      const e = exact(d);
      L.read.innerHTML =
        `<b>θ = ${d}° = ${fmtPi(t)}</b>（弧度）<br>` +
        `與 θ 同界的最小正角：${m}°${d !== m ? `　（${d}° = ${m}° ${d - m >= 0 ? '+' : '−'} 360°×${abs((d - m) / 360)}）` : ''}<br>` +
        `位置：${q}　參考角：<span class="a">${ref}°</span><br>` +
        `<span class="c">cos θ</span> = <b>${e ? e[1] : f3(cos(t))}</b> ${e ? '≈ ' + f3(cos(t)) : ''}<br>` +
        `<span class="s">sin θ</span> = <b>${e ? e[0] : f3(sin(t))}</b> ${e ? '≈ ' + f3(sin(t)) : ''}<br>` +
        `<span class="t">tan θ</span> = <b>${e ? e[2] : (abs(cos(t)) < 1e-9 ? '不存在' : f3(tan(t)))}</b><br>` +
        `<span class="hint">👉 拖曳圓上的點，或拉滑桿（可超過 360° 或為負角）。橘色區域＝參考角。</span>`;
    }
    draw();
  };

  // ===== 3. 三角形：正弦／餘弦定理、面積 =====
  W.tri = el => {
    const L = layout(el), cv = canvas(L.box, 600, 470), g = cv.g, U = 50;
    let P = { A: [150, 90], B: [70, 400], C: [520, 400] }, sel = null;
    const cc = check(L.ctrls, '外接圓', true, draw); const ic = check(L.ctrls, '　內切圓', false, draw);
    drag(cv, p => { sel = null; let best = 30; for (const k in P) { const d = Math.hypot(P[k][0] - p.x, P[k][1] - p.y); if (d < best) { best = d; sel = k; } } return sel ? true : false; },
      p => { if (sel) { P[sel] = [max(20, min(580, p.x)), max(20, min(450, p.y))]; draw(); } });
    function draw() {
      g.clearRect(0, 0, 600, 470);
      const [A, B, C] = [P.A, P.B, P.C], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) / U;
      const a = d(B, C), b = d(C, A), c = d(A, B);
      const ang = (x, y, z) => Math.acos(max(-1, min(1, (y * y + z * z - x * x) / (2 * y * z))));
      const Aa = ang(a, b, c), Ba = ang(b, c, a), Ca = PI - Aa - Ba;
      const s = (a + b + c) / 2, area = sqrt(max(0, s * (s - a) * (s - b) * (s - c))), R = a / (2 * sin(Aa)), r = area / s;
      // 外心
      const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      if (cc.v && abs(D) > 1) {
        const sq = p => p[0] * p[0] + p[1] * p[1];
        const ux = (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / D;
        const uy = (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / D;
        g.save(); g.strokeStyle = COL.pur; g.setLineDash([6, 5]); g.lineWidth = 2; g.beginPath(); g.arc(ux, uy, R * U, 0, TAU); g.stroke(); g.restore();
        dot(g, ux, uy, COL.pur, 4); line(g, ux, uy, ...A, COL.pur, 1.5, [3, 3]); text(g, 'R', (ux + A[0]) / 2 + 10, (uy + A[1]) / 2, COL.pur, 15);
      }
      if (ic.v) {
        const pr = a + b + c, ix = (a * A[0] + b * B[0] + c * C[0]) / pr, iy = (a * A[1] + b * B[1] + c * C[1]) / pr;
        g.save(); g.strokeStyle = COL.tan; g.lineWidth = 2; g.beginPath(); g.arc(ix, iy, r * U, 0, TAU); g.stroke(); g.restore(); dot(g, ix, iy, COL.tan, 4);
      }
      g.fillStyle = 'rgba(217,119,6,.08)'; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.closePath(); g.fill();
      line(g, ...B, ...C, COL.cos, 4); line(g, ...C, ...A, COL.sin, 4); line(g, ...A, ...B, COL.tan, 4);
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
      const lab = (p, q, s, col) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], v = [m[0] - G[0], m[1] - G[1]], n = Math.hypot(...v) || 1; tagText(g, s, m[0] + v[0] / n * 20, m[1] + v[1] / n * 20, col); };
      lab(B, C, 'a=' + f2(a), COL.cos); lab(C, A, 'b=' + f2(b), COL.sin); lab(A, B, 'c=' + f2(c), COL.tan);
      for (const [k, p, an] of [['A', A, Aa], ['B', B, Ba], ['C', C, Ca]]) {
        const v = [p[0] - G[0], p[1] - G[1]], n = Math.hypot(...v) || 1;
        dot(g, ...p, COL.acc, 9); text(g, k + ' ' + f1(an / DEG) + '°', p[0] + v[0] / n * 34, p[1] + v[1] / n * 26, COL.ink, 16);
      }
      L.read.innerHTML =
        `<b>正弦定理</b>：a/sinA = <b>${f2(a / sin(Aa))}</b>，b/sinB = <b>${f2(b / sin(Ba))}</b>，c/sinC = <b>${f2(c / sin(Ca))}</b>，<span class="p">2R = ${f2(2 * R)}</span><br>` +
        `<b>餘弦定理</b>：a² = ${f2(a * a)}；b²+c²−2bc·cosA = ${f2(b * b + c * c - 2 * b * c * cos(Aa))}<br>` +
        `<b>面積</b>：½bc·sinA = ${f2(.5 * b * c * sin(Aa))}；海龍 = ${f2(area)}；abc/(4R) = ${f2(a * b * c / (4 * R))}；rs = ${f2(r * s)}<br>` +
        `A+B+C = ${f1((Aa + Ba + Ca) / DEG)}°　r = ${f2(r)}<br>` +
        `<span class="hint">👉 拖曳三個頂點。四種面積算法永遠相等；把 A 拖到「鈍角」看看外心跑到哪。</span>`;
    }
    draw();
  };

  // ===== 4. SSA 兩解問題 =====
  W.ssa = el => {
    const L = layout(el), cv = canvas(L.box, 600, 400), g = cv.g, U = 42, A = [40, 360];
    const aA = slider(L.ctrls, '∠A', 10, 160, 1, 30, v => v + '°', draw);
    const bb = slider(L.ctrls, '邊 b', 2, 8, 0.1, 8, v => v.toFixed(1), draw);
    const aa = slider(L.ctrls, '邊 a', 0.5, 10, 0.1, 5, v => v.toFixed(1), draw);
    function draw() {
      g.clearRect(0, 0, 600, 400);
      const t = aA.v * DEG, b = bb.v, a = aa.v, C = [A[0] + b * U * cos(t), A[1] - b * U * sin(t)], h = b * sin(t);
      line(g, 10, A[1], 590, A[1], COL.axis, 2); text(g, '（c 邊所在射線）', 520, A[1] + 18, COL.mute, 13, 'center', false);
      line(g, C[0], C[1], C[0], A[1], COL.mute, 1.5, [4, 4]); tagText(g, 'h=b·sinA=' + f2(h), C[0] + 70, (C[1] + A[1]) / 2, COL.mute, 13);
      g.save(); g.strokeStyle = COL.cos; g.setLineDash([5, 5]); g.lineWidth = 2; g.beginPath(); g.arc(...C, a * U, 0, TAU); g.stroke(); g.restore();
      const disc = a * a - h * h, sols = [];
      if (disc >= -1e-9) { const r0 = sqrt(max(0, disc)); for (const tt of [b * cos(t) - r0, b * cos(t) + r0]) if (tt > 1e-6 && !sols.some(s => abs(s - tt) < 1e-6)) sols.push(tt); }
      const cols = [COL.tan, COL.pur];
      sols.forEach((tt, i) => { const B = [A[0] + tt * U, A[1]]; line(g, ...C, ...B, cols[i], 4); dot(g, ...B, cols[i], 8); text(g, 'B' + (i + 1), B[0], B[1] + 20, cols[i], 16); });
      line(g, ...A, ...C, COL.sin, 4); tagText(g, 'b', (A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 10, COL.sin);
      arcAng(g, ...A, 34, 0, t, COL.acc, 3); dot(g, ...A, COL.ink, 7); dot(g, ...C, COL.ink, 7); text(g, 'A', A[0] - 14, A[1] - 12); text(g, 'C', C[0], C[1] - 18);
      let why;
      if (aA.v < 90) {
        if (a < h - 1e-9) why = 'a &lt; b·sinA：圓碰不到射線 → <b>無解</b>';
        else if (abs(a - h) < 0.05) why = 'a = b·sinA：圓剛好相切 → <b>一解（直角三角形）</b>';
        else if (a < b) why = 'b·sinA &lt; a &lt; b：圓與射線交兩點 → <b>兩解</b>';
        else why = 'a ≥ b：另一交點在 A 的左邊（不算）→ <b>一解</b>';
      } else why = a > b ? 'A 為鈍角且 a &gt; b → <b>一解</b>' : 'A 為鈍角且 a ≤ b → <b>無解</b>（大角要對大邊）';
      L.read.innerHTML = `已知 <b>∠A、b、a</b>（兩邊一對角，SSA）<br>b·sinA = <b>${f2(h)}</b>，a = <b>${f2(a)}</b>，b = <b>${f2(b)}</b><br>${why}<br>解的個數：<span class="a" style="font-size:1.3em">${sols.length}</span>` +
        `<br><span class="hint">👉 固定 ∠A=30°、b=8，把 a 從 2 慢慢拉到 10，觀察 0→1→2→1 解的變化。</span>`;
    }
    draw();
  };

  // ===== 5. 弧度與扇形 =====
  W.radian = el => {
    const L = layout(el), cv = canvas(L.box, 480, 460), g = cv.g, O = [240, 230], R = 160;
    const th = slider(L.ctrls, '圓心角 θ', 0, 6.28, 0.01, 1, v => v.toFixed(2) + ' rad', draw);
    const rr = slider(L.ctrls, '半徑 r', 1, 10, 0.5, 6, v => v.toFixed(1), draw);
    const b = row(L.ctrls, '<button data-v="1">1 弧度</button><button data-v="1.5708">π/2</button><button data-v="3.1416">π</button><button data-v="4.7124">3π/2</button><button data-v="6.28">2π</button>');
    b.addEventListener('click', e => { if (e.target.dataset.v) { th.v = e.target.dataset.v; e.target.blur(); draw(); } });
    function draw() {
      g.clearRect(0, 0, 480, 460);
      const t = th.v, r = rr.v;
      g.strokeStyle = COL.grid; g.lineWidth = 2; g.beginPath(); g.arc(...O, R, 0, TAU); g.stroke();
      g.fillStyle = 'rgba(37,99,235,.12)'; g.beginPath(); g.moveTo(...O); g.arc(...O, R, 0, -t, true); g.closePath(); g.fill();
      line(g, ...O, O[0] + R, O[1], COL.ink, 3); line(g, ...O, O[0] + R * cos(t), O[1] - R * sin(t), COL.ink, 3);
      g.save(); g.strokeStyle = COL.acc; g.lineWidth = 7; g.beginPath(); g.arc(...O, R, 0, -t, true); g.stroke(); g.restore();
      for (let k = 1; k <= 6 && k <= t + 1e-9; k++) { const x = O[0] + R * cos(k), y = O[1] - R * sin(k); line(g, O[0] + (R - 10) * cos(k), O[1] - (R - 10) * sin(k), O[0] + (R + 10) * cos(k), O[1] - (R + 10) * sin(k), COL.ink, 2); text(g, k + 'r', O[0] + (R + 26) * cos(k), O[1] - (R + 26) * sin(k), COL.ink, 14); }
      arcAng(g, ...O, 30, 0, t, COL.sin, 2.5); text(g, 'θ', O[0] + 44 * cos(t / 2), O[1] - 44 * sin(t / 2), COL.sin, 18);
      tagText(g, 'r', O[0] + R / 2, O[1] + 14, COL.ink);
      L.read.innerHTML = `<b>θ = ${t.toFixed(2)} rad ≈ ${f1(t / DEG)}°</b>${abs(t - PI) < .01 ? '（≈ π）' : ''}<br>` +
        `弧長 s = rθ = ${r} × ${t.toFixed(2)} = <b class="a">${f2(r * t)}</b><br>` +
        `扇形面積 = ½r²θ = <b>${f2(.5 * r * r * t)}</b>　＝ ½rs<br>` +
        `<span class="hint">👉 圓周上的刻度「1r、2r…」代表「弧長＝1 個半徑、2 個半徑」。走完半圈約 3.14 個半徑，所以 π 弧度 = 180°。</span>`;
    }
    draw();
  };

  // ===== 6. 單位圓 → 波形 =====
  W.wavegen = el => {
    const L = layout(el, true), cv = canvas(L.box, 1000, 330), g = cv.g, O = [140, 165], R = 105, X0 = 290, SX = 680 / TAU;
    const th = slider(L.ctrls, '角 θ（弧度）', 0, 6.283, 0.01, 2.1, v => fmtPi(v), draw);
    const fn = select(L.ctrls, '函數', [['sin', 'y = sin x'], ['cos', 'y = cos x']], draw);
    const b = row(L.ctrls, '<button>▶ 播放 / 暫停</button>');
    let timer = null;
    b.querySelector('button').addEventListener('click', e => { e.target.blur(); if (timer) { clearInterval(timer); timer = null; } else timer = setInterval(() => { let v = th.v + 0.02; if (v > 6.283) v = 0; th.v = v; draw(); }, 30); });
    function draw() {
      g.clearRect(0, 0, 1000, 330);
      const t = th.v, S = fn.v === 'sin', f = S ? sin : cos, col = S ? COL.sin : COL.cos;
      line(g, O[0] - 130, O[1], O[0] + 130, O[1], COL.axis, 1.5); line(g, O[0], O[1] - 130, O[0], O[1] + 130, COL.axis, 1.5);
      g.strokeStyle = COL.ink; g.lineWidth = 2; g.beginPath(); g.arc(...O, R, 0, TAU); g.stroke();
      const P = [O[0] + R * cos(t), O[1] - R * sin(t)];
      arcAng(g, ...O, 26, 0, t, COL.acc, 2.5);
      line(g, ...O, ...P, COL.ink, 2.5);
      if (S) line(g, P[0], O[1], ...P, COL.sin, 6); else line(g, O[0], O[1], P[0], O[1], COL.cos, 6);
      dot(g, ...P, COL.acc, 7);
      // 圖形
      for (let k = 0; k <= 4; k++) { const x = X0 + k * PI / 2 * SX; line(g, x, 30, x, 300, COL.grid, 1); text(g, fmtPi(k * PI / 2), x, O[1] + 16, COL.mute, 13, 'center', false); }
      for (const y of [-1, 1]) { line(g, X0, O[1] - y * R, X0 + 680, O[1] - y * R, COL.grid, 1); text(g, String(y).replace('-', '−'), X0 - 12, O[1] - y * R, COL.mute, 13); }
      line(g, X0, O[1], X0 + 700, O[1], COL.axis, 1.5); line(g, X0, 30, X0, 300, COL.axis, 1.5);
      g.save(); g.strokeStyle = '#d4d0c6'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 400; i++) { const x = TAU * i / 400; const px = X0 + x * SX, py = O[1] - R * f(x); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
      g.save(); g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 400; i++) { const x = t * i / 400; const px = X0 + x * SX, py = O[1] - R * f(x); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
      const Q = [X0 + t * SX, O[1] - R * f(t)];
      line(g, Q[0], O[1], ...Q, col, 6);
      if (S) line(g, ...P, ...Q, COL.acc, 1.5, [5, 5]);
      dot(g, ...Q, COL.acc, 7);
      L.read.innerHTML = `θ = <b>${fmtPi(t)}</b> ≈ ${f1(t / DEG)}°　→　${S ? '<span class="s">sin θ</span>' : '<span class="c">cos θ</span>'} = <b>${f3(f(t))}</b>　` +
        `<span class="hint">👉 ${S ? '圓上點的「高度」(藍) 被搬到右邊，就畫出了正弦波。' : '圓上點的「左右位置」(紅) 被搬到右邊當高度，就是餘弦波。'} 按播放看它轉一圈。</span>`;
    }
    draw();
  };

  // ===== 7. y = a·f(bx + c) + d =====
  W.graph = el => {
    const L = layout(el, true), cv = canvas(L.box, 1000, 340), g = cv.g;
    const P = plotter(g, 1000, 340, [-2 * PI, 2 * PI], [-5, 5]);
    const fn = select(L.ctrls, '函數', [['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan']], draw);
    const fm = document.createElement('span'); fm.style.fontSize = '1.3em'; L.ctrls.appendChild(fm);
    const a = slider(L.ctrls, 'a（振幅）', -3, 3, 0.5, 2, v => v, draw);
    const b = slider(L.ctrls, 'b（頻率）', 0.5, 4, 0.5, 2, v => v, draw);
    const c = slider(L.ctrls, 'c（相位）', -12, 12, 1, 0, v => fmtPi(v * PI / 12), draw);
    const d = slider(L.ctrls, 'd（上下）', -2, 2, 0.5, 0, v => v, draw);
    row(L.ctrls, '<button>重設</button>').querySelector('button').addEventListener('click', e => { e.target.blur(); a.v = 1; b.v = 1; c.v = 0; d.v = 0; draw(); });
    function draw() {
      const F = { sin, cos, tan }[fn.v], A = a.v, B = b.v, Cc = c.v * PI / 12, D = d.v;
      P.axes(1);
      P.fn(F, '#b9b4a8', 2, [6, 5]);
      P.fn(x => A * F(B * x + Cc) + D, COL.pur, 4);
      if (D) line(g, P.X(-2 * PI), P.Y(D), P.X(2 * PI), P.Y(D), COL.acc, 1.5, [4, 4]);
      const nz = (v, s) => v === 0 ? '' : (v > 0 ? '+' : '-') + s;
      const cs = Cc === 0 ? '' : (Cc > 0 ? '+' : '-') + fmtPi(abs(Cc)).replace('π', '\\pi ').replace(/(\d+)\\pi \/(\d+)/, '\\tfrac{$1\\pi}{$2}').replace(/^\\pi \/(\d+)/, '\\tfrac{\\pi}{$1}');
      tex(fm, `y=${A === 1 ? '' : A === -1 ? '-' : A}\\${fn.v}(${B === 1 ? '' : B}x${cs})${nz(D, abs(D))}`);
      const T = fn.v === 'tan' ? PI / B : TAU / B, sh = -Cc / B;
      L.read.innerHTML = (fn.v === 'tan' ? `振幅：tan 無最大最小值，所以<b>沒有振幅</b>　` : `振幅 |a| = <b>${abs(A)}</b>　最大值 ${f2(abs(A) + D)}，最小值 ${f2(-abs(A) + D)}　`) +
        `週期 = ${fn.v === 'tan' ? 'π' : '2π'}/|b| = <b>${fmtPi(T)}</b>　水平平移：bx+c = b(x ${sh > 0 ? '−' : '+'} ${fmtPi(abs(sh))}) → <b>${sh === 0 ? '不動' : (sh > 0 ? '向右 ' : '向左 ') + fmtPi(abs(sh))}</b>　鉛直平移 <b>${D}</b>` +
        `<br><span class="hint">灰虛線 = 原本的 y=${fn.v} x；紫線 = 變換後。⚠ 平移量是 c/b，不是 c！</span>`;
    }
    draw();
  };

  // ===== 8. 疊合 a sin x + b cos x =====
  W.superpose = el => {
    const L = layout(el, true), cv = canvas(L.box, 1000, 330), g = cv.g;
    const P = plotter(g, 1000, 330, [-2 * PI, 2 * PI], [-6, 6]);
    const a = slider(L.ctrls, 'a（sin 係數）', -4, 4, 0.5, 1, v => v, draw);
    const b = slider(L.ctrls, 'b（cos 係數）', -4, 4, 0.5, 1.5, v => v, draw);
    const fm = document.createElement('div'); fm.style.fontSize = '1.25em'; L.ctrls.appendChild(fm);
    function draw() {
      const A = a.v, B = b.v, r = Math.hypot(A, B), ph = atan2(B, A);
      P.axes(2);
      P.fn(x => A * sin(x), COL.sin, 2, [6, 4]); P.fn(x => B * cos(x), COL.cos, 2, [6, 4]);
      P.fn(x => A * sin(x) + B * cos(x), COL.pur, 4.5);
      if (r > 0) for (let k = -2; k <= 2; k++) { const x = PI / 2 - ph + k * TAU; if (x > -2 * PI && x < 2 * PI) { dot(g, P.X(x), P.Y(r), COL.acc, 6); } }
      line(g, P.X(-2 * PI), P.Y(r), P.X(2 * PI), P.Y(r), COL.acc, 1, [3, 4]); line(g, P.X(-2 * PI), P.Y(-r), P.X(2 * PI), P.Y(-r), COL.acc, 1, [3, 4]);
      tex(fm, `${A}\\sin x ${B < 0 ? '-' : '+'} ${abs(B)}\\cos x = ${f2(r)}\\sin(x ${ph < 0 ? '-' : '+'} ${f1(abs(ph) / DEG)}^\\circ)`);
      L.read.innerHTML = `r = √(a²+b²) = √(${A * A}+${B * B}) = <b>${f3(r)}</b>　cos φ = a/r = ${f3(r ? A / r : 0)}，sin φ = b/r = ${f3(r ? B / r : 0)} → φ ≈ <b>${f1(ph / DEG)}°</b>` +
        `<br>最大值 <b class="a">${f2(r)}</b>，最小值 <b class="a">${f2(-r)}</b>，週期仍是 2π　<span class="hint">藍虛＝a sin x，紅虛＝b cos x，紫＝相加。試 (a,b)=(1,√3≈1.5)、(3,4)。</span>`;
    }
    draw();
  };

  // ===== 9. 和角公式幾何證明 =====
  W.sumangle = el => {
    const L = layout(el), cv = canvas(L.box, 540, 440), g = cv.g, O = [50, 410], S = 360;
    const al = slider(L.ctrls, 'α', 5, 60, 1, 30, v => v + '°', () => { if (al.v + be.v > 85) be.v = 85 - al.v; draw(); });
    const be = slider(L.ctrls, 'β', 5, 60, 1, 25, v => v + '°', () => { if (al.v + be.v > 85) al.v = 85 - be.v; draw(); });
    function draw() {
      g.clearRect(0, 0, 540, 440);
      const a = al.v * DEG, b = be.v * DEG;
      const Pp = [O[0] + S * cos(a + b), O[1] - S * sin(a + b)], Q = [O[0] + S * cos(b) * cos(a), O[1] - S * cos(b) * sin(a)];
      const Rr = [Q[0], O[1]], Ss = [Q[0], Pp[1]], T = [Pp[0], O[1]];
      line(g, 20, O[1], 520, O[1], COL.axis, 1.5);
      g.save(); g.strokeStyle = COL.grid; g.lineWidth = 2; g.strokeRect(T[0], Pp[1], Q[0] - T[0], O[1] - Pp[1]); g.restore();
      line(g, ...Pp, ...T, COL.mute, 1.5, [5, 4]);
      line(g, ...O, ...Pp, COL.ink, 4); line(g, ...O, ...Q, COL.ink, 3); line(g, ...Q, ...Pp, COL.ink, 3);
      line(g, ...Q, ...Rr, COL.sin, 6); line(g, ...Q, ...Ss, COL.tan, 6); line(g, ...Pp, ...Ss, COL.cos, 5);
      arcAng(g, ...O, 60, 0, a, COL.acc, 3); arcAng(g, ...O, 90, a, a + b, COL.pur, 3);
      text(g, 'α', O[0] + 75 * cos(a / 2), O[1] - 75 * sin(a / 2), COL.acc, 18); text(g, 'β', O[0] + 106 * cos(a + b / 2), O[1] - 106 * sin(a + b / 2), COL.pur, 18);
      // Q 處的 α
      g.save(); g.strokeStyle = COL.acc; g.lineWidth = 2.5; g.beginPath(); g.arc(...Q, 28, -PI / 2, -PI / 2 - a, true); g.stroke(); g.restore();
      text(g, 'α', Q[0] - 14, Q[1] - 40, COL.acc, 15);
      tagText(g, '1', (O[0] + Pp[0]) / 2 - 12, (O[1] + Pp[1]) / 2 - 8, COL.ink);
      tagText(g, 'cos β', (O[0] + Q[0]) / 2 + 10, (O[1] + Q[1]) / 2 + 18, COL.ink, 14);
      tagText(g, 'sin β', (Q[0] + Pp[0]) / 2 + 30, (Q[1] + Pp[1]) / 2 - 6, COL.ink, 14);
      tagText(g, 'cosβ·sinα', Q[0] + 50, (Q[1] + O[1]) / 2, COL.sin, 14);
      tagText(g, 'sinβ·cosα', Q[0] + 50, (Q[1] + Ss[1]) / 2, COL.tan, 14);
      tagText(g, 'sinβ·sinα', (Pp[0] + Ss[0]) / 2, Ss[1] - 16, COL.cos, 14);
      for (const [p, s] of [[O, 'O'], [Pp, 'P'], [Q, 'Q']]) { dot(g, ...p, COL.ink, 5); text(g, s, p[0] - 12, p[1] - 12, COL.ink, 15); }
      const sa = sin(a), ca = cos(a), sb = sin(b), cb = cos(b);
      L.read.innerHTML = `OP = 1，∠POx = α+β，所以 P 的高度 = <b>sin(α+β)</b><br>` +
        `高度 = <span class="s">cosβ·sinα</span> + <span class="t">sinβ·cosα</span><br>= ${f3(cb * sa)} + ${f3(sb * ca)} = <b>${f3(cb * sa + sb * ca)}</b><br>sin(α+β) = sin ${al.v + be.v}° = <b>${f3(sin(a + b))}</b> ✔<br><br>` +
        `P 的橫坐標 = <b>cos(α+β)</b> = cosβ·cosα − <span class="c">sinβ·sinα</span><br>= ${f3(cb * ca)} − ${f3(sb * sa)} = <b>${f3(cb * ca - sb * sa)}</b> ✔<br>` +
        `<span class="hint">👉 拉動 α、β：兩段高度相加永遠等於 sin(α+β)。</span>`;
    }
    draw();
  };

  // ===== 10. 反三角函數 =====
  W.inverse = el => {
    const L = layout(el), cv = canvas(L.box, 500, 500), g = cv.g;
    const P = plotter(g, 500, 500, [-3.6, 3.6], [-3.6, 3.6], 26);
    const fn = select(L.ctrls, '函數', [['sin', 'arcsin'], ['cos', 'arccos'], ['tan', 'arctan']], () => { xs.v = 0.5; draw(); });
    const xs = slider(L.ctrls, 'x', -3.4, 3.4, 0.01, 0.5, v => v.toFixed(2), draw);
    const CF = {
      sin: { f: sin, inv: Math.asin, a: -PI / 2, b: PI / 2, dom: '[−1, 1]', rng: '[−π/2, π/2]' },
      cos: { f: cos, inv: Math.acos, a: 0, b: PI, dom: '[−1, 1]', rng: '[0, π]' },
      tan: { f: tan, inv: Math.atan, a: -PI / 2 + .02, b: PI / 2 - .02, dom: '全體實數', rng: '(−π/2, π/2)' }
    };
    function draw() {
      const k = fn.v, F = CF[k];
      if (k !== 'tan') xs.v = max(-1, min(1, xs.v));
      g.clearRect(0, 0, 500, 500);
      // 自繪座標
      for (let i = -3; i <= 3; i++) { line(g, P.X(i), P.Y(-3.6), P.X(i), P.Y(3.6), COL.grid, 1); line(g, P.X(-3.6), P.Y(i), P.X(3.6), P.Y(i), COL.grid, 1); if (i) { text(g, String(i).replace('-', '−'), P.X(i), P.Y(0) + 13, COL.mute, 12, 'center', false); text(g, String(i).replace('-', '−'), P.X(0) - 10, P.Y(i), COL.mute, 12, 'center', false); } }
      line(g, P.X(-3.6), P.Y(0), P.X(3.6), P.Y(0), COL.axis, 1.5); line(g, P.X(0), P.Y(-3.6), P.X(0), P.Y(3.6), COL.axis, 1.5);
      line(g, P.X(-3.6), P.Y(-3.6), P.X(3.6), P.Y(3.6), COL.mute, 1.5, [6, 5]); text(g, 'y = x', P.X(3.0), P.Y(3.3), COL.mute, 13);
      P.fn(F.f, '#d4d0c6', 2);
      P.fn(F.f, COL.sin, 4, null, F.a, F.b);
      // 反函數：參數式
      g.save(); g.strokeStyle = COL.cos; g.lineWidth = 4; g.beginPath(); let st = false;
      for (let i = 0; i <= 600; i++) { const t = F.a + (F.b - F.a) * i / 600, x = F.f(t); if (abs(x) > 3.6) { st = false; continue; } st ? g.lineTo(P.X(x), P.Y(t)) : g.moveTo(P.X(x), P.Y(t)); st = true; }
      g.stroke(); g.restore();
      const x = xs.v, y = F.inv(x);
      dot(g, P.X(x), P.Y(y), COL.cos, 7); dot(g, P.X(y), P.Y(x), COL.sin, 7);
      line(g, P.X(x), P.Y(y), P.X(y), P.Y(x), COL.acc, 1.5, [4, 4]);
      line(g, P.X(x), P.Y(0), P.X(x), P.Y(y), COL.cos, 1.5, [3, 3]);
      text(g, 'y = ' + k + ' x（限制後）', 90, 20, COL.sin, 14); text(g, 'y = arc' + k + ' x', 90, 40, COL.cos, 14);
      L.read.innerHTML = `<b>arc${k} x</b>：定義域 ${F.dom}，值域 <span class="a">${F.rng}</span><br>` +
        `arc${k}(${x.toFixed(2)}) = <b>${fmtPi(y)}</b> ≈ ${f1(y / DEG)}°<br>意思：「${k} 值為 ${x.toFixed(2)} 的角，且落在 ${F.rng}」<br>` +
        `<span class="hint">👉 藍色粗線＝為了「一對一」只保留的那段；把它對 y=x 鏡射就得到紅色的反函數。灰色部分被捨棄。</span>`;
    }
    draw();
  };

  // ===== 11. 三角方程／不等式 =====
  W.trigeq = el => {
    const L = layout(el, true), cv = canvas(L.box, 1000, 320), g = cv.g;
    let P;
    const fn = select(L.ctrls, '函數', [['sin', 'sin x'], ['cos', 'cos x'], ['tan', 'tan x']], draw);
    const op = select(L.ctrls, '　關係', [['=', '= k（方程）'], ['>', '&gt; k（不等式）'], ['<', '&lt; k（不等式）']], draw);
    const rg = select(L.ctrls, '　範圍', [['1', '0 ≤ x &lt; 2π'], ['2', '−2π ≤ x &lt; 4π']], draw);
    const k = slider(L.ctrls, 'k', -1.5, 1.5, 0.01, 0.5, v => v.toFixed(2), draw);
    const sp = row(L.ctrls, '快速設定 k：' + [['−√3/2', -0.8660254], ['−1/2', -0.5], ['0', 0], ['1/2', 0.5], ['√2/2', 0.7071068], ['√3/2', 0.8660254], ['1', 1]].map(([s, v]) => `<button data-v="${v}">${s}</button>`).join(''));
    sp.addEventListener('click', e => { if (e.target.dataset.v) { k.v = e.target.dataset.v; e.target.blur(); draw(); } });
    function draw() {
      const F = { sin, cos, tan }[fn.v], K = k.v, R = rg.v === '1' ? [0, TAU] : [-TAU, 2 * TAU];
      P = plotter(g, 1000, 320, [R[0] - .2, R[1] + .2], [-2, 2]);
      P.axes(1, rg.v === '1' ? 0.5 : 1);
      // 不等式陰影
      if (op.v !== '=') {
        g.save(); g.fillStyle = 'rgba(5,150,105,.15)';
        const n = 2000; for (let i = 0; i < n; i++) { const x = R[0] + (R[1] - R[0]) * (i + .5) / n, y = F(x); const ok = op.v === '>' ? y > K : y < K; if (ok && isFinite(y)) g.fillRect(P.X(R[0] + (R[1] - R[0]) * i / n), 20, (P.X(R[1]) - P.X(R[0])) / n + 1, 280); }
        g.restore();
      }
      P.fn(F, fn.v === 'sin' ? COL.sin : fn.v === 'cos' ? COL.cos : COL.tan, 3.5, null, R[0], R[1]);
      line(g, P.X(R[0] - .2), P.Y(K), P.X(R[1] + .2), P.Y(K), COL.acc, 2.5);
      text(g, 'y = ' + K.toFixed(2), P.X(R[1]) - 10, P.Y(K) - 12, COL.acc, 14, 'right');
      // 求根
      const roots = [], N = 6000;
      let px = R[0], pv = F(px) - K;
      if (abs(pv) < 1e-9) roots.push(px);
      for (let i = 1; i <= N; i++) {
        const x = R[0] + (R[1] - R[0]) * i / N, v = F(x) - K;
        if (x >= R[1] - 1e-12) break;
        if (isFinite(v) && isFinite(pv) && pv * v < 0 && abs(v - pv) < 1) { let lo = px, hi = x; for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; ((F(m) - K) * pv < 0) ? hi = m : lo = m; } roots.push((lo + hi) / 2); }
        else if (abs(v) < 1e-12) roots.push(x);
        px = x; pv = v;
      }
      // 切點（|k|=1）
      if (fn.v !== 'tan' && abs(abs(K) - 1) < 1e-9) { roots.length = 0; for (let x0 = R[0]; x0 < R[1] - 1e-9; x0 += PI / 2) { if (abs(F(x0) - K) < 1e-9) roots.push(x0); } }
      const uniq = roots.filter((r, i) => i === 0 || abs(r - roots[i - 1]) > 1e-6);
      uniq.forEach(r => { dot(g, P.X(r), P.Y(K), COL.acc, 7); line(g, P.X(r), P.Y(K), P.X(r), P.Y(0), COL.acc, 1.2, [3, 3]); });
      const list = uniq.map(r => fmtPi(r) + (abs(round(r / PI * 12) - r / PI * 12) < 1e-6 ? '' : ' (≈' + f1(r / DEG) + '°)')).join('，');
      L.read.innerHTML = `${fn.v} x ${op.v === '=' ? '=' : op.v === '>' ? '&gt;' : '&lt;'} ${K.toFixed(2)}：與水平線交點 <b>${uniq.length}</b> 個 → x = <b>${list || '無解'}</b>` +
        (op.v !== '=' ? '<br>綠色區域 = 不等式成立的 x 範圍（看曲線在水平線的上方或下方）' : '') +
        `<br><span class="hint">👉 解三角方程 = 找「曲線」與「水平線 y=k」的交點。|k|&gt;1 時 sin、cos 無解。</span>`;
    }
    draw();
  };

  // ===== 12. 複數極式與棣美弗 =====
  W.demoivre = el => {
    const L = layout(el), cv = canvas(L.box, 500, 500), g = cv.g, O = [250, 250], U = 75;
    let z = [1.1 * cos(25 * DEG), 1.1 * sin(25 * DEG)];
    const md = select(L.ctrls, '模式', [['pow', 'zⁿ：次方'], ['root', 'n 次方根']], draw);
    const n = slider(L.ctrls, 'n', 1, 12, 1, 5, v => v, draw);
    drag(cv, () => true, p => { z = [(p.x - O[0]) / U, (O[1] - p.y) / U]; draw(); });
    function draw() {
      g.clearRect(0, 0, 500, 500);
      for (let i = -3; i <= 3; i++) { line(g, O[0] + i * U, 0, O[0] + i * U, 500, COL.grid, 1); line(g, 0, O[1] - i * U, 500, O[1] - i * U, COL.grid, 1); if (i) { text(g, String(i).replace('-', '−'), O[0] + i * U, O[1] + 13, COL.mute, 12, 'center', false); text(g, (i === 1 ? '' : i === -1 ? '−' : String(i).replace('-', '−')) + 'i', O[0] - 14, O[1] - i * U, COL.mute, 12, 'center', false); } }
      line(g, 0, O[1], 500, O[1], COL.axis, 1.5); line(g, O[0], 0, O[0], 500, COL.axis, 1.5);
      text(g, '實軸', 478, O[1] - 12, COL.mute, 12); text(g, '虛軸', O[0] + 22, 12, COL.mute, 12);
      g.strokeStyle = COL.grid; g.lineWidth = 2; g.beginPath(); g.arc(...O, U, 0, TAU); g.stroke();
      const r = Math.hypot(...z), th = atan2(z[1], z[0]), N = n.v;
      const pt = (rr, a) => [O[0] + rr * U * cos(a), O[1] - rr * U * sin(a)];
      let info;
      if (md.v === 'pow') {
        g.save(); g.strokeStyle = COL.pur; g.lineWidth = 2; g.beginPath(); g.moveTo(...O);
        for (let k = 1; k <= N; k++) g.lineTo(...pt(r ** k, k * th)); g.stroke(); g.restore();
        for (let k = 1; k <= N; k++) { const q = pt(r ** k, k * th); dot(g, ...q, k === N ? COL.cos : COL.pur, k === N ? 8 : 5); text(g, k === 1 ? 'z' : 'z' + (k <= 9 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[k] : '^' + k), q[0] + 14, q[1] - 12, k === N ? COL.cos : COL.pur, 14); }
        const rn = r ** N, an = N * th;
        info = `z = ${f2(r)}(cos ${f1(th / DEG)}° + i sin ${f1(th / DEG)}°)<br>z<sup>${N}</sup> = ${f2(r)}<sup>${N}</sup>(cos ${f1(N * th / DEG)}° + i sin ${f1(N * th / DEG)}°)<br>= <b>${f2(rn * cos(an))} ${rn * sin(an) < 0 ? '−' : '+'} ${f2(abs(rn * sin(an)))} i</b>` +
          `<br><span class="hint">👉 每乘一次 z：長度 ×${f2(r)}、角度 +${f1(th / DEG)}°。把 z 拖到單位圓上 (r=1)，點就會繞著圓轉。</span>`;
      } else {
        const rr = r ** (1 / N);
        g.save(); g.strokeStyle = COL.tan; g.lineWidth = 2.5; g.beginPath();
        for (let k = 0; k <= N; k++) { const q = pt(rr, (th + TAU * k) / N); k ? g.lineTo(...q) : g.moveTo(...q); } g.stroke(); g.restore();
        for (let k = 0; k < N; k++) { const q = pt(rr, (th + TAU * k) / N); dot(g, ...q, COL.tan, 6); text(g, 'z' + '₀₁₂₃₄₅₆₇₈₉'[k] + (k > 9 ? '' : ''), q[0] + 14, q[1] - 12, COL.tan, 14); }
        info = `w = ${f2(r)}(cos ${f1(th / DEG)}° + i sin ${f1(th / DEG)}°)<br>zⁿ = w 的 ${N} 個根：長度 ${f2(r)}<sup>1/${N}</sup> = <b>${f3(rr)}</b><br>角度 (${f1(th / DEG)}° + 360°k)/${N}，k = 0~${N - 1}` +
          `<br><span class="hint">👉 n 個根平均分布在圓上，形成正 ${N} 邊形，相鄰兩根夾角 360°/${N} = ${f1(360 / N)}°。</span>`;
      }
      dot(g, ...pt(r, th), COL.acc, 9); text(g, md.v === 'pow' ? '拖我' : 'w（拖我）', pt(r, th)[0], pt(r, th)[1] + 20, COL.acc, 13);
      L.read.innerHTML = info;
    }
    draw();
  };

  window.TrigWidgets = { init() { document.querySelectorAll('[data-w]').forEach(el => { if (!el.dataset.done && W[el.dataset.w]) { el.dataset.done = 1; W[el.dataset.w](el); } }); } };
})();
