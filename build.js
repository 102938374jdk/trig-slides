// 合併 parts/ 成 index.html，並把 real-data.js 的歷屆真題插入各單元（放在仿真練習之前）
// 用法：node build.js
const fs = require('fs'), path = require('path');
const dir = __dirname, P = f => fs.readFileSync(path.join(dir, 'parts', f), 'utf8');
const REAL = require('./real-data.js');

function realSlides(u) {
  const list = REAL[u] || [];
  if (!list.length) return '';
  const tagOf = q => q.type === 'g' ? '<span class="tag g">學測真題</span>' : '<span class="tag f">指考／分科真題</span>';
  let h = `
<section class="divider">
  <h2><span class="u">真題</span>單元 ${u} 歷屆真題（${list.length} 題）</h2>
  <p>題目原文取自大考中心公布之試題，詳解為本簡報自編。先讓學生作答，再按 ↓ 看詳解。</p>
  <ol class="srclist">${list.map(q => `<li>${q.src}${q.src.includes(q.kind) ? "" : `（${q.kind}）`}</li>`).join('')}</ol>
  ${u >= 7 ? '<div class="tip">本單元超出學測範圍（屬數學甲），所以收錄指考／分科數學甲真題。</div>' : ''}
</section>`;
  list.forEach((q, i) => {
    const n = `${u}-${i + 1}`;
    h += `
<section class="realq${q.tall ? ' tall' : ''}">
  <h2><span class="u">真題 ${n}</span>${q.src}</h2>
  <div class="qimg">${tagOf(q)}<span class="kind">${q.kind}</span><img src="img/real/${q.img}.png" alt="${q.src}"></div>
  <p class="src">📄 出處：大考中心 ${q.src}</p>
</section>
<section class="reala">
  <h2><span class="u">詳解 ${n}</span>${q.src}</h2>
  <div class="cols">
    <div><img class="thumb" src="img/real/${q.img}.png" alt=""></div>
    <div class="sol">
${q.steps.map(s => `      <span class="step fragment">${s}</span>`).join('\n')}
      <span class="step fragment">答：<span class="ans">${q.ans}</span></span>
    </div>
  </div>
</section>`;
  });
  h += `
<section class="divider">
  <h2><span class="u">練習</span>單元 ${u} 仿真練習</h2>
  <p>以下為依常見題型自編的練習題，用來補足真題沒有涵蓋到的觀念。</p>
</section>
`;
  return h;
}

const MARK = '<section>\n  <h2><span class="u">練習';
let out = P('00-head.html');
for (let u = 1; u <= 8; u++) {
  let s = P(`u${u}.html`);
  const k = s.indexOf(MARK);
  if (k < 0) throw new Error('找不到練習起點：u' + u);
  s = s.slice(0, k) + realSlides(u) + s.slice(k);
  out += s;
}
out += P('comp.html') + P('zz-sheet.html');
// 封面＝深色段落分隔頁，顏色輪替
const BG=['#1e293b','#1e3a5f','#3b2f5c','#134e4a'];let ci=0;
out=out.replace(/<section class="cover"/g,()=>'<section class="cover" data-background-color="'+BG[(ci++)%BG.length]+'"');
fs.writeFileSync(path.join(dir, 'index.html'), out);
console.log('index.html 完成，真題', Object.values(REAL).flat().length, '題');
