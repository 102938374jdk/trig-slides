// 歷屆真題資料：題目圖片取自大考中心公布之試題 PDF，詳解為自編
// type: g=學測  f=指考/分科數甲
const R = String.raw;
module.exports = {
  1: [
    { img: 'g109-1', src: '109 學測 數學 第 1 題', type: 'g', kind: '單選', ans: '(2)', steps: [
      R`看左邊 3-4-5：α 的對邊 3、斜邊 5 ⇒ $\sin\alpha=\frac35=0.6$`,
      R`看右邊 5-12-13：β 的對邊 5、斜邊 13 ⇒ $\sin\beta=\frac{5}{13}\approx0.385$`,
      R`$\sin30^\circ=0.5$，所以 $\sin\alpha\gt\sin30^\circ\gt\sin\beta$`] },
    { img: 'g112B-3', src: '112 學測 數學B 第 3 題', type: 'g', kind: '單選', ans: '(4)', steps: [
      R`俯角 22° ＝ 繩索與「水平線」的夾角（畫出甲樓頂的水平線）`,
      R`繩索是斜邊，水平距離 150 是 22° 的<b>鄰邊</b>：$150=L\cos22^\circ$`,
      R`$L=\dfrac{150}{\cos22^\circ}$`] },
    { img: 'g102-6', src: '102 學測 數學 第 6 題', type: 'g', kind: '單選', ans: '(3)', steps: [
      R`設水平距離 d（不變），氣球高度 $h=d\tan\theta$`,
      R`10:00：$h=0.577d$；10:10：$h=0.675d$ ⇒ 每 10 分鐘上升 $0.098d$（等速）`,
      R`10:30：$h=0.577d+3\times0.098d=0.871d$ ⇒ $\tan\theta\approx0.871$`,
      R`表中 $\tan41^\circ=0.869$ 最接近`] },
    { img: 'g104-A', src: '104 學測 數學 選填 A', type: 'g', kind: '選填', ans: '62', steps: [
      R`設 B 到山腳水平距離 x，山高 $h=x\tan15^\circ=(x+37)\tan13^\circ$`,
      R`$0.268x=0.231x+37\times0.231$ ⇒ $0.037x=8.547$ ⇒ $x=231$`,
      R`$h=231\times0.268\approx61.9$，四捨五入 62 公丈`] },
    { img: 'g111B-T', src: '111 學測 數學B 第 18～20 題（題組）', type: 'g', kind: '題組', ans: '18. (4)　19. θ₂ &gt; θ₃ &gt; θ₁　20. 100√6 − 240', tall: true, steps: [
      R`18. $18^\circ=18\times\frac{\pi}{180}=\frac{\pi}{10}$`,
      R`19. 傾斜度的 sin ＝ 偏移距離 ÷ 塔高：$\frac{2.3}{48}\approx0.048$、$\frac{2.3}{19}\approx0.121$、$\frac{4}{57}\approx0.070$`,
      R`0°～90° 時 sin 越大角越大 ⇒ $\theta_2\gt\theta_3\gt\theta_1$`,
      R`20. 設塔高 L：偏移 $\frac L5$、$\frac{7L}{25}$，相差 $\frac{2L}{25}=20$ ⇒ $L=250$`,
      R`塔頂高度＝$L\cos$：$\cos\alpha=\frac{2\sqrt6}{5}$ ⇒ $100\sqrt6$；$\cos\beta=\frac{24}{25}$ ⇒ $240$`,
      R`相差 $100\sqrt6-240\approx4.95$ 公尺`] },
  ],
  2: [
    { img: 'g100-8', src: '100 學測 數學 第 8 題', type: 'g', kind: '多選', ans: '(1)(2)', steps: [
      R`sin 負、cos 正 ⇒ 第四象限；$\cos\theta=\sqrt{1-\frac49}=\frac{\sqrt5}{3}$`,
      R`(1) $\tan\theta=-\frac{2}{\sqrt5}\lt0$ ✔　(2) $\tan^2\theta=\frac45\gt\frac49$ ✔`,
      R`(3) $\sin^2\theta=\frac49\lt\cos^2\theta=\frac59$ ✘　(4) $\sin2\theta=2\sin\theta\cos\theta\lt0$ ✘`,
      R`(5) $\theta\approx-41.8^\circ$，$2\theta\approx-83.6^\circ$ 仍在第四象限 ✘`] },
    { img: 'g101-12', src: '101 學測 數學 第 12 題', type: 'g', kind: '多選', ans: '(2)(4)', steps: [
      R`tan 正且 y = −4 為負 ⇒ x 也為負，第三象限：$\frac{-4}{x}=\frac23$ ⇒ $x=-6$　(1) ✘`,
      R`(2) $\overline{OP}=\sqrt{36+16}=2\sqrt{13}$ ✔　(3) $\cos\theta=\frac{-6}{2\sqrt{13}}=-\frac{3}{\sqrt{13}}$ ✘`,
      R`(4) $\sin2\theta=\frac{2\tan\theta}{1+\tan^2\theta}=\frac{4/3}{13/9}=\frac{12}{13}\gt0$ ✔`,
      R`(5) θ 可加 2kπ：$\frac\theta2$ 可能在第二或第四象限，cos 正負不一定 ✘`] },
    { img: 'g105-2', src: '105 學測 數學 第 2 題', type: 'g', kind: '單選', ans: '(5)', steps: [
      R`全部化成參考角：$\sin146^\circ=\sin34^\circ$，$\sin219^\circ=-\sin39^\circ$，$\sin292^\circ=-\sin68^\circ$，$\sin365^\circ=\sin5^\circ$`,
      R`負的兩個：$-\sin68^\circ\lt-\sin39^\circ$；正的三個：$\sin5^\circ\lt\sin34^\circ\lt\sin73^\circ$`,
      R`由小到大第 3 個（中位數）是 $\sin5^\circ=\sin365^\circ$`] },
    { img: 'g99-8', src: '99 學測 數學 第 8 題', type: 'g', kind: '多選', ans: '(2)(3)', steps: [
      R`$\cos\theta_1=\frac13\lt\frac{\sqrt2}{2}=\cos\frac\pi4$ ⇒ $\theta_1\gt\frac\pi4$　(1) ✘`,
      R`參考角都是 $\theta_1$：$\theta_2=\pi-\theta_1$ ✔，$\theta_3=\pi+\theta_1$（cos 為 $-\frac13$）✔，$\theta_4=2\pi-\theta_1$`,
      R`(4) 第四象限 sin 為負 ✘　(5) $\theta_4-\theta_3=\pi-2\theta_1\ne\frac\pi2$（因 $\theta_1\ne\frac\pi4$）✘`] },
    { img: 'g109-7', src: '109 學測 數學 第 7 題', type: 'g', kind: '單選', ans: '(4)', steps: [
      R`$y=-\sqrt3x^3$ 是奇函數：圖形對稱於原點`,
      R`P 在圖上、距原點 1 ⇒ 對稱點 −P 也是 ⇒ $Q=(-\cos\theta,-\sin\theta)$`,
      R`$-\sin\theta=\sin(-\theta)$，所以是 $(-\cos\theta,\ \sin(-\theta))$`] },
    { img: 'g112A-2', src: '112 學測 數學A 第 2 題', type: 'g', kind: '單選', ans: '(5)', steps: [
      R`半徑垂直切線：$\overline{OC}\perp\overline{DE}$，且 $\overline{OC}=1$`,
      R`△ODE 中 $\angle ODE=90^\circ-\theta$；直角△OCD 中 $\angle COD=\theta$`,
      R`$\tan\theta=\dfrac{\overline{CD}}{\overline{OC}}=\overline{CD}$`] },
  ],
  3: [
    { img: 'g108-10', src: '108 學測 數學 第 10 題', type: 'g', kind: '多選', ans: '(1)(2)', steps: [
      R`$100^\circ\lt A+B\lt120^\circ$ ⇒ $60^\circ\lt C\lt80^\circ$，三角都是銳角`,
      R`銳角時 sin 遞增、cos 遞減：$A\lt B$ ⇒ (1) ✔、(3) ✘；$B\le60^\circ\lt C$ ⇒ (2) ✔`,
      R`(4) $C\gt45^\circ$ ⇒ $\sin C\gt\cos C$ ✘`,
      R`(5) 大角對大邊：C 最大 ⇒ $\overline{AB}=c$ 最長 ✘`] },
    { img: 'g110-10', src: '110 學測 數學 第 10 題', type: 'g', kind: '多選', ans: '(1)(2)', steps: [
      R`(1) 知 A ⇒ 兩邊夾一角 SAS，唯一 ✔`,
      R`(2) 知 B：B 的對邊 $\overline{AC}=6$ 比鄰邊 $\overline{AB}=4$ 長 ⇒ SSA 只有一解 ✔`,
      R`(3) 知 C：C 的對邊 $\overline{AB}=4$ 比 $\overline{AC}=6$ 短 ⇒ 可能兩解 ✘`,
      R`(4) 面積 $=12\sin A$ ⇒ 只知 sin A，A 可銳可鈍 ✘　(5) $\sin C=\frac{4}{2R}$，同理 ✘`] },
    { img: 'g111A-8', src: '111 學測 數學A 第 8 題', type: 'g', kind: '多選', ans: '(1)(4)', steps: [
      R`$\overline{AB}=\sqrt5,\ \overline{BC}=\sqrt{10},\ \overline{CA}=\sqrt{17}$ ⇒ (1) ✔`,
      R`(2) $\sin A:\sin C=a:c=\sqrt{10}:\sqrt5$ ⇒ $\sin A\gt\sin C$ ✘　(3) $17\gt5+10$ ⇒ B 鈍角 ✘`,
      R`(4) $\cos B=\frac{5+10-17}{2\sqrt{50}}=-\frac{1}{5\sqrt2}$ ⇒ $\sin B=\frac{7}{5\sqrt2}=\frac{7\sqrt2}{10}$ ✔`,
      R`(5) $2R=\frac{\sqrt{17}}{\sin B}=\frac{10\sqrt{17}}{7\sqrt2}\approx4.17$ ⇒ $R\approx2.08\gt2$ ✘`] },
    { img: 'g105-12', src: '105 學測 數學 第 12 題', type: 'g', kind: '多選', ans: '(2)(5)', steps: [
      R`已知 A、$c=5$、$a=4$（兩邊一對角）`,
      R`$c\sin A=5\sin20^\circ\approx1.7\lt a=4\lt c=5$ ⇒ <b>兩個三角形</b>（C 可銳可鈍）`,
      R`(2) 正弦定理 $\sin C=\frac{c\sin A}{a}$ 確定 ✔；(5) $R=\frac{a}{2\sin A}$ 確定 ✔`,
      R`B、面積、內切圓半徑都會隨兩種三角形而不同 ✘`] },
    { img: 'g96-I', src: '96 學測 數學 選填 I', type: 'g', kind: '選填', ans: '5√3', steps: [
      R`坐標化：$A=(0,0),\ B=(3,0),\ C=5(\cos120^\circ,\sin120^\circ)=\left(-\frac52,\frac{5\sqrt3}{2}\right)$`,
      R`$M=\frac{B+C}{2}=\left(\frac14,\frac{5\sqrt3}{4}\right)$`,
      R`$\tan\angle BAM=\dfrac{5\sqrt3/4}{1/4}=5\sqrt3$`] },
    { img: 'g98-I', src: '98 學測 數學 選填 I', type: 'g', kind: '選填', ans: '15/2', steps: [
      R`設 $\overline{AP}=x,\ \overline{AQ}=y$：$\frac12xy\sin A=\frac12\cdot\frac12\cdot10\cdot9\sin A$ ⇒ $xy=45$`,
      R`餘弦定理：$\overline{PQ}^2=x^2+y^2-2xy\cdot\frac38\ge2xy-\frac34xy=\frac54\cdot45=\frac{225}{4}$（算幾）`,
      R`等號在 $x=y=\sqrt{45}\approx6.7$（不超過 9、10，可行）⇒ 最小 $\frac{15}{2}$`] },
    { img: 'g114A-11', src: '114 學測 數學A 第 11 題', type: 'g', kind: '多選', ans: '(3)(4)(5)', steps: [
      R`△BCD 中 BP 平分 ∠B：$\overline{CP}:\overline{PD}=\overline{BC}:\overline{BD}=4:3$ ⇒ $\overline{CP}=\frac47\overline{CD}$　(1) ✘`,
      R`$\overrightarrow{AP}=\frac37\overrightarrow{AC}+\frac47\overrightarrow{AD}=\frac27\overrightarrow{AB}+\frac37\overrightarrow{AC}$　(2) ✘`,
      R`(3) $\cos A=\frac{36+25-16}{60}=\frac34$ ✔ ⇒ $\sin A=\frac{\sqrt7}{4}$，$\triangle ABC=\frac{15\sqrt7}{4}$`,
      R`(4) $\triangle ACP=\frac27\triangle ABC=\frac{15\sqrt7}{14}$ ✔　(5) $\frac27\cdot\frac{45}{2}+\frac37\cdot25=\frac{120}{7}$ ✔`] },
    { img: 'g114A-17', src: '114 學測 數學A 選填 17', type: 'g', kind: '選填', ans: '3 + √2', steps: [
      R`$\overline{AC}^2=9+9-2\cdot9\cdot(-\frac18)=\frac{81}{4}$ ⇒ $\overline{AC}=\frac92$`,
      R`ABCD 圓內接 ⇒ $\angle ADC=180^\circ-\angle B$，$\cos\angle ADC=\frac18$`,
      R`托勒密定理：$\overline{AC}\cdot\overline{BD}=\overline{AB}\cdot\overline{CD}+\overline{BC}\cdot\overline{AD}$ ⇒ $18=3(\overline{AD}+\overline{CD})$ ⇒ 和 = 6`,
      R`△ACD 餘弦定理：$\frac{81}{4}=6^2-\frac94\overline{AD}\cdot\overline{CD}$ ⇒ 積 = 7`,
      R`$t^2-6t+7=0$ ⇒ $t=3\pm\sqrt2$，$\overline{CD}\ge\overline{AD}$ ⇒ $\overline{CD}=3+\sqrt2$`] },
  ],
  4: [
    { img: 'g111B-18', src: '111 學測 數學B 第 18 題', type: 'g', kind: '單選', ans: '(4)', steps: [
      R`度 → 弧度：乘 $\frac{\pi}{180}$`, R`$18\times\frac{\pi}{180}=\frac{\pi}{10}$`] },
    { img: 'g98-2', src: '98 學測 數學 第 2 題', type: 'g', kind: '單選', ans: '(2)', steps: [
      R`$\pi^2$ 是<b>弧度</b>：$\pi^2\approx9.87$，減掉 $2\pi\approx6.28$ 得 $3.59$`,
      R`$\pi\approx3.14\lt3.59\lt\frac{4\pi}{3}\approx4.19$ ⇒ 終邊在 180°～240° 之間`,
      R`這段 cos 由 −1 增加到 $-\frac12$ ⇒ $-1\lt a\le-\frac12$`] },
    { img: 'g106-6', src: '106 學測 數學 第 6 題', type: 'g', kind: '單選', ans: '(1)', steps: [
      R`$\frac\pi2\approx1.57\le x\le\frac{3\pi}{2}\approx4.71$`,
      R`$\cos x^\circ$：1.57°～4.71° 是很小的角，cos 值接近 1（&gt; 0）`,
      R`$\cos x$（弧度）：x 在第二、三象限（含軸），$\cos x\le0$`,
      R`所以 $\cos x^\circ\gt\cos x$ 恆成立，<b>0 個</b>`] },
    { img: 'a105-2', src: '105 指考 數學甲 第 2 題', type: 'f', kind: '單選', ans: '(3)', steps: [
      R`$2.6\pi=2\pi+0.6\pi$，$0.6\pi=108^\circ$`,
      R`$\cos108^\circ=-\sin18^\circ\approx-0.309$，$\sin108^\circ\approx0.951$`,
      R`$\tan\approx-3.08$，$\cot=\frac{\cos}{\sin}\approx-0.325$，$\sec\approx-3.24$，$\csc\approx1.05$`,
      R`最接近 −0.309 的是 $\cot(2.6\pi)$`] },
  ],
  5: [
    { img: 'g112A-12', src: '112 學測 數學A 第 12 題', type: 'g', kind: '多選', ans: '(1)(5)', steps: [
      R`疊合：$f(x)=2\sin\left(x+\frac\pi3\right)$`,
      R`(1) 對稱軸在最大／最小處：$x+\frac\pi3=\frac\pi2+k\pi$ ⇒ $x=\frac\pi6+k\pi$ ✔`,
      R`(2) 一條過最大、一條過最小時 $f(a)=2,\ f(b)=-2$ ✘　(3) $x=0,\frac\pi3$ 兩個 ✘`,
      R`(4) $\sin u=\frac14$ 在 $[\frac\pi3,\frac{7\pi}3)$ 的兩解和 $=3\pi$ ⇒ x 和 $=3\pi-\frac{2\pi}3=\frac{7\pi}3\gt2\pi$ ✘`,
      R`(5) $4\sin^2\frac x2=2-2\cos x=2\sin\left(x-\frac\pi2\right)+2$，振幅、週期相同，可平移 ✔`] },
    { img: 'g114A-10', src: '114 學測 數學A 第 10 題', type: 'g', kind: '多選', ans: '(1)(4)(5)', steps: [
      R`$y=\sin\pi x$ 週期 2：[0,1] 正拱、[1,2] 負拱、[2,3] 正拱`,
      R`$x_1\lt x_2\lt1$ ⇒ 兩點都在第一個正拱 ⇒ $0\lt k\lt1$ ✔；第三拱也交 2 點，共 4 點 (2) ✘`,
      R`(3) 對稱 $x=\frac12$：$x_1+x_2=1$ ✘`,
      R`(4) $x_2=1-x_1,\ x_3=x_1+2$：$2(1-2x_1)=1+2x_1$ ⇒ $x_1=\frac16$ ⇒ $k=\frac12$ ✔`,
      R`(5) 四點 x 和 $=1+5=6\gt5$ ✔`] },
    { img: 'g115A-11', src: '115 學測 數學A 第 11 題', type: 'g', kind: '多選', ans: '(2)(4)', steps: [
      R`(0,1) 同時在 Γ 與每條 $L_m$ 上 ⇒ x = 0 永遠是交點，(1) ✘`,
      R`(2) Γ 對稱於 y 軸，且 $b=ma+1=(-m)(-a)+1$ ✔`,
      R`(3) $\cos\frac{10\pi}{3}=\cos\frac{4\pi}{3}=-\frac12\ne\frac12$ ✘`,
      R`(4) $\cos\frac{\pi x}2=-1$ ⇔ $x=4k+2$；又 $-1=mx+1$ ⇒ $\frac1m=-\frac x2=-(2k+1)$ 奇數 ✔`,
      R`(5) 反例：交點 (1,0) ⇒ $m=-1$，$y=1-x$ 與 Γ 交於 x = 0,1,2，3 個 ✘`] },
    { img: 'g115B-8', src: '115 學測 數學B 第 8 題', type: 'g', kind: '多選', ans: '(3)(5)', steps: [
      R`$\sin(\theta+\pi)=-\sin\theta$ ⇒ 原式 $=-3\sin\frac{\pi x}{5}+3$ ⇒ (5) ✔`,
      R`$\sin(\theta-\pi)=-\sin\theta$ 也一樣 ⇒ (3) ✔`,
      R`(1) 振幅變 6 ✘　(2) 週期改變 ✘　(4) 鉛直平移變 −3 ✘`] },
    { img: 'g96-5', src: '96 學測 數學 第 5 題', type: 'g', kind: '單選', ans: '(3)', steps: [
      R`$|\sin x|\le1$ ⇒ 只需看 $-10\pi\le x\le10\pi$`,
      R`x &gt; 0：$(0,\pi)$ 1 個；每個正拱 $[2k\pi,(2k+1)\pi]$，k = 1～4，直線高度 &lt; 1，各 2 個 ⇒ 共 9 個`,
      R`兩函數都是奇函數 ⇒ x &lt; 0 也 9 個，再加原點 ⇒ 19 個（奇數且 &lt; 20）`] },
    { img: 'a99-5', src: '99 指考 數學甲 第 5 題', type: 'f', kind: '單選', ans: '(3)', tall: true, steps: [
      R`週期：$\sin2x+3\cos2x$ 週期 π，其他兩個 2π ⇒ 振盪最快的 f`,
      R`振幅：$3\sin x-\cos x$ 為 $\sqrt{10}\approx3.16$，$2\sin x+2\cos x$ 為 $2\sqrt2\approx2.83$`,
      R`圖中 g 的波峰比 h 高 ⇒ $g=3\sin x-\cos x$、$h=2\sin x+2\cos x$，對應選項 (3)`] },
  ],
  6: [
    { img: 'g114A-5', src: '114 學測 數學A 第 5 題', type: 'g', kind: '單選', ans: '(1)', steps: [
      R`$\sin2\theta\gt\sin\theta$ ⇔ $\sin\theta(2\cos\theta-1)\gt0$`,
      R`$\cos2\theta\gt\cos\theta$ ⇔ $2\cos^2\theta-\cos\theta-1\gt0$ ⇔ $(2\cos\theta+1)(\cos\theta-1)\gt0$ ⇔ $\cos\theta\lt-\frac12$`,
      R`此時 $2\cos\theta-1\lt0$，需 $\sin\theta\lt0$；$\cos\theta\lt-\frac12$ 且 $\sin\theta\lt0$ ⇒ $\pi\lt\theta\lt\frac{4\pi}{3}$`,
      R`$b-a=\frac43-1=\frac13$`] },
    { img: 'g103-H', src: '103 學測 數學 選填 H', type: 'g', kind: '選填', ans: '√6/2 − √2/2', steps: [
      R`△ABE：$\angle BAE=15^\circ$，$\angle ABE=60^\circ-15^\circ=45^\circ$，$\angle AEB=120^\circ$`,
      R`正弦定理：$\overline{AE}=\frac{\sin45^\circ}{\sin120^\circ}=\frac{\sqrt6}{3}$，$\overline{BE}=\frac{\sin15^\circ}{\sin120^\circ}=\frac{\sqrt2}{2}-\frac{\sqrt6}{6}$`,
      R`三個外圍三角形全等 ⇒ $\overline{BF}=\overline{AE}$`,
      R`$\overline{EF}=\overline{BF}-\overline{BE}=\frac{\sqrt6}{3}-\frac{\sqrt2}{2}+\frac{\sqrt6}{6}=\frac{\sqrt6}{2}-\frac{\sqrt2}{2}$`] },
    { img: 'g102-G', src: '102 學測 數學 選填 G', type: 'g', kind: '選填', ans: '4√15', steps: [
      R`弦 AB 對的圓周角是 C，圓心角 2C 的一半 = C ⇒ $\cos C=\frac{d}{R}=\frac28=\frac14$`,
      R`同理 BC：$\cos A=\frac78$；$\sin C=\frac{\sqrt{15}}{4}$，$\sin A=\frac{\sqrt{15}}{8}$`,
      R`和角：$\sin B=\sin(A+C)=\frac{\sqrt{15}}8\cdot\frac14+\frac78\cdot\frac{\sqrt{15}}4=\frac{\sqrt{15}}{4}$`,
      R`$\overline{AC}=2R\sin B=16\cdot\frac{\sqrt{15}}{4}=4\sqrt{15}$`] },
    { img: 'g99-E', src: '99 學測 數學 選填 E', type: 'g', kind: '選填', ans: '90/7', steps: [
      R`設 $\angle ABC=\alpha$：直角△ABC 中 $\cos\alpha=\frac{\overline{AB}}{\overline{BC}}=\frac56$`,
      R`二倍角：$\cos2\alpha=2\cos^2\alpha-1=\frac{50}{36}-1=\frac{7}{18}$`,
      R`直角△ABD：$\overline{BD}=\frac{\overline{AB}}{\cos2\alpha}=5\cdot\frac{18}{7}=\frac{90}{7}$`] },
    { img: 'g112A-T', src: '112 學測 數學A 第 18～20 題（題組）', type: 'g', kind: '題組', ans: '18. (4)　19. Q(−36/25, 48/25)　20. 72/25；108/25', tall: true, steps: [
      R`18. △OAP 等腰（$\overline{AO}=\overline{AP}=1$），底角 θ ⇒ $\overline{OP}=2\cos\theta$`,
      R`19. $\cos\theta=\frac45$，$P=\frac85(\cos\theta,\sin\theta)=\left(\frac{32}{25},\frac{24}{25}\right)$`,
      R`$\angle BOQ=90^\circ-\theta$，△OBQ 等腰 ⇒ $\overline{OQ}=4\cos(90^\circ-\theta)=4\sin\theta=\frac{12}5$`,
      R`Q 方向角 $90^\circ+\theta$：$Q=\frac{12}5(-\sin\theta,\cos\theta)=\left(-\frac{36}{25},\frac{48}{25}\right)$`,
      R`$\overrightarrow{AP}=\left(\frac{7}{25},\frac{24}{25}\right)$，$\overrightarrow{BQ}=\left(\frac{14}{25},\frac{48}{25}\right)=2\overrightarrow{AP}$ ✔`,
      R`20. A 到 BQ 距離 $=\frac{|3\cdot24-0\cdot7|}{25}=\frac{72}{25}$；梯形面積 $\frac{(1+2)}{2}\cdot\frac{72}{25}=\frac{108}{25}$`] },
    { img: 'g104-9', src: '104 學測 數學 第 9 題', type: 'g', kind: '多選', ans: '(2)(4)', steps: [
      R`四段等弦把半圓分成 4 等分，每段圓心角 45°`,
      R`$\overrightarrow{MD}$ 方向角 θ+90° ⇒ $\overrightarrow{MC}$：θ+45°，$\overrightarrow{MB}$：θ，$\overrightarrow{MA}$：θ−45°`,
      R`(1) ✘　(2) ✔　(3) $|\overrightarrow{MA}|^2=64$ ✘　(4) MB、MD 夾 90° ⇒ 內積 0 ✔`,
      R`(5) $\overrightarrow{BD}=\overrightarrow{MD}-\overrightarrow{MB}$ 是「相減」不是相加 ✘`] },
    { img: 'a115-3', src: '115 分科 數學甲 第 3 題', type: 'f', kind: '單選', ans: '(3)', steps: [
      R`和角展開：$\sin\left(x+\frac\pi3\right)=\frac12\sin x+\frac{\sqrt3}{2}\cos x$`,
      R`$f(x)=\frac32\sin x-\frac{\sqrt3}2\cos x$`,
      R`疊合最大值 $\sqrt{\frac94+\frac34}=\sqrt3$`] },
  ],
  7: [
    { img: 'a114-1', src: '114 分科 數學甲 第 1 題', type: 'f', kind: '單選', ans: '(2)', steps: [
      R`$\sin A=\sin B$ ⇔ $A=B+2k\pi$ 或 $A+B=\pi+2k\pi$（對稱於 $x=\frac\pi2$）`,
      R`$\theta=\theta+\frac\pi5+2k\pi$ 不可能；所以 $\theta+\theta+\frac\pi5=\pi+2k\pi$`,
      R`$\theta=\frac{2\pi}{5}+k\pi$，在 $(0,\pi]$ 中只有 $\frac{2\pi}5$`] },
    { img: 'a101-6', src: '101 指考 數學甲 第 6 題', type: 'f', kind: '多選', ans: '(2)(3)(4)', steps: [
      R`根與係數：$\sin\theta+\cos\theta=0$，$\sin\theta\cos\theta=-a$`,
      R`$\tan\theta=-1$ ⇒ $\theta=\frac{3\pi}4,\frac{7\pi}4$ ⇒ (1) ✘、(5) ✘`,
      R`(2) $\sin(\theta+\frac\pi4)=\frac{\sin\theta+\cos\theta}{\sqrt2}=0$ ✔　(3) $\sin2\theta=\frac{2\tan\theta}{1+\tan^2\theta}=-1$ ✔`,
      R`(4) $a=-\sin\theta\cos\theta=-\frac12\sin2\theta=\frac12$ ✔`] },
    { img: 'a106-3', src: '106 指考 數學甲 第 3 題', type: 'f', kind: '單選', ans: '(4)', steps: [
      R`$3\sin x=2\sin2x=4\sin x\cos x$ ⇒ $\sin x(4\cos x-3)=0$`,
      R`$\sin x=0$：$x=0,\pi,2\pi$（3 個）`,
      R`$\cos x=\frac34$：第一、四象限各 1 個（2 個）⇒ 共 5 個`] },
    { img: 'a109-1', src: '109 指考 數學甲 第 1 題', type: 'f', kind: '單選', ans: '(5)', steps: [
      R`化簡：$a=\sin^2\theta$，$b=\frac{1-\cos^2\theta}{\cos\theta}=\frac{\sin^2\theta}{\cos\theta}$，$c=\frac{\tan\theta}{\sec^2\theta}=\sin\theta\cos\theta$`,
      R`$0\lt\cos\theta\lt1$ ⇒ $b\gt a$`,
      R`$45^\circ\lt\theta$ ⇒ $\cos\theta\lt\sin\theta$ ⇒ $c=\sin\theta\cos\theta\lt\sin^2\theta=a$ ⇒ $c\lt a\lt b$`] },
    { img: 'a102-8', src: '102 指考 數學甲 第 8 題', type: 'f', kind: '多選', ans: '(1)(2)', steps: [
      R`(1) $|\sin(-x)|=|\sin x|$，$|\cos(-x)|=|\cos x|$ ⇒ 偶函數 ✔`,
      R`$[0,\frac\pi2]$ 上 $f=\sin x+\cos x=\sqrt2\sin(x+\frac\pi4)$：最大 $\sqrt2$ ✔，最小 1 (3) ✘`,
      R`(4) 在 $[0,\frac\pi4]$ 遞增，$\frac\pi{10}\lt\frac\pi9$ ⇒ $f(\frac\pi{10})\lt f(\frac\pi9)$ ✘`,
      R`(5) $f(x+\frac\pi2)=|\cos x|+|\sin x|=f(x)$，週期是 $\frac\pi2$ ✘`] },
  ],
  8: [
    { img: 'g100-7', src: '100 學測 數學 第 7 題', type: 'g', kind: '多選', ans: '(1)(3)(5)', steps: [
      R`△OAB 內部：$0\lt x\lt1$ 且 $|y|\lt x$`,
      R`(1) $\frac12$ ✔　(2) $(0.64,0.77)$，y &gt; x ✘　(3) $(0.8,-0.6)$ ✔　(4) $(0.5,0.87)$ ✘`,
      R`(5) 棣美弗：$\cos750^\circ+i\sin750^\circ=\cos30^\circ+i\sin30^\circ\approx(0.87,0.5)$ ✔`] },
    { img: 'a96-1', src: '96 指考 數學甲 第 1 題', type: 'f', kind: '單選', ans: '(1)', steps: [
      R`$|1-z|^2=\left(1-\cos\frac{2\pi}7\right)^2+\sin^2\frac{2\pi}7=2-2\cos\frac{2\pi}7$`,
      R`半角：$2-2\cos\frac{2\pi}{7}=4\sin^2\frac{\pi}{7}$`,
      R`$|1-z|=2\sin\frac\pi7$`] },
    { img: 'a98-3', src: '98 指考 數學甲 第 3 題', type: 'f', kind: '單選', ans: '(4)', steps: [
      R`三點都在單位圓上，輻角分別為 $\frac\pi4,\ \frac\pi3,\ \frac\pi4+\frac\pi3=\frac{7\pi}{12}$`,
      R`∠QPR 是圓周角，所對弧 QR 的圓心角 $=\frac{7\pi}{12}-\frac{\pi}{3}=\frac\pi4$`,
      R`圓周角 = 圓心角的一半 $=\frac\pi8$`] },
    { img: 'a104-3', src: '104 指考 數學甲 第 3 題', type: 'f', kind: '單選', ans: '(4)', steps: [
      R`正方形中，對角線 $z_3-z_1$ ＝ 邊 $z_2-z_1$ 逆時針轉 45°、放大 $\sqrt2$ 倍`,
      R`$z_3-z_1=(z_2-z_1)\cdot\sqrt2\left(\cos\frac\pi4+i\sin\frac\pi4\right)$`,
      R`$\frac{z_2-z_1}{z_3-z_1}=\frac1{\sqrt2}\left(\cos(-\frac\pi4)+i\sin(-\frac\pi4)\right)$`] },
    { img: 'a106-6', src: '106 指考 數學甲 第 6 題', type: 'f', kind: '多選', ans: '(1)(4)', steps: [
      R`乘 $z^n$：$z^{2n}+2z^n+1=0$ ⇒ $(z^n+1)^2=0$ ⇒ $z^n=-1$`,
      R`(1) $|z|^n=1$ ⇒ $r=1$ ✔　(2) n 偶數也有解 ✘　(3) 恰 n 個 ✘`,
      R`$\theta=\frac{(2k+1)\pi}{n}$：(4) $n=7,k=1$ ⇒ $\frac{3\pi}7$ ✔　(5) $\frac{2k+1}{n}=\frac47$ ⇒ $4n=7(2k+1)$，左偶右奇，不可能 ✘`] },
    { img: 'a107-7', src: '107 指考 數學甲 第 7 題', type: 'f', kind: '多選', ans: '(1)(3)(5)', steps: [
      R`(1) 餘弦定理：$\cos\angle AOB=\frac{4+9-5}{12}=\frac23$ ✔`,
      R`(2) $|z_1+z_2|^2=2(4+9)-5=21$ ✘`,
      R`$\frac{z_2}{z_1}=\frac32(\cos\varphi+i\sin\varphi)$，$\cos\varphi=\frac23$ ⇒ $a=1\gt0$ ✔，b 正負不定 ✘`,
      R`(5) $\angle BOC=|\arg z_1|$，取 $z_1=2i$ 即為 $\frac\pi2$ ✔`] },
    { img: 'a108-C', src: '108 指考 數學甲 選填 C', type: 'f', kind: '選填', ans: '−7/2', steps: [
      R`正六邊形內角 120°。順時針 z → 0 → w：$w=z(\cos120^\circ+i\sin120^\circ)$`,
      R`$w-z=z\left(-\frac32+\frac{\sqrt3}{2}i\right)=5-2\sqrt3i$`,
      R`$z=\dfrac{5-2\sqrt3i}{-\frac32+\frac{\sqrt3}2i}=\dfrac{(5-2\sqrt3i)(-\frac32-\frac{\sqrt3}2i)}{3}$，實部 $=\frac{-\frac{15}2-3}{3}=-\frac72$`] },
    { img: 'a113-8', src: '113 分科 數學甲 第 8 題', type: 'f', kind: '多選', ans: '(2)(5)', steps: [
      R`棣美弗：$x_n=\alpha^n\cos n\beta$，$y_n=\alpha^n\sin n\beta$`,
      R`(1) $x_{10}=\cos\frac{30\pi}7=\cos\frac{2\pi}7$，$x_3=\cos\frac{9\pi}7=-\cos\frac{2\pi}7$ ✘`,
      R`(2) $\sin3\beta=0$ ⇒ $\sin6\beta=2\sin3\beta\cos3\beta=0$ ✔　(3) $x_6=2-\alpha^6$，α≠1 時不成立 ✘`,
      R`(4) 反例 β = 0：$y_n=0$ 收斂但 α 可以 &gt; 1 ✘`,
      R`(5) $x_n$ 收斂 ⇒ α &lt; 1，或 α = 1 且 β = 0 ⇒ $y_n$ 都收斂 ✔`] },
  ],
};
