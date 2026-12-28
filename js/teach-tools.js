/* 上課工具：畫筆／螢光筆／橡皮擦／清除、雷射筆、聚光燈、自動存檔（筆跡＋上次教到哪）、答案揭曉特效
   快捷鍵（不與 reveal 衝突）：
   D 畫筆（再按換色）  H 螢光筆  E 橡皮擦  X 清除本頁筆跡
   Q 雷射筆  W 聚光燈（滾輪或 [ ] 調大小）  Esc / 再按同一鍵 = 回到翻頁模式
   M 音效開關 */
(function () {
  const W = 1280, H = 760;                       // reveal 投影片座標
  const INK_KEY = 'trig-ink-v1', POS_KEY = 'trig-pos-v1', SND_KEY = 'trig-sound';
  const COLORS = ['#dc2626', '#2563eb', '#059669', '#111827'];
  let mode = 'none', colorIdx = 0, ink = {}, cur = null, mouse = { x: -999, y: -999 }, spotR = 170;
  let quiet = false, cv, g, fx, fg, bar, toast, sound = localStorage.getItem(SND_KEY) !== 'off';

  try { ink = JSON.parse(localStorage.getItem(INK_KEY) || '{}'); } catch (e) { ink = {}; }
  const saveInk = () => { try { localStorage.setItem(INK_KEY, JSON.stringify(ink)); } catch (e) { say('⚠ 筆跡太多，無法再存檔'); } };
  const key = () => { const i = Reveal.getIndices(); return i.h + '-' + (i.v || 0); };

  /* ---------- 座標換算：螢幕 ↔ 投影片 ---------- */
  function box() { const r = document.querySelector('.reveal .slides').getBoundingClientRect(); const s = Reveal.getScale(); return { l: r.left + (r.width - W * s) / 2, t: r.top + (r.height - H * s) / 2, s }; }
  const toSlide = (x, y) => { const b = box(); return [(x - b.l) / b.s, (y - b.t) / b.s]; };
  const toScreen = (x, y) => { const b = box(); return [b.l + x * b.s, b.t + y * b.s]; };

  /* ---------- 畫面元素 ---------- */
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; document.body.appendChild(e); return e; }
  function resize() {
    const d = window.devicePixelRatio || 1;
    [cv, fx].forEach(c => { c.width = innerWidth * d; c.height = innerHeight * d; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); });
    redraw();
  }

  /* ---------- 筆跡 ---------- */
  function drawStroke(st) {
    const s = box().s, p = st.p; if (!p.length) return;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = st.c; g.lineWidth = st.w * s; g.globalAlpha = st.hl ? .32 : 1;
    if (st.hl) g.globalCompositeOperation = 'multiply';
    g.beginPath(); let [x, y] = toScreen(p[0][0], p[0][1]); g.moveTo(x, y);
    if (p.length === 1) g.lineTo(x + .1, y);
    for (let i = 1; i < p.length; i++) { [x, y] = toScreen(p[i][0], p[i][1]); g.lineTo(x, y); }
    g.stroke(); g.restore();
  }
  function redraw() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    if (Reveal.isOverview()) return;
    (ink[key()] || []).forEach(drawStroke);
    if (cur && !cur.erasing) drawStroke(cur);
  }
  function eraseAt(x, y) {
    const list = ink[key()]; if (!list) return;
    const r = 18, n = list.length;
    ink[key()] = list.filter(st => !st.p.some(q => Math.hypot(q[0] - x, q[1] - y) < r + st.w / 2));
    if (ink[key()].length !== n) { if (!ink[key()].length) delete ink[key()]; saveInk(); redraw(); }
  }

  /* ---------- 模式切換 ---------- */
  function setMode(m) {
    const names = { none: '翻頁模式', pen: '✏️ 畫筆', hl: '🖍 螢光筆', eraser: '🧽 橡皮擦', laser: '🔴 雷射筆', spot: '🔦 聚光燈（滾輪或 [ ] 調大小）' };
    let msg;
    if (m === 'pen' && mode === 'pen') { colorIdx = (colorIdx + 1) % COLORS.length; msg = '✏️ 畫筆換成' + ['紅', '藍', '綠', '黑'][colorIdx] + '色'; }
    else { if (m === mode) m = 'none'; msg = names[m] + (m === 'none' ? '' : '　<small>Esc 離開</small>'); }
    mode = m;
    document.body.dataset.tool = m;
    cv.style.pointerEvents = (m === 'pen' || m === 'hl' || m === 'eraser') ? 'auto' : 'none';
    bar.querySelectorAll('button[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    bar.querySelector('.sw').style.background = COLORS[colorIdx];
    say(msg);
  }

  function onDown(e) {
    if (mode === 'eraser') { const [x, y] = toSlide(e.clientX, e.clientY); eraseAt(x, y); cv.setPointerCapture(e.pointerId); cur = { erasing: true }; return; }
    if (mode !== 'pen' && mode !== 'hl') return;
    cv.setPointerCapture(e.pointerId);
    const hl = mode === 'hl';
    cur = { c: hl ? '#facc15' : COLORS[colorIdx], w: hl ? 26 : 4.5, hl, p: [toSlide(e.clientX, e.clientY).map(v => Math.round(v * 10) / 10)] };
    redraw();
  }
  function onMove(e) {
    if (!cur) return;
    const [x, y] = toSlide(e.clientX, e.clientY);
    if (cur.erasing) { eraseAt(x, y); return; }
    cur.p.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]); redraw();
  }
  function onUp() {
    if (!cur) return;
    if (!cur.erasing && cur.p.length) { (ink[key()] = ink[key()] || []).push(cur); saveInk(); }
    cur = null; redraw();
  }

  /* ---------- 雷射筆與聚光燈（同一張特效畫布） ---------- */
  const trail = [];
  function fxLoop() {
    fg.clearRect(0, 0, innerWidth, innerHeight);
    const now = performance.now();
    if (mode === 'laser') {
      trail.push({ x: mouse.x, y: mouse.y, t: now });
      while (trail.length && now - trail[0].t > 260) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const a = 1 - (now - trail[i].t) / 260;
        fg.strokeStyle = `rgba(239,68,68,${a * .55})`; fg.lineWidth = 9 * a + 2; fg.lineCap = 'round';
        fg.beginPath(); fg.moveTo(trail[i - 1].x, trail[i - 1].y); fg.lineTo(trail[i].x, trail[i].y); fg.stroke();
      }
      const gr = fg.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 22);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,40,40,1)'); gr.addColorStop(1, 'rgba(255,0,0,0)');
      fg.fillStyle = gr; fg.beginPath(); fg.arc(mouse.x, mouse.y, 22, 0, 7); fg.fill();
    } else if (mode === 'spot') {
      fg.fillStyle = 'rgba(8,12,24,.72)'; fg.fillRect(0, 0, innerWidth, innerHeight);
      fg.save(); fg.globalCompositeOperation = 'destination-out';
      const gr = fg.createRadialGradient(mouse.x, mouse.y, spotR * .82, mouse.x, mouse.y, spotR);
      gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      fg.fillStyle = gr; fg.beginPath(); fg.arc(mouse.x, mouse.y, spotR, 0, 7); fg.fill(); fg.restore();
      fg.strokeStyle = 'rgba(251,191,36,.6)'; fg.lineWidth = 3; fg.beginPath(); fg.arc(mouse.x, mouse.y, spotR * .9, 0, 7); fg.stroke();
    }
    confettiStep(now);
    requestAnimationFrame(fxLoop);
  }

  /* ---------- 答案揭曉：彩帶＋音效 ---------- */
  let bits = [];
  function celebrate(target) {
    const r = target.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#f59e0b', '#2563eb', '#dc2626', '#059669', '#7c3aed', '#facc15'];
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
      bits.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6, w: 6 + Math.random() * 6, h: 3 + Math.random() * 5, c: cols[i % cols.length], spin: Math.random() * .4 - .2, life: 1 });
    }
    target.classList.remove('pop'); void target.offsetWidth; target.classList.add('pop');
    chime();
  }
  function confettiStep() {
    if (!bits.length) return;
    bits.forEach(b => { b.vy += .32; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.r += b.spin; b.life -= .011;
      fg.save(); fg.globalAlpha = Math.max(0, b.life); fg.translate(b.x, b.y); fg.rotate(b.r); fg.fillStyle = b.c; fg.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); fg.restore(); });
    bits = bits.filter(b => b.life > 0 && b.y < innerHeight + 40);
  }
  let actx;
  function chime() {
    if (!sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const o = actx.createOscillator(), v = actx.createGain(), t = actx.currentTime + i * .08;
        o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.12, t + .02); v.gain.exponentialRampToValueAtTime(.001, t + .45);
        o.connect(v).connect(actx.destination); o.start(t); o.stop(t + .5);
      });
    } catch (e) { }
  }

  /* ---------- 提示訊息 ---------- */
  let toastT;
  function say(msg, ms) { toast.innerHTML = msg; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), ms || 1600); }

  /* ---------- 上次教到哪 ---------- */
  function savePos() {
    if (Reveal.isOverview()) return;
    const i = Reveal.getIndices(), s = Reveal.getCurrentSlide(), h2 = s.querySelector('h2,.ttl');
    localStorage.setItem(POS_KEY, JSON.stringify({ h: i.h, v: i.v || 0, f: i.f == null ? -1 : i.f, title: h2 ? h2.innerText.replace(/\s+/g, ' ').slice(0, 40) : '', at: Date.now() }));
  }
  function resume() {
    let p; try { p = JSON.parse(localStorage.getItem(POS_KEY)); } catch (e) { }
    const fresh = !location.hash || location.hash === '#/' || location.hash === '#';
    if (!p || !fresh || (p.h === 0 && p.v === 0)) return;
    quiet = true; Reveal.slide(p.h, p.v, p.f < 0 ? undefined : p.f); setTimeout(() => quiet = false, 400);
    const d = new Date(p.at), when = `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    say(`📌 已回到上次教到的地方：<b>${p.title}</b><br><small>（${when} 自動存檔　按 Home 回封面）</small>`, 4200);
  }

  /* ---------- 鍵盤 ---------- */
  function onKey(e) {
    if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase(); let used = true;
    if (k === 'd') setMode('pen');
    else if (k === 'h') setMode('hl');
    else if (k === 'e') setMode('eraser');
    else if (k === 'x') clearPage();
    else if (k === 'q') setMode('laser');
    else if (k === 'w') setMode('spot');
    else if (k === 'm') { sound = !sound; localStorage.setItem(SND_KEY, sound ? 'on' : 'off'); say(sound ? '🔔 音效開' : '🔕 音效關'); }
    else if (mode === 'spot' && (k === '[' || k === ']')) { spotR = Math.max(70, Math.min(420, spotR + (k === ']' ? 30 : -30))); }
    else if (k === 'escape' && mode !== 'none') setMode('none');
    else used = false;
    if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
  }
  function clearPage() { if (ink[key()]) { delete ink[key()]; saveInk(); redraw(); say('🗑 已清除本頁筆跡'); } else say('本頁沒有筆跡'); }

  /* ---------- 初始化 ---------- */
  function init() {
    cv = el('canvas', 'ink-layer'); g = cv.getContext('2d');
    fx = el('canvas', 'fx-layer'); fg = fx.getContext('2d');
    toast = el('div', 'tt-toast');
    bar = el('div', 'tt-bar', `
      <button data-m="pen" title="畫筆（D，再按換色）">✏️<i class="sw"></i></button>
      <button data-m="hl" title="螢光筆（H）">🖍</button>
      <button data-m="eraser" title="橡皮擦（E）">🧽</button>
      <button data-a="clear" title="清除本頁（X）">🗑</button>
      <span class="sep"></span>
      <button data-m="laser" title="雷射筆（Q）">🔴</button>
      <button data-m="spot" title="聚光燈（W，滾輪調大小）">🔦</button>
      <span class="sep"></span>
      <button data-a="snd" title="音效（M）">🔔</button>`);
    bar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
      if (b.dataset.m) setMode(b.dataset.m);
      else if (b.dataset.a === 'clear') clearPage();
      else if (b.dataset.a === 'snd') { sound = !sound; localStorage.setItem(SND_KEY, sound ? 'on' : 'off'); b.textContent = sound ? '🔔' : '🔕'; }
    });
    bar.querySelector('[data-a=snd]').textContent = sound ? '🔔' : '🔕';

    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, true);
    addEventListener('wheel', e => { if (mode === 'spot') { e.preventDefault(); spotR = Math.max(70, Math.min(420, spotR - Math.sign(e.deltaY) * 25)); } }, { passive: false, capture: true });
    addEventListener('keydown', onKey, true);
    addEventListener('resize', () => setTimeout(resize, 50));

    Reveal.on('slidechanged', () => { cur = null; redraw(); savePos(); });
    Reveal.on('fragmentshown', e => {
      savePos();
      if (quiet || (e.fragments && e.fragments.length > 1)) return;
      (e.fragments || [e.fragment]).forEach(f => { const a = f.classList.contains('ans') ? f : f.querySelector('.ans'); if (a) setTimeout(() => celebrate(a), 120); });
    });
    Reveal.on('fragmenthidden', savePos);
    Reveal.on('overviewshown', redraw); Reveal.on('overviewhidden', redraw);
    Reveal.on('resize', () => setTimeout(redraw, 30));

    resize(); setMode('none'); toast.classList.remove('show');
    requestAnimationFrame(fxLoop);
    resume();
  }
  window.TeachTools = { init };
})();
