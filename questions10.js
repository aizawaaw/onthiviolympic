/* Ôn thi vòng thành phố – Đề 4, 5, 6, 10: form đề Violympic (10 trắc nghiệm + 20 điền, câu hỏi ngắn), ý tưởng lạ nằm ở cách giải.
 * Phạm vi: Toán 6 và hết học kì 1 Toán 7 (SGK Kết nối tri thức, tập 1). Câu hỏi tự soạn. Nạp SAU questions9.js (dùng mkExam).
 * Mỗi dòng: [mức, loại, câu hỏi, đáp án, bài, lời giải, phương án, hình]. Mỗi mức có 9-9-9-3 câu.
 */
const [QUESTIONS_C4, QUESTIONS_C5, QUESTIONS_C6, QUESTIONS_C10, FIG10, QUESTIONS_OLD] = (() => { const R = String.raw;

/* ===== Hình vẽ (SVG, dùng currentColor cho nét và chữ) ===== */
const f1 = n => Math.round(n*10)/10, rad = d => d*Math.PI/180;
const go = (p,deg,len) => [p[0]+len*Math.cos(rad(deg)), p[1]-len*Math.sin(rad(deg))];
const ln = (p,q,ex='') => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" ${ex}/>`;
const tx = (x,y,t,ex='') => `<text x="${f1(x)}" y="${f1(y)}" ${ex}>${t}</text>`;
const arc = (p,a,b,r) => { const s=go(p,a,r), e=go(p,b,r); return `<path d="M${f1(s[0])} ${f1(s[1])} A${r} ${r} 0 0 0 ${f1(e[0])} ${f1(e[1])}"/>`; };   // cung từ hướng a đến hướng b (ngược kim đồng hồ)
const svg = (w,h,lines,texts,label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${label}"><g fill="none" stroke="currentColor" stroke-width="1.6">${lines}</g><g fill="currentColor" font-size="14">${texts}</g></svg>`;
const IT = 'font-style="italic"', MID = 'text-anchor="middle"';

function pieFig(parts, label){
  const C=[105,100], r=88, tint=['#c7d2fe','#fde68a','#a7f3d0','#fecaca','#e9d5ff']; let a=90, out='', t='';
  parts.forEach(([name,p,shown],i) => {
    const b=a-p*3.6, s=go(C,a,r), e=go(C,b,r), m=go(C,(a+b)/2,r*.62);
    out += `<path d="M${C[0]} ${C[1]} L${f1(s[0])} ${f1(s[1])} A${r} ${r} 0 ${p>50?1:0} 1 ${f1(e[0])} ${f1(e[1])} Z" fill="${tint[i]}" stroke="#312e81"/>`;
    t += tx(m[0],m[1]-2,name,MID+' font-size="13"')+tx(m[0],m[1]+14,shown,MID+' font-size="13" font-weight="700"'); a=b;
  });
  return `<svg viewBox="0 0 210 200" width="210" style="max-width:100%;height:auto" role="img" aria-label="${label}"><g stroke-width="1.4">${out}</g><g fill="#1e1b4b">${t}</g></svg>`;
}
function lineFig(xs, ys, step, max, label){
  const x0=40, y0=170, w=46, k=140/max, X=i=>x0+28+i*w, Y=v=>y0-v*k, W=x0+28+(xs.length-1)*w+28; let g='', t='';
  for(let v=0; v<=max; v+=step){ g+=ln([x0,Y(v)],[W,Y(v)],'stroke-width="1" opacity="'+(v?'.28':'1')+'"'); t+=tx(x0-8,Y(v)+4,v,'text-anchor="end" font-size="12"'); }
  g += ln([x0,Y(max)-8],[x0,y0]) + `<polyline points="${ys.map((v,i)=>f1(X(i))+','+f1(Y(v))).join(' ')}" stroke="#4f46e5" stroke-width="2.4"/>`;
  ys.forEach((v,i)=>{ g+=`<circle cx="${f1(X(i))}" cy="${f1(Y(v))}" r="4" fill="#4f46e5" stroke="none"/>`; t+=tx(X(i),y0+18,xs[i],MID+' font-size="12"'); });
  return svg(W+6,196,g,t,label);
}
const zigzag = (() => {   // Ax // By, đường gấp khúc A-C-D-B
  const A=[40,22], C=go(A,-25,165), D=go(C,-145,115), B=go(D,-15,140);
  return svg(280,215, ln(A,[262,22])+ln(A,C)+ln(C,D)+ln(D,B)+ln(B,[50,B[1]])+arc(A,-25,0,30)+arc(C,155,215,18)+arc(D,-15,35,20)+arc(B,165,180,46),
    tx(26,20,'A',IT)+tx(266,27,'x',IT)+tx(C[0]+8,C[1]+5,'C',IT)+tx(D[0]-18,D[1]+5,'D',IT)+tx(B[0]+7,B[1]+5,'B',IT)+tx(38,B[1]+5,'y',IT)
    +tx(86,36,'25°','font-size="12"')+tx(C[0]-46,C[1]+5,'60°','font-size="12"')+tx(D[0]+25,D[1]-1,'50°','font-size="12"')+tx(B[0]-66,B[1]-3,'?','font-size="13" font-weight="700"'), 'Zigzag line between two parallel rays');
})();
const bisFig = (() => {   // AD // BC, FE là phân giác góc GFC, góc EFC = 65°
  const F=[130,130], h=105, G=[F[0]-h/Math.tan(rad(50)),25], E=[F[0]+h/Math.tan(rad(65)),25];
  return svg(290,155, ln([14,25],[262,25])+ln([14,130],[262,130])+ln(F,G)+ln(F,E,'stroke="#4f46e5" stroke-width="2.2"')+arc(F,0,65,24)+arc(F,65,130,29)+arc(G,-50,0,20),
    tx(2,20,'A',IT)+tx(266,20,'D',IT)+tx(2,146,'B',IT)+tx(266,146,'C',IT)+tx(G[0]-6,17,'G',IT)+tx(E[0]-3,17,'E',IT)+tx(F[0]-4,148,'F',IT)+tx(F[0]+29,F[1]-10,'65°','font-size="12"')+tx(G[0]+23,G[1]+17,'?','font-size="13" font-weight="700"'), 'AD parallel to BC, FE bisects angle GFC');
})();
const squareFig = (() => {
  const A=[30,180], B=[190,180], C=[190,20], D=[30,20], E=[110,180-80*Math.sqrt(3)];
  return svg(220,205, `<rect x="30" y="20" width="160" height="160"/>`+ln(A,E)+ln(B,E)+ln(C,E)+ln(D,E),
    tx(14,194,'A',IT)+tx(196,194,'B',IT)+tx(196,20,'C',IT)+tx(12,20,'D',IT)+tx(105,E[1]+20,'E',IT), 'Square ABCD with equilateral triangle ABE inside');
})();
const bowFig = (() => {   // AB // CD, AD cắt BC tại O
  const A=[40,24], B=[250,24], w=210, h1=w/(1/Math.tan(rad(40))+1/Math.tan(rad(65))), O=[A[0]+h1/Math.tan(rad(40)),24+h1], k=.55;
  const D=[O[0]+(O[0]-A[0])*k,O[1]+(O[1]-A[1])*k], C=[O[0]+(O[0]-B[0])*k,O[1]+(O[1]-B[1])*k];
  return svg(300,D[1]+24, ln(A,B)+ln(C,D)+ln(A,D)+ln(B,C)+arc(A,-40,0,28)+arc(C,0,65,20),
    tx(24,24,'A',IT)+tx(256,24,'B',IT)+tx(C[0]-15,C[1]+12,'C',IT)+tx(D[0]+6,D[1]+12,'D',IT)+tx(O[0]+12,O[1]+5,'O',IT)+tx(74,42,'40°','font-size="12"')+tx(C[0]+24,C[1]-8,'65°','font-size="12"'), 'AB parallel to CD, AD and BC meet at O');
})();

const ampFig = (() => {   // Ax // By cùng chiều, M nằm giữa, góc xAM = 38°, góc AMB = 95°
  const A=[50,25], M=[120,25+70*Math.tan(rad(38))], By=155, B=[M[0]-(By-M[1])/Math.tan(rad(57)),By];
  return svg(260,180, ln(A,[230,25])+ln(B,[230,By])+ln(A,M)+ln(M,B)+arc(A,-38,0,26)+arc(M,142,237,14)+arc(B,0,57,22),
    tx(34,24,'A',IT)+tx(236,30,'x',IT)+tx(B[0]-17,By+5,'B',IT)+tx(236,By+5,'y',IT)+tx(M[0]+8,M[1]+5,'M',IT)+tx(80,42,'38°','font-size="12"')+tx(M[0]-42,M[1]+7,'95°','font-size="12"')+tx(B[0]+27,By-8,'?','font-size="13" font-weight="700"'), 'Point M between two parallel rays Ax and By');
})();

/* Đề 4: dựng song song với cấu trúc đề luyện vòng trường trên onthionline.vn (12 trắc nghiệm, 10 điền số, 8 câu nâng cao); câu hỏi và số liệu tự soạn.
 * Giữ nguyên thứ tự câu: vòng 1 = câu 1–10, vòng 2 = câu 11–20, vòng 3 = câu 21–30. */
const T4 = [
/* ----- Phần 1: trắc nghiệm ----- */
[1,'mc',R`Which of the following numbers is a rational number but not an integer?`,'C',1,R`$\sqrt{36}=6$ và $-\dfrac{12}4=-3$ là số nguyên; $\sqrt5$ là số vô tỉ.
$\dfrac{-7}6$ là phân số tối giản có mẫu khác $1$ nên là số hữu tỉ nhưng không là số nguyên.`,[R`$\sqrt{36}$`,R`$-\dfrac{12}{4}$`,R`$\dfrac{-7}{6}$`,R`$\sqrt5$`]],
[1,'mc',R`The opposite number of $-\left(-\dfrac47\right)$ is:`,'B',1,R`$-\left(-\dfrac47\right)=\dfrac47$. Số đối của $\dfrac47$ là $-\dfrac47$.`,[R`$\dfrac47$`,R`$-\dfrac47$`,R`$\dfrac74$`,R`$-\dfrac74$`]],
[1,'mc',R`Which of the following numbers is the greatest?`,'D',1,R`$-\dfrac56=-0.8(3)$; $-\dfrac79=-0.(7)$; $-\dfrac34=-0.75$.
$-0.8(3)<-0.8<-0.(7)<-0.75$ nên $-\dfrac34$ lớn nhất.`,[R`$-\dfrac56$`,R`$-0.8$`,R`$-\dfrac79$`,R`$-\dfrac34$`]],
[1,'mc',R`The value of $\left(-\dfrac34\right)^3$ is:`,'C',3,R`$\left(-\dfrac34\right)^3=\dfrac{(-3)^3}{4^3}=-\dfrac{27}{64}$.`,[R`$-\dfrac{9}{12}$`,R`$\dfrac{27}{64}$`,R`$-\dfrac{27}{64}$`,R`$-\dfrac{9}{64}$`]],
[1,'mc',R`The value of $\sqrt{0.0169}$ is:`,'B',6,R`$0.13^2=0.0169$ và $0.13>0$ nên $\sqrt{0.0169}=0.13$.`,[R`$1.3$`,R`$0.13$`,R`$0.013$`,R`$-0.13$`]],
[1,'mc',R`Which of the following numbers is irrational?`,'A',6,R`$19$ không là số chính phương nên $\sqrt{19}$ là số vô tỉ, do đó $-\sqrt{19}$ cũng là số vô tỉ.
$\sqrt{64}=8$, $0.(45)$ và $\dfrac{22}7$ đều là số hữu tỉ.`,[R`$-\sqrt{19}$`,R`$\sqrt{64}$`,R`$0.(45)$`,R`$\dfrac{22}{7}$`]],
[1,'mc',R`The value of $-|-6.3|$ is:`,'A',7,R`$|-6.3|=6.3$ nên $-|-6.3|=-6.3$.`,[R`$-6.3$`,R`$6.3$`,R`$0$`,R`$\pm6.3$`]],
[1,'mc',R`Lines $AB$ and $CD$ intersect at $O$ and $\widehat{AOC}=68^\circ$. What is the measure of $\widehat{BOD}$?`,'D',8,R`$\widehat{BOD}$ và $\widehat{AOC}$ là hai góc đối đỉnh nên $\widehat{BOD}=\widehat{AOC}=68^\circ$.`,[R`$22^\circ$`,R`$112^\circ$`,R`$136^\circ$`,R`$68^\circ$`]],
[1,'mc',R`Find $x$, given that $x-\dfrac23=-\dfrac14$.`,'B',4,R`Chuyển vế: $x=-\dfrac14+\dfrac23=-\dfrac3{12}+\dfrac8{12}=\dfrac5{12}$.`,[R`$-\dfrac{11}{12}$`,R`$\dfrac{5}{12}$`,R`$\dfrac{11}{12}$`,R`$-\dfrac{5}{12}$`]],
[1,'mc',R`Round $47.6853$ to the nearest hundredth.`,'C',5,R`Chữ số hàng phần nghìn là $5$ nên chữ số hàng phần trăm tăng thêm $1$: $47.6853\approx47.69$.`,[R`$47.68$`,R`$47.7$`,R`$47.69$`,R`$47.685$`]],
[1,'mc',R`$\widehat{xOy}$ and $\widehat{yOz}$ are adjacent supplementary angles and $\widehat{xOy}$ is five times $\widehat{yOz}$. What is the measure of $\widehat{yOz}$?`,'A',8,R`$\widehat{xOy}+\widehat{yOz}=180^\circ$ và $\widehat{xOy}=5\cdot\widehat{yOz}$ nên $6\cdot\widehat{yOz}=180^\circ$.
$\widehat{yOz}=30^\circ$.`,[R`$30^\circ$`,R`$36^\circ$`,R`$45^\circ$`,R`$150^\circ$`]],
[1,'mc',R`Line $c$ cuts two parallel lines $a$ and $b$ at $A$ and $B$. $\widehat{A_1}=47^\circ$, $\widehat{B_1}$ and $\widehat{A_1}$ are alternate interior angles, and $\widehat{B_2}$ is adjacent and supplementary to $\widehat{B_1}$. What is the measure of $\widehat{B_2}$?`,'C',10,R`$a\parallel b$ nên $\widehat{B_1}=\widehat{A_1}=47^\circ$ (hai góc so le trong).
$\widehat{B_2}=180^\circ-47^\circ=133^\circ$ (hai góc kề bù).`,[R`$47^\circ$`,R`$43^\circ$`,R`$133^\circ$`,R`$143^\circ$`]],
/* ----- Phần 2: điền số ----- */
[1,'fill',R`Find the value of $-\dfrac56+\dfrac73$. Write your answer as a decimal.`,'1.5',2,R`$-\dfrac56+\dfrac73=-\dfrac56+\dfrac{14}6=\dfrac96=1.5$.`],
[1,'fill',R`Find the value of $\sqrt{225}-\sqrt{121}$.`,'4',6,R`$\sqrt{225}=15$ và $\sqrt{121}=11$ nên kết quả là $15-11=4$.`],
[1,'fill',R`Find $x$ if $x+1.8=-0.7$.`,'-2.5',4,R`Chuyển vế: $x=-0.7-1.8=-2.5$.`],
[1,'fill',R`$Ot$ is the bisector of $\widehat{xOy}$, $Oz$ is the bisector of $\widehat{xOt}$ and $\widehat{xOz}=17^\circ$. Find $\widehat{xOy}$ in degrees.`,'68',8,R`$Oz$ là tia phân giác của $\widehat{xOt}$ nên $\widehat{xOt}=2\cdot17^\circ=34^\circ$.
$Ot$ là tia phân giác của $\widehat{xOy}$ nên $\widehat{xOy}=2\cdot34^\circ=68^\circ$.`],
[1,'fill',R`Find the value of $\left(-\dfrac12\right)^4\cdot(-48)$.`,'-3',3,R`$\left(-\dfrac12\right)^4=\dfrac1{16}$ (luỹ thừa bậc chẵn của số âm là số dương).
$\dfrac1{16}\cdot(-48)=-3$.`],
[1,'fill',R`$x$ is a negative number and $|x|+1.5=6$. Find $x$.`,'-4.5',7,R`$|x|=6-1.5=4.5$ nên $x=4.5$ hoặc $x=-4.5$.
Vì $x<0$ nên $x=-4.5$.`],
[1,'fill',R`Find $x$ if $-\dfrac47x=2.8$. Write your answer as a decimal.`,'-4.9',2,R`$x=2.8:\left(-\dfrac47\right)=2.8\cdot\left(-\dfrac74\right)=-4.9$.`],
[1,'fill',R`Find the value of $\left(\dfrac23-\dfrac56\right):\left(-\dfrac1{12}\right)$.`,'2',4,R`Tính trong ngoặc trước: $\dfrac23-\dfrac56=\dfrac46-\dfrac56=-\dfrac16$.
$-\dfrac16:\left(-\dfrac1{12}\right)=\dfrac16\cdot12=2$.`],
[1,'fill',R`How many integers $x$ satisfy $1<|x|\le4$?`,'6',7,R`$|x|$ là số tự nhiên nên $|x|\in\{2,3,4\}$.
Mỗi giá trị cho hai số nguyên đối nhau: $\pm2,\pm3,\pm4$. Có $6$ số.`],
[1,'fill',R`Lines $m$ and $n$ are parallel. Line $d$ cuts $m$ at $A$ and $n$ at $B$. Two alternate interior angles, one at $A$ and one at $B$, measure $(4x-17)^\circ$ and $(2x+25)^\circ$. Find $x$.`,'21',10,R`$m\parallel n$ nên hai góc so le trong bằng nhau: $4x-17=2x+25$.
Chuyển vế: $2x=42$, $x=21$.`],
/* ----- Phần 3: nâng cao ----- */
[1,'fill',R`A shop has $240$ kg of rice. On Monday it sells $\dfrac38$ of the rice. On Tuesday it sells $\dfrac25$ of the remaining rice. How many kilograms of rice are left?`,'90',2,R`Sau thứ Hai còn $1-\dfrac38=\dfrac58$ số gạo: $240\cdot\dfrac58=150$ (kg).
Sau thứ Ba còn $1-\dfrac25=\dfrac35$ số gạo đó: $150\cdot\dfrac35=90$ (kg).`],
[1,'fill',R`Find the value of $\dfrac3{2\cdot5}+\dfrac3{5\cdot8}+\dfrac3{8\cdot11}+\cdots+\dfrac3{17\cdot20}$. Write your answer as a decimal.`,'0.45',2,R`$\dfrac3{2\cdot5}=\dfrac{5-2}{2\cdot5}=\dfrac12-\dfrac15$; tương tự $\dfrac3{5\cdot8}=\dfrac15-\dfrac18$; …; $\dfrac3{17\cdot20}=\dfrac1{17}-\dfrac1{20}$.
Cộng lại, các số đối nhau triệt tiêu: $\dfrac12-\dfrac1{20}=\dfrac9{20}=0.45$.`],
[1,'fill',R`Find the sum of all values of $x$ such that $(3x-1)^2=\dfrac{49}4$. Write your answer as a fraction.`,'2/3',3,R`$\dfrac{49}4=\left(\dfrac72\right)^2=\left(-\dfrac72\right)^2$ nên $3x-1=\dfrac72$ hoặc $3x-1=-\dfrac72$.
$3x=\dfrac92$, $x=\dfrac32$; hoặc $3x=-\dfrac52$, $x=-\dfrac56$.
Tổng: $\dfrac32-\dfrac56=\dfrac96-\dfrac56=\dfrac46=\dfrac23$.`],
[1,'mc',R`Which of the following numbers is the greatest?`,'D',3,R`Đưa về cùng số mũ $15$: $5^{30}=(5^2)^{15}=25^{15}$; $3^{45}=(3^3)^{15}=27^{15}$; $2^{75}=(2^5)^{15}=32^{15}$. Vậy $2^{75}$ lớn hơn $3^{45}$ và $5^{30}$.
$4^{36}=(2^2)^{36}=2^{72}<2^{75}$. Số lớn nhất là $2^{75}$.`,[R`$5^{30}$`,R`$3^{45}$`,R`$4^{36}$`,R`$2^{75}$`]],
[1,'fill',R`Find the smallest value of $B=|x+4.5|+|x-2.5|+1$.`,'8',7,R`Trên trục số, $|x+4.5|$ và $|x-2.5|$ là khoảng cách từ điểm $x$ đến các điểm $-4.5$ và $2.5$.
Tổng hai khoảng cách nhỏ nhất bằng khoảng cách giữa hai điểm đó: $2.5-(-4.5)=7$, khi $-4.5\le x\le2.5$.
Giá trị nhỏ nhất của $B$ là $7+1=8$.`],
[1,'fill',R`$\widehat{xOy}=104^\circ$. $Ot$ is the bisector of $\widehat{xOy}$ and $Ot'$ is the ray opposite to $Ot$. Find $\widehat{xOt'}$ in degrees.`,'128',8,R`$Ot$ là tia phân giác nên $\widehat{xOt}=104^\circ:2=52^\circ$.
$\widehat{xOt'}$ kề bù với $\widehat{xOt}$: $\widehat{xOt'}=180^\circ-52^\circ=128^\circ$.`],
[1,'mc',R`Find $x$, given that $2^{x+3}-2^x=224$.`,'B',3,R`$2^{x+3}-2^x=2^x\cdot(2^3-1)=2^x\cdot7$.
$2^x\cdot7=224$ nên $2^x=32=2^5$. Vậy $x=5$.`,[R`$4$`,R`$5$`,R`$6$`,R`$32$`]],
[1,'fill',R`In the figure, $Ax\parallel By$, point $M$ lies between the two lines, $\widehat{xAM}=38^\circ$ and $\widehat{AMB}=95^\circ$. Find $\widehat{yBM}$ in degrees.`,'57',10,R`Qua $M$ kẻ đường thẳng song song với $Ax$ (cũng song song với $By$), lấy trên đó tia $Mz$ ngược hướng với $Ax$.
$\widehat{AMz}=\widehat{xAM}=38^\circ$ (hai góc so le trong), nên $\widehat{zMB}=95^\circ-38^\circ=57^\circ$.
$\widehat{yBM}=\widehat{zMB}=57^\circ$ (hai góc so le trong).`,null,ampFig],
];

/* Đề 7 (trước ngày 30/12/2026 là Đề 4) */
const D7 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which of the following numbers is not equal to $0.75$?`,'D',5,R`$\dfrac34=0.75$ và $-\left(\dfrac{-6}8\right)=\dfrac68=0.75$.
Còn $0.7(5)=0.7555\ldots$ khác $0.75$.`,[R`$0.75$`,R`$\dfrac34$`,R`$-\left(\dfrac{-6}{8}\right)$`,R`$0.7(5)$`]],
[1,'fill',R`Given $x=-\dfrac12$ and $y=4$. Find the value of $xy-(x+y)$. Write your answer as a fraction.`,'-11/2',2,R`$xy=\left(-\dfrac12\right)\cdot4=-2$ và $x+y=-\dfrac12+4=\dfrac72$.
$xy-(x+y)=-2-\dfrac72=-\dfrac{11}2$.`],
[1,'fill',R`On a number line, point $A$ represents $-\dfrac34$ and point $B$ represents $\dfrac54$. Which number does the midpoint $M$ of $AB$ represent? Write your answer as a fraction.`,'1/4',1,R`Độ dài $AB=\dfrac54-\left(-\dfrac34\right)=2$ (đơn vị), nên $AM=1$.
$M$ nằm bên phải $A$ và cách $A$ một đơn vị: $-\dfrac34+1=\dfrac14$.`],
[1,'mc',R`Which of the following numbers is negative?`,'A',3,R`Luỹ thừa bậc chẵn của số âm là số dương, bậc lẻ là số âm.
$(-4)^{2026}>0$ nên $-(-4)^{2026}<0$.
Các số còn lại đều dương: $(-3)^{2025}<0$ nên $-(-3)^{2025}>0$; $(-2)^{2026}>0$; $(-5)^{2025}\cdot(-2)^3$ là tích của hai số âm.`,[R`$-(-4)^{2026}$`,R`$-(-3)^{2025}$`,R`$(-2)^{2026}$`,R`$(-5)^{2025}\cdot(-2)^3$`]],
[1,'fill',R`Two lines intersect at $O$. The sum of three of the four angles formed is $290^\circ$. Find the measure of each acute angle in degrees.`,'70',8,R`Bốn góc quanh điểm $O$ có tổng $360^\circ$, nên góc thứ tư bằng $360^\circ-290^\circ=70^\circ$.
Đó là góc nhọn; góc đối đỉnh với nó cũng bằng $70^\circ$.`],
[1,'fill',R`What is the $100$th digit after the decimal point of $0.(36)$?`,'6',5,R`$0.(36)=0.363636\ldots$: các chữ số ở vị trí lẻ là $3$, ở vị trí chẵn là $6$.
$100$ là số chẵn nên chữ số cần tìm là $6$.`],
[1,'fill',R`Find the value of $\sqrt{\sqrt{81}+7}$.`,'4',6,R`$\sqrt{81}=9$ nên biểu thức bằng $\sqrt{9+7}=\sqrt{16}=4$.`],
[1,'mc',R`If $|x|=-x$, what can you say about $x$?`,'B',7,R`$|x|\ge0$ nên $-x\ge0$, tức là $x\le0$.
Ngược lại, nếu $x\le0$ thì $|x|=-x$ (đúng cả khi $x=0$).`,[R`$x$ is positive.`,R`$x$ is negative or zero.`,R`$x$ must be zero.`,R`$x$ can be any number.`]],
[1,'mc',R`In a triangle, one angle is equal to the sum of the other two angles. What kind of triangle is it?`,'C',12,R`Gọi góc đó là $\widehat A$: $\widehat A=\widehat B+\widehat C$.
Mà $\widehat A+\widehat B+\widehat C=180^\circ$ nên $2\widehat A=180^\circ$, $\widehat A=90^\circ$. Tam giác đó là tam giác vuông.`,[R`An acute triangle`,R`An obtuse triangle`,R`A right triangle`,R`An equilateral triangle`]],
/* ----- mức 2 ----- */
[2,'fill',R`When a number is multiplied by $-\dfrac23$ and then $\dfrac56$ is added, the result is $\dfrac12$. Find the number. Write your answer as a fraction.`,'1/2',4,R`Gọi số cần tìm là $x$: $-\dfrac23x+\dfrac56=\dfrac12$.
Chuyển vế: $-\dfrac23x=\dfrac12-\dfrac56=-\dfrac13$.
$x=-\dfrac13:\left(-\dfrac23\right)=\dfrac12$.`],
[2,'fill',R`How many three-digit numbers of the form $\overline{aba}$ are divisible by $9$?`,'10','Toán 6. Dấu hiệu chia hết cho 9',R`Số có dạng $\overline{aba}$, chia hết cho $9$ khi $2a+b$ chia hết cho $9$.
Với mỗi $a$ từ $1$ đến $8$ có đúng một chữ số $b$: $171,252,333,414,585,666,747,828$.
Với $a=9$ có hai số: $909$ và $999$. Tất cả có $8+2=10$ số.`],
[2,'mc',R`How many digits does the number $2^{10}\cdot5^{12}$ have?`,'B',3,R`$2^{10}\cdot5^{12}=(2\cdot5)^{10}\cdot5^2=25\cdot10^{10}$.
Số này gồm $25$ và $10$ chữ số $0$ phía sau, nên có $12$ chữ số.`,[R`$10$`,R`$12$`,R`$13$`,R`$22$`]],
[2,'mc',R`How many natural numbers $n$ satisfy $2^{10}<4^n<2^{25}$?`,'C',3,R`$4^n=(2^2)^n=2^{2n}$ nên $10<2n<25$.
$2n$ là số chẵn: $12,14,16,18,20,22,24$, tức $n\in\{6,7,8,9,10,11,12\}$. Có $7$ số.`,[R`$14$`,R`$8$`,R`$7$`,R`$6$`]],
[2,'fill',R`$|x|=5$, $|y|=2$ and $xy<0$. Find $|x-y|$.`,'7',7,R`$xy<0$ nên $x$ và $y$ trái dấu: $x=5$, $y=-2$ hoặc $x=-5$, $y=2$.
$x-y=7$ hoặc $x-y=-7$, nên $|x-y|=7$.`],
[2,'fill',R`The pie chart shows the pets in a shop. There are $12$ more cats than birds. How many fish are there?`,'15',18,R`Số cá chiếm $100\%-35\%-25\%-15\%=25\%$.
Mèo nhiều hơn chim $35\%-15\%=20\%$ tổng số, ứng với $12$ con. Tổng số vật nuôi: $12:20\%=60$ (con).
Số cá: $60\cdot25\%=15$ (con).`,null,pieFig([['Cats',35,'35%'],['Dogs',25,'25%'],['Birds',15,'15%'],['Fish',25,'?']],'Pie chart: cats 35%, dogs 25%, birds 15%, fish unknown')],
[2,'fill',R`$\triangle ABC=\triangle DEF$ with $AB=5$, $BC=x+2$, $CA=9$, $DE=y-1$, $EF=8$ and $FD=z+3$. Find $x+y+z$.`,'18',13,R`Các cạnh tương ứng bằng nhau: $AB=DE$, $BC=EF$, $CA=FD$.
$y-1=5$ nên $y=6$; $x+2=8$ nên $x=6$; $z+3=9$ nên $z=6$.
$x+y+z=18$.`],
[2,'mc',R`Find the value of $\dfrac{1}{1+\dfrac{1}{1+\dfrac{1}{1+\dfrac12}}}$.`,'B',4,R`Tính từ dưới lên: $1+\dfrac12=\dfrac32$; $1+1:\dfrac32=1+\dfrac23=\dfrac53$; $1+1:\dfrac53=1+\dfrac35=\dfrac85$.
Kết quả: $1:\dfrac85=\dfrac58$.`,[R`$\dfrac35$`,R`$\dfrac58$`,R`$\dfrac85$`,R`$\dfrac23$`]],
[2,'fill',R`The line graph shows the number of bikes repaired each day. Find the difference between the total for the two busiest days and the total for the two quietest days.`,'32',19,R`Đọc biểu đồ: thứ Hai $24$, thứ Ba $16$, thứ Tư $28$, thứ Năm $12$, thứ Sáu $32$.
Hai ngày nhiều nhất: $32+28=60$. Hai ngày ít nhất: $12+16=28$.
Hiệu: $60-28=32$.`,null,lineFig(['Mon','Tue','Wed','Thu','Fri'],[24,16,28,12,32],4,32,'Line graph of bikes repaired from Monday to Friday')],
/* ----- mức 3 ----- */
[3,'mc',R`An isosceles triangle has an exterior angle of $100^\circ$. Find the sum of all possible values of its vertex angle (the angle between the two equal sides), in degrees.`,'C',16,R`Góc trong kề bù với góc ngoài đó bằng $180^\circ-100^\circ=80^\circ$.
Nếu góc ở đỉnh bằng $80^\circ$: có một giá trị là $80^\circ$.
Nếu góc ở đáy bằng $80^\circ$: góc ở đỉnh bằng $180^\circ-2\cdot80^\circ=20^\circ$.
Tổng: $80^\circ+20^\circ=100^\circ$.`,[R`$20^\circ$`,R`$80^\circ$`,R`$100^\circ$`,R`$160^\circ$`]],
[3,'fill',R`In the figure, $Ax\parallel By$, $\widehat{xAC}=25^\circ$, $\widehat{ACD}=60^\circ$ and $\widehat{CDB}=50^\circ$. Find $\widehat{DBy}$ in degrees.`,'15',10,R`Qua $C$ và $D$ kẻ các đường thẳng song song với $Ax$ (cũng song song với $By$).
Đường thẳng qua $C$ chia góc $ACD$ thành hai phần; phần trên so le trong với $\widehat{xAC}$ nên bằng $25^\circ$, phần dưới bằng $60^\circ-25^\circ=35^\circ$.
Đường thẳng qua $D$ chia góc $CDB$ thành hai phần; phần trên so le trong với góc $35^\circ$, phần dưới bằng $50^\circ-35^\circ=15^\circ$.
$\widehat{DBy}$ so le trong với góc $15^\circ$ đó nên $\widehat{DBy}=15^\circ$.`,null,zigzag],
[3,'mc',R`$x$ is an integer, $|x|\ne5$ and $A=\dfrac{12}{|x|-5}$. What is the difference between the greatest value and the smallest value of $A$?`,'D',7,R`$|x|-5$ là số nguyên khác $0$.
$A$ lớn nhất khi $|x|-5$ là số dương nhỏ nhất, tức $|x|-5=1$ ($x=\pm6$): $A=12$.
$A$ nhỏ nhất khi $|x|-5$ là số âm lớn nhất, tức $|x|-5=-1$ ($x=\pm4$): $A=-12$.
Hiệu: $12-(-12)=24$.`,[R`$0$`,R`$12$`,R`$14.4$`,R`$24$`]],
[3,'mc',R`The four-digit number $\overline{3a7b}$ is divisible by $45$. Find the sum of all possible values of the digit $a$.`,'A','Toán 6. Dấu hiệu chia hết cho 5 và cho 9',R`Chia hết cho $45$ tức là chia hết cho cả $5$ và $9$, nên $b=0$ hoặc $b=5$.
$b=0$: tổng các chữ số $10+a$ chia hết cho $9$ nên $a=8$.
$b=5$: tổng các chữ số $15+a$ chia hết cho $9$ nên $a=3$.
Tổng: $8+3=11$.`,[R`$11$`,R`$8$`,R`$3$`,R`$10$`]],
[3,'fill',R`$8$ workers can finish a job in $9$ hours. After $3$ hours, $2$ workers leave. How many more hours do the other workers need to finish the job? (All workers work at the same rate.)`,'8',2,R`Coi cả công việc là $1$. Mỗi người trong $1$ giờ làm được $\dfrac1{8\cdot9}=\dfrac1{72}$ công việc.
Sau $3$ giờ, $8$ người làm được $\dfrac{24}{72}=\dfrac13$, còn lại $\dfrac23$ công việc.
$6$ người mỗi giờ làm $\dfrac6{72}=\dfrac1{12}$ nên cần $\dfrac23:\dfrac1{12}=8$ (giờ).`],
[3,'fill',R`In the figure, $AD\parallel BC$, $FE$ is the bisector of $\widehat{GFC}$ and $\widehat{EFC}=65^\circ$. Find $\widehat{EGF}$ in degrees.`,'50',10,R`$FE$ là tia phân giác của $\widehat{GFC}$ nên $\widehat{GFC}=2\cdot65^\circ=130^\circ$.
$\widehat{BFG}$ kề bù với $\widehat{GFC}$: $\widehat{BFG}=180^\circ-130^\circ=50^\circ$.
$AD\parallel BC$ nên $\widehat{EGF}=\widehat{BFG}=50^\circ$ (hai góc so le trong).`,null,bisFig],
[3,'fill',R`In quadrilateral $ABCD$, $AB=AD$ and $CB=CD$. $\widehat{ABC}=112^\circ$ and $\widehat{BAD}=62^\circ$. Find $\widehat{BCD}$ in degrees.`,'74',13,R`Xét $\triangle ABC$ và $\triangle ADC$: $AB=AD$, $CB=CD$, $AC$ là cạnh chung. Vậy $\triangle ABC=\triangle ADC$ (c.c.c).
Suy ra $\widehat{BAC}=\widehat{DAC}=62^\circ:2=31^\circ$ và $\widehat{ACB}=\widehat{ACD}$.
$\widehat{ACB}=180^\circ-112^\circ-31^\circ=37^\circ$, nên $\widehat{BCD}=2\cdot37^\circ=74^\circ$.`],
[3,'fill',R`A pie chart has four sectors $A$, $B$, $C$ and $D$. Sectors $A$, $B$ and $C$ show $35\%$, $20\%$ and $40\%$ of the students. Sector $D$ shows $8$ students. How many students are there altogether?`,'160',18,R`Hình quạt $D$ biểu diễn $100\%-35\%-20\%-40\%=5\%$ số học sinh.
Số học sinh: $8:5\%=8\cdot20=160$.`],
[3,'fill',R`Find the value of $\sqrt{1+3+5+\cdots+99}$ (the sum of all odd numbers from $1$ to $99$).`,'50',6,R`Từ $1$ đến $99$ có $(99-1):2+1=50$ số lẻ.
Tổng: $(1+99)\cdot50:2=2500=50^2$.
Vậy $\sqrt{2500}=50$.`],
/* ----- mức 4 ----- */
[4,'fill',R`Find the remainder when $A=1+2+2^2+2^3+\cdots+2^{99}$ is divided by $7$.`,'1',3,R`$A$ có $100$ số hạng. Giữ lại số $1$, nhóm $99$ số hạng còn lại thành $33$ nhóm, mỗi nhóm $3$ số hạng:
$A=1+(2+2^2+2^3)+(2^4+2^5+2^6)+\cdots+(2^{97}+2^{98}+2^{99})$.
$A=1+2\cdot(1+2+2^2)+2^4\cdot(1+2+2^2)+\cdots+2^{97}\cdot(1+2+2^2)$.
Vì $1+2+2^2=7$ nên mỗi nhóm chia hết cho $7$. Vậy $A$ chia cho $7$ dư $1$.`],
[4,'fill',R`Point $E$ lies inside square $ABCD$ and $\triangle ABE$ is equilateral. Find $\widehat{CED}$ in degrees.`,'150',16,R`$\widehat{DAE}=90^\circ-60^\circ=30^\circ$ và $AD=AB=AE$ nên tam giác $ADE$ cân tại $A$: $\widehat{AED}=(180^\circ-30^\circ):2=75^\circ$.
Tương tự, tam giác $BCE$ cân tại $B$ và $\widehat{BEC}=75^\circ$.
Bốn góc quanh điểm $E$ có tổng $360^\circ$: $\widehat{CED}=360^\circ-60^\circ-75^\circ-75^\circ=150^\circ$.`,null,squareFig],
[4,'fill',R`Find the value of $\left(1-\dfrac1{2^2}\right)\cdot\left(1-\dfrac1{3^2}\right)\cdot\left(1-\dfrac1{4^2}\right)\cdot\ldots\cdot\left(1-\dfrac1{10^2}\right)$. Write your answer as a fraction.`,'11/20',2,R`Tính từng thừa số: $\dfrac34=\dfrac{1\cdot3}{2\cdot2}$; $\dfrac89=\dfrac{2\cdot4}{3\cdot3}$; $\dfrac{15}{16}=\dfrac{3\cdot5}{4\cdot4}$; …; $\dfrac{99}{100}=\dfrac{9\cdot11}{10\cdot10}$.
Tách thành hai tích: $\left(\dfrac12\cdot\dfrac23\cdot\dfrac34\cdots\dfrac9{10}\right)\cdot\left(\dfrac32\cdot\dfrac43\cdot\dfrac54\cdots\dfrac{11}{10}\right)$.
Rút gọn từng tích: $\dfrac1{10}\cdot\dfrac{11}2=\dfrac{11}{20}$.`],
];

const D5 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which of the following is a pair of opposite numbers?`,'B',1,R`$0.4=\dfrac25$ là số đối của $-\dfrac25$.
Các cặp khác: $\dfrac23$ và $\dfrac32$ cùng dương; $-\dfrac12=-0.5$ là cùng một số; $\dfrac14=0.25$ và $-0.4$ cách $0$ không bằng nhau.`,[R`$\dfrac23$ and $\dfrac32$`,R`$-\dfrac25$ and $0.4$`,R`$-\dfrac12$ and $-0.5$`,R`$\dfrac14$ and $-0.4$`]],
[1,'fill',R`The sum of a number and $-\dfrac34$ is the opposite of $\dfrac12$. Find the number. Write your answer as a fraction.`,'1/4',4,R`Gọi số cần tìm là $x$: $x+\left(-\dfrac34\right)=-\dfrac12$.
Chuyển vế: $x=-\dfrac12+\dfrac34=\dfrac14$.`],
[1,'mc',R`Which of the following is NOT the square of a natural number?`,'D',3,R`$2^4\cdot3^2=(2^2\cdot3)^2$; $5^6=(5^3)^2$; $4^3=64=8^2$.
$2^5\cdot3^2=288$, mà $16^2=256<288<289=17^2$ nên $288$ không là số chính phương.`,[R`$2^4\cdot3^2$`,R`$5^6$`,R`$4^3$`,R`$2^5\cdot3^2$`]],
[1,'fill',R`Find the value of $\sqrt{12^2+5^2}$.`,'13',6,R`Tính trong căn trước: $12^2+5^2=144+25=169$.
$\sqrt{169}=13$. Chú ý: không được tách thành $12+5$.`],
[1,'mc',R`An infinite non-repeating decimal represents:`,'C',6,R`Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn.
Số hữu tỉ (kể cả số nguyên, phân số) viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.`,[R`an integer.`,R`a rational number.`,R`an irrational number.`,R`a fraction.`]],
[1,'fill',R`Find the value of $|3-\pi|+|4-\pi|$.`,'1',7,R`$\pi=3.14\ldots$ nên $3-\pi<0$ và $4-\pi>0$.
$|3-\pi|=\pi-3$ và $|4-\pi|=4-\pi$. Tổng: $\pi-3+4-\pi=1$.`],
[1,'fill',R`In a right triangle, one acute angle is $5$ times the other. Find the larger acute angle in degrees.`,'75',12,R`Hai góc nhọn của tam giác vuông có tổng $90^\circ$. Gọi góc nhỏ là $x$: $x+5x=90^\circ$ nên $x=15^\circ$.
Góc nhọn lớn: $5\cdot15^\circ=75^\circ$.`],
[1,'mc',R`Which chart is the most suitable for showing the change in the temperature of a city over $12$ months?`,'A',19,R`Biểu đồ đoạn thẳng biểu diễn sự thay đổi của một đại lượng theo thời gian.
Biểu đồ hình quạt tròn dùng để so sánh các phần trong toàn bộ dữ liệu.`,[R`A line graph`,R`A pie chart`,R`A list of city names`,R`A number line`]],
[1,'fill',R`How many integers lie between $-\pi$ and $\sqrt5$?`,'6',7,R`$-\pi=-3.14\ldots$ và $\sqrt5=2.23\ldots$ (vì $2^2<5<3^2$).
Các số nguyên nằm giữa: $-3,-2,-1,0,1,2$. Có $6$ số.`],
/* ----- mức 2 ----- */
[2,'fill',R`Given $x+y=\dfrac14$, $y+z=\dfrac32$ and $z+x=-\dfrac14$. Find the value of $x+y+z$. Write your answer as a fraction.`,'3/4',2,R`Cộng ba đẳng thức, mỗi số $x,y,z$ xuất hiện hai lần:
$2\cdot(x+y+z)=\dfrac14+\dfrac32+\left(-\dfrac14\right)=\dfrac32$.
$x+y+z=\dfrac32:2=\dfrac34$.`],
[2,'mc',R`In a plane, four distinct lines satisfy $a\perp b$, $b\perp c$ and $c\perp d$. Which statement is correct?`,'B',10,R`$a\perp b$ và $c\perp b$ nên $a\parallel c$.
$d\perp c$ mà $a\parallel c$ nên $d\perp a$.`,[R`$a\parallel d$`,R`$a\perp d$`,R`$b\perp d$`,R`$a\perp c$`]],
[2,'mc',R`Find the units digit of $2^{2026}+3^{2026}$.`,'A',3,R`Chữ số tận cùng của $2^n$ lặp lại theo nhóm $4$: $2,4,8,6$; của $3^n$: $3,9,7,1$.
$2026=4\cdot506+2$ nên $2^{2026}$ tận cùng là $4$, $3^{2026}$ tận cùng là $9$.
$4+9=13$ nên tổng có chữ số tận cùng là $3$.`,[R`$3$`,R`$5$`,R`$7$`,R`$9$`]],
[2,'fill',R`Find the value of $0.(1)+0.(2)+0.(3)+\cdots+0.(8)$.`,'4',5,R`$1:9=0.111\ldots$ nên $0.(1)=\dfrac19$, $0.(2)=\dfrac29$, …, $0.(8)=\dfrac89$.
Tổng: $\dfrac{1+2+\cdots+8}9=\dfrac{36}9=4$.`],
[2,'fill',R`A taxi charges $12$ thousand dong for the first kilometre and $9.5$ thousand dong for each kilometre after that. Hoa pays $59.5$ thousand dong. How many kilometres does she travel?`,'6',4,R`Gọi $x$ là số ki-lô-mét đi sau ki-lô-mét đầu tiên: $12+9.5x=59.5$.
$9.5x=59.5-12=47.5$ nên $x=5$.
Quãng đường: $1+5=6$ (km).`],
[2,'fill',R`A whole number becomes $3500$ when it is rounded to the nearest hundred. Find the difference between the greatest and the smallest such numbers.`,'99',5,R`Số nhỏ nhất làm tròn lên thành $3500$ là $3450$ (chữ số hàng chục là $5$).
Số lớn nhất làm tròn xuống thành $3500$ là $3549$ (chữ số hàng chục là $4$).
Hiệu: $3549-3450=99$.`],
[2,'fill',R`$(0.001)^5$ is written as a decimal. How many zeros are there between the decimal point and the first non-zero digit?`,'14',3,R`$0.001=\dfrac1{10^3}$ nên $(0.001)^5=\dfrac1{(10^3)^5}=\dfrac1{10^{15}}$.
Số này có $15$ chữ số sau dấu phẩy thập phân, chữ số cuối là $1$, nên có $14$ chữ số $0$ đứng trước nó.`],
[2,'fill',R`$ABCD$ is a quadrilateral with $\triangle ABC=\triangle CDA$. $AB=6$ cm, $BC=9$ cm and $AC=7$ cm. Find the perimeter of $ABCD$ in cm.`,'30',13,R`Các cạnh tương ứng: $AB=CD=6$ cm, $BC=DA=9$ cm. ($AC$ là đường chéo, không tính vào chu vi.)
Chu vi: $6+9+6+9=30$ (cm).`],
[2,'mc',R`The exterior angles at $A$ and $B$ of $\triangle ABC$ are $125^\circ$ and $140^\circ$. Find the exterior angle at $C$ in degrees.`,'D',12,R`$\widehat A=180^\circ-125^\circ=55^\circ$, $\widehat B=180^\circ-140^\circ=40^\circ$.
Góc ngoài tại $C$ bằng tổng hai góc trong không kề với nó: $55^\circ+40^\circ=95^\circ$.`,[R`$85^\circ$`,R`$105^\circ$`,R`$55^\circ$`,R`$95^\circ$`]],
/* ----- mức 3 ----- */
[3,'fill',R`A pie chart shows that $20\%$ of the $100$ members of a sports centre play chess. Then $25$ new members join and all of them play chess. What percentage of the members play chess now?`,'36',18,R`Lúc đầu có $100\cdot20\%=20$ người chơi cờ.
Sau đó có $20+25=45$ người chơi cờ trong tổng số $100+25=125$ người.
Tỉ lệ: $\dfrac{45}{125}\cdot100\%=36\%$.`],
[3,'mc',R`Given $-1<x<0$. Which of the following numbers is the greatest?`,'B',7,R`$x$ và $x^3$ là số âm; $x^2$ và $-x$ là số dương, nên chỉ cần so sánh $x^2$ với $-x$.
$-x=|x|$ và $x^2=|x|\cdot|x|$. Vì $0<|x|<1$ nên $|x|\cdot|x|<|x|$, tức là $x^2<-x$.
Vậy $-x$ lớn nhất. Chẳng hạn $x=-\dfrac12$: $x^2=\dfrac14$, $-x=\dfrac12$.`,[R`$x^2$`,R`$-x$`,R`$x^3$`,R`$x$`]],
[3,'fill',R`How many pairs of integers $(x,y)$ satisfy $|x|+|y|=3$?`,'12',7,R`$|x|=0$, $|y|=3$: $y=\pm3$, có $2$ cặp.
$|x|=1$, $|y|=2$: có $2\cdot2=4$ cặp. $|x|=2$, $|y|=1$: có $4$ cặp.
$|x|=3$, $|y|=0$: có $2$ cặp. Tất cả: $2+4+4+2=12$ cặp.`],
[3,'mc',R`How many natural numbers $x$ satisfy $|x-6|=6-x$?`,'C',7,R`$|x-6|=6-x=-(x-6)$ xảy ra khi $x-6\le0$, tức là $x\le6$.
Các số tự nhiên: $0,1,2,3,4,5,6$. Có $7$ số.`,[R`$5$`,R`$6$`,R`$7$`,R`Infinitely many`]],
[3,'fill',R`How many positive divisors of $144$ are perfect squares?`,'6','Toán 6. Ước số; phân tích ra thừa số nguyên tố',R`$144=2^4\cdot3^2$. Ước là số chính phương thì số mũ của $2$ là $0,2,4$ và số mũ của $3$ là $0,2$.
Các ước đó: $1,4,16,9,36,144$. Có $6$ ước.`],
[3,'fill',R`Rays $Ax$ and $By$ are parallel and point in the same direction, and $\widehat{ABy}=40^\circ$. The bisector of $\widehat{xAB}$ meets $By$ at $I$. Find $\widehat{AIB}$ in degrees.`,'70',10,R`Vẽ tia $Ax'$ là tia đối của tia $Ax$. $Ax\parallel By$ nên $\widehat{x'AB}=\widehat{ABy}=40^\circ$ (hai góc so le trong).
$\widehat{xAB}=180^\circ-40^\circ=140^\circ$ (kề bù), nên $\widehat{xAI}=140^\circ:2=70^\circ$.
$\widehat{AIB}=\widehat{xAI}=70^\circ$ (hai góc so le trong).`],
[3,'fill',R`$\triangle ABC$ has a right angle at $A$ and $\triangle MNP$ has a right angle at $M$. Given $BC=NP$, $AB=MN$, $AC=2.4$ cm and $MP=(3x-0.6)$ cm. Find $x$.`,'1',15,R`Hai tam giác vuông $ABC$ và $MNP$ có $BC=NP$, $AB=MN$ nên $\triangle ABC=\triangle MNP$ (cạnh huyền – cạnh góc vuông).
Suy ra $MP=AC$: $3x-0.6=2.4$.
$3x=3$, $x=1$.`],
[3,'mc',R`$\triangle ABC$ has a right angle at $A$ and $AB=AC$. $\triangle BCD$ is equilateral, and $A$ and $D$ lie on opposite sides of $BC$. Find $\widehat{ABD}$ in degrees.`,'C',16,R`Tam giác $ABC$ vuông cân tại $A$ nên $\widehat{ABC}=45^\circ$.
Tam giác $BCD$ đều nên $\widehat{CBD}=60^\circ$.
$A$ và $D$ nằm khác phía đối với $BC$ nên $\widehat{ABD}=45^\circ+60^\circ=105^\circ$.`,[R`$15^\circ$`,R`$75^\circ$`,R`$105^\circ$`,R`$120^\circ$`]],
[3,'fill',R`Find the smallest positive multiple $n$ of $10$ such that $\dfrac n{48}$ can be written as a terminating decimal.`,'30',5,R`$48=2^4\cdot3$. Để $\dfrac n{48}$ viết được thành số thập phân hữu hạn thì sau khi rút gọn, mẫu không còn thừa số $3$, nên $n$ chia hết cho $3$.
$n$ chia hết cho cả $10$ và $3$ nên $n$ nhỏ nhất là BCNN$(10,3)=30$. Thử lại: $\dfrac{30}{48}=0.625$.`],
/* ----- mức 4 ----- */
[4,'fill',R`Find the value of $\dfrac12+\left(\dfrac13+\dfrac23\right)+\left(\dfrac14+\dfrac24+\dfrac34\right)+\cdots+\left(\dfrac1{20}+\dfrac2{20}+\cdots+\dfrac{19}{20}\right)$.`,'95',2,R`Tính từng nhóm: $\dfrac12$; $\dfrac{1+2}3=1=\dfrac22$; $\dfrac{1+2+3}4=\dfrac64=\dfrac32$; …; $\dfrac{1+2+\cdots+19}{20}=\dfrac{190}{20}=\dfrac{19}2$.
Tổng: $\dfrac{1+2+3+\cdots+19}2=\dfrac{190}2=95$.`],
[4,'fill',R`In $\triangle ABC$, $\widehat{BAC}=99^\circ$. Point $D$ lies on side $BC$ such that $DA=DB=AC$. Find $\widehat{ABC}$ in degrees.`,'27',16,R`Đặt $\widehat{ABC}=x$. $DA=DB$ nên tam giác $ABD$ cân tại $D$: $\widehat{BAD}=x$.
$\widehat{ADC}$ là góc ngoài của tam giác $ABD$ nên $\widehat{ADC}=x+x=2x$.
$AD=AC$ nên tam giác $ADC$ cân tại $A$: $\widehat C=\widehat{ADC}=2x$.
Trong tam giác $ABC$: $99^\circ+x+2x=180^\circ$, $3x=81^\circ$, $x=27^\circ$.`],
[4,'fill',R`Find the smallest value of $A=|x-1|+|x-4|+|x-9|$.`,'8',7,R`Trên trục số, $|x-1|$, $|x-4|$, $|x-9|$ là khoảng cách từ điểm $x$ đến các điểm $1$, $4$, $9$.
Tổng khoảng cách từ $x$ đến $1$ và $9$ nhỏ nhất bằng $9-1=8$, khi $x$ nằm giữa $1$ và $9$. Khoảng cách từ $x$ đến $4$ nhỏ nhất bằng $0$, khi $x=4$.
Khi $x=4$ cả hai điều cùng xảy ra: $A=3+0+5=8$.`],
];

/* Đề 6: theo form bộ "10 đề luyện thi Violympic Toán bằng tiếng Anh": 30 câu trắc nghiệm, giữ nguyên thứ tự (1–10 nhận biết, 11–20 thông hiểu, 21–30 vận dụng); lời văn và số liệu tự soạn. */
const T6 = [
/* ----- câu 1–10 ----- */
[1,'mc',R`Given $x<0$, $y>0$ and $z<0$. Which of the following products is positive?`,'C',2,R`$x\cdot y\cdot z$ có hai thừa số âm ($x$ và $z$) và một thừa số dương nên là số dương.
$x\cdot y<0$; $y\cdot z<0$; $-x>0$ và $z<0$ nên $(-x)\cdot z<0$.`,[R`$x\cdot y$`,R`$y\cdot z$`,R`$x\cdot y\cdot z$`,R`$(-x)\cdot z$`]],
[1,'mc',R`Which number lies between $-\dfrac12$ and $-\dfrac13$ on the number line?`,'B',1,R`$-\dfrac12=-0.5$ và $-\dfrac13=-0.(3)$.
$-\dfrac25=-0.4$ và $-0.5<-0.4<-0.(3)$. Còn $-\dfrac35=-0.6$; $-\dfrac14=-0.25$; $-\dfrac23=-0.(6)$ không nằm giữa.`,[R`$-\dfrac35$`,R`$-\dfrac25$`,R`$-\dfrac14$`,R`$-\dfrac23$`]],
[1,'mc',R`Which of the following expressions has no real value?`,'D',6,R`Bình phương của mọi số thực đều không âm nên số âm không có căn bậc hai: $\sqrt{-16}$ không có giá trị thực.
$\sqrt{36}=6$; $\sqrt0=0$; $\sqrt{(-16)^2}=\sqrt{256}=16$.`,[R`$\sqrt{36}$`,R`$\sqrt0$`,R`$\sqrt{(-16)^2}$`,R`$\sqrt{-16}$`]],
[1,'mc',R`Lines $AC$ and $BD$ intersect at $O$. Which angle is vertically opposite to $\widehat{AOD}$?`,'A',8,R`Tia đối của $OA$ là $OC$, tia đối của $OD$ là $OB$.
Góc đối đỉnh của $\widehat{AOD}$ là $\widehat{COB}$, tức $\widehat{BOC}$.`,[R`$\widehat{BOC}$`,R`$\widehat{AOB}$`,R`$\widehat{COD}$`,R`$\widehat{BOD}$`]],
[1,'mc',R`Which of the following is equal to half of $2^{20}$?`,'C',3,R`$2^{20}:2=2^{20-1}=2^{19}$.`,[R`$1^{20}$`,R`$2^{10}$`,R`$2^{19}$`,R`$4^{19}$`]],
[1,'mc',R`In a tally table, each complete group has $5$ marks. A row has $3$ complete groups and $4$ single marks. What frequency does it show?`,'B','Toán 6. Bảng thống kê và biểu đồ',R`Số vạch đếm được: $3\cdot5+4=19$.`,[R`$12$`,R`$19$`,R`$7$`,R`$23$`]],
[1,'mc',R`Which expression is equal to $\dfrac12-\left(\dfrac13-\dfrac14\right)$?`,'A',4,R`Bỏ dấu ngoặc có dấu "−" đằng trước thì đổi dấu tất cả các số hạng trong ngoặc:
$\dfrac12-\left(\dfrac13-\dfrac14\right)=\dfrac12-\dfrac13+\dfrac14$.`,[R`$\dfrac12-\dfrac13+\dfrac14$`,R`$\dfrac12-\dfrac13-\dfrac14$`,R`$\dfrac12+\dfrac13-\dfrac14$`,R`$\dfrac12+\dfrac13+\dfrac14$`]],
[1,'mc',R`Which of the following fractions can be written as a terminating decimal?`,'D',5,R`$\dfrac9{24}=\dfrac38$, mẫu $8=2^3$ chỉ có ước nguyên tố $2$ nên viết được thành số thập phân hữu hạn: $0.375$.
Các phân số $\dfrac7{12}$, $\dfrac5{18}$, $\dfrac4{15}$ đều tối giản và mẫu có ước nguyên tố $3$.`,[R`$\dfrac{7}{12}$`,R`$\dfrac{5}{18}$`,R`$\dfrac{4}{15}$`,R`$\dfrac{9}{24}$`]],
[1,'mc',R`Point $P$ lies on the perpendicular bisector of segment $AB$ and $PA+PB=23$ cm. What is the length of $PA$?`,'D',16,R`Điểm thuộc đường trung trực của đoạn thẳng cách đều hai đầu mút: $PA=PB$.
$PA=23:2=11.5$ (cm).`,[R`$23$ cm`,R`$46$ cm`,R`$12.5$ cm`,R`$11.5$ cm`]],
[1,'mc',R`Two angles of a triangle are both $30^\circ$. What kind of triangle is it?`,'B',16,R`Hai góc bằng nhau nên tam giác cân. Góc còn lại: $180^\circ-30^\circ-30^\circ=120^\circ$, là góc tù.
Vậy đó là tam giác cân có một góc tù.`,[R`An equilateral triangle`,R`An obtuse isosceles triangle`,R`A right isosceles triangle`,R`An acute isosceles triangle`]],
/* ----- câu 11–20 ----- */
[2,'mc',R`One angle of a triangle measures $118^\circ$. Which statement about the other two angles must be true?`,'C',12,R`Tổng hai góc còn lại: $180^\circ-118^\circ=62^\circ$.
Mỗi góc đều lớn hơn $0^\circ$ nên mỗi góc nhỏ hơn $62^\circ$. Hai góc này không nhất thiết bằng nhau.`,[R`Each of them is $31^\circ$.`,R`Their sum is $118^\circ$.`,R`Each of them is less than $62^\circ$.`,R`One of them is greater than $62^\circ$.`]],
[2,'mc',R`Triangles $ABC$ and $DEF$ have $\widehat{A}=\widehat{D}=90^\circ$ and $BC=EF$. Which additional condition makes them congruent by the hypotenuse – acute angle case?`,'A',15,R`$BC$ và $EF$ là hai cạnh huyền. Trường hợp cạnh huyền – góc nhọn cần thêm một cặp góc nhọn tương ứng bằng nhau: $\widehat{B}=\widehat{E}$.
$AB=DE$ cho trường hợp cạnh huyền – cạnh góc vuông.`,[R`$\widehat{B}=\widehat{E}$`,R`$AB=DE$`,R`$AC=DF$`,R`$\widehat{A}=\widehat{E}$`]],
[2,'mc',R`The line graph shows the number of visitors to a museum from $1$ p.m. to $6$ p.m. In which one-hour interval does the number decrease the most?`,'D',19,R`Đọc biểu đồ: $20$; $35$; $40$; $15$; $5$; $10$ (khách).
Từ $3$ giờ đến $4$ giờ giảm $40-15=25$; từ $4$ giờ đến $5$ giờ giảm $15-5=10$. Các khoảng còn lại đều tăng.`,[R`$1$ p.m. to $2$ p.m.`,R`$4$ p.m. to $5$ p.m.`,R`$5$ p.m. to $6$ p.m.`,R`$3$ p.m. to $4$ p.m.`],lineFig(['1','2','3','4','5','6'],[20,35,40,15,5,10],10,50,'Number of visitors from 1 p.m. to 6 p.m.')],
[2,'mc',R`At $6$ a.m. the temperature on a mountain is $-3.5^\circ$C. It rises by $7.2^\circ$C by noon and then falls by $9.1^\circ$C by midnight. What is the temperature at midnight?`,'B',2,R`$-3.5+7.2-9.1=3.7-9.1=-5.4$ ($^\circ$C).`,[R`$5.4^\circ$C`,R`$-5.4^\circ$C`,R`$-1.6^\circ$C`,R`$-12.8^\circ$C`]],
[2,'mc',R`A pole is $10$ m long. $\dfrac14$ of the pole is underground and $\dfrac25$ of the part above the ground is painted red. The rest of the part above the ground is painted white. How long is the white part?`,'C',2,R`Phần trên mặt đất: $10\cdot\left(1-\dfrac14\right)=7.5$ (m).
Phần sơn trắng chiếm $1-\dfrac25=\dfrac35$ phần trên mặt đất: $7.5\cdot\dfrac35=4.5$ (m).`,[R`$3$ m`,R`$6$ m`,R`$4.5$ m`,R`$3.5$ m`]],
[2,'mc',R`A square with an area of $2.25$ m$^2$ is divided into $9$ equal small squares. What is the side of each small square?`,'A',6,R`Cạnh hình vuông lớn: $\sqrt{2.25}=1.5$ (m).
$9$ hình vuông nhỏ xếp thành $3$ hàng, mỗi hàng $3$ hình, nên cạnh mỗi hình là $1.5:3=0.5$ (m).`,[R`$0.5$ m`,R`$0.25$ m`,R`$0.75$ m`,R`$1.5$ m`]],
[2,'mc',R`Three lines $AB$, $CD$ and $EF$ meet at $O$. Rays $OC$ and $OE$ lie on the same side of $AB$, $\widehat{AOC}=35^\circ$ and $\widehat{BOE}=65^\circ$. What is the measure of $\widehat{DOF}$?`,'D',8,R`$\widehat{AOB}$ là góc bẹt nên $\widehat{COE}=180^\circ-35^\circ-65^\circ=80^\circ$.
$\widehat{DOF}$ đối đỉnh với $\widehat{COE}$ nên $\widehat{DOF}=80^\circ$.`,[R`$35^\circ$`,R`$65^\circ$`,R`$100^\circ$`,R`$80^\circ$`]],
[2,'mc',R`Class $7$A has $40$ students and $30\%$ of them cycle to school. Class $7$B has $50$ students and $24\%$ of them cycle to school. Which class has more students who cycle?`,'B',18,R`Lớp 7A: $40\cdot30\%=12$ học sinh. Lớp 7B: $50\cdot24\%=12$ học sinh.
Hai lớp có số học sinh đi xe đạp bằng nhau. Không thể chỉ so sánh hai tỉ lệ phần trăm vì sĩ số khác nhau.`,[R`Class $7$A`,R`Both classes have the same number.`,R`Class $7$B`,R`There is not enough information.`]],
[2,'mc',R`Five friends pay $210$ thousand VND for a taxi. Two of them pay $45$ thousand VND each, and the other three share the rest equally. How much does each of these three pay?`,'C',4,R`Phần còn lại: $210-2\cdot45=120$ (nghìn đồng).
Mỗi bạn trong ba bạn trả $120:3=40$ (nghìn đồng).`,[R`$42$ thousand VND`,R`$55$ thousand VND`,R`$40$ thousand VND`,R`$35$ thousand VND`]],
[2,'mc',R`How many natural numbers $n$ satisfy $\sqrt{10}<\sqrt n<4$?`,'A',7,R`$4=\sqrt{16}$ nên $\sqrt{10}<\sqrt n<\sqrt{16}$, tức là $10<n<16$.
Các số thoả mãn: $11;12;13;14;15$. Có $5$ số.`,[R`$5$`,R`$6$`,R`$4$`,R`$1$`]],
/* ----- câu 21–30 ----- */
[3,'mc',R`A cube of side $6$ cm stands on a table. Its four vertical faces are painted blue and its top is painted red. $1$ ml of blue paint covers $3$ cm$^2$ and $1$ ml of red paint covers $4$ cm$^2$. How much paint is needed altogether?`,'B',4,R`Mỗi mặt có diện tích $6^2=36$ (cm$^2$).
Sơn xanh: $4\cdot36:3=48$ (ml). Sơn đỏ: $36:4=9$ (ml).
Tổng cộng: $48+9=57$ (ml).`,[R`$48$ ml`,R`$57$ ml`,R`$60$ ml`,R`$84$ ml`]],
[3,'mc',R`The pie chart shows the choices of $60$ pupils. Then $6$ pupils changed from $C$ to $A$. By how many percentage points is the new share of $A$ greater than the share of $B$?`,'C',18,R`Ban đầu $A$ có $60\cdot40\%=24$ (học sinh). Sau khi đổi, $A$ có $24+6=30$ (học sinh), chiếm $\dfrac{30}{60}=50\%$.
$B$ vẫn chiếm $35\%$. Chênh lệch: $50\%-35\%=15\%$.`,[R`$5$`,R`$11$`,R`$15$`,R`$25$`],pieFig([['A',40,'40%'],['B',35,'35%'],['C',25,'25%']],'Pie chart: A 40%, B 35%, C 25%')],
[3,'mc',R`A van can carry at most $500$ kg. Tools weighing $62$ kg are already in the van. Each crate weighs $35$ kg. What is the greatest number of whole crates that can be added?`,'A',4,R`Khối lượng còn chở được: $500-62=438$ (kg).
$438=35\cdot12+18$ nên xếp thêm được nhiều nhất $12$ thùng.`,[R`$12$`,R`$13$`,R`$14$`,R`$15$`]],
[3,'mc',R`The length of a rectangle is increased by $20\%$ and its width is decreased by $25\%$. The new area is what percentage of the old area?`,'D',2,R`Gọi chiều dài là $a$, chiều rộng là $b$. Chiều dài mới $1.2a$, chiều rộng mới $0.75b$.
Diện tích mới: $1.2a\cdot0.75b=0.9ab$, bằng $90\%$ diện tích cũ.`,[R`$95\%$`,R`$100\%$`,R`$105\%$`,R`$90\%$`]],
[3,'mc',R`Which natural number $x$ satisfies $2^{x+1}\cdot3^x=432$?`,'B',3,R`$2^{x+1}\cdot3^x=2\cdot2^x\cdot3^x=2\cdot(2\cdot3)^x=2\cdot6^x$.
$2\cdot6^x=432$ nên $6^x=216=6^3$. Vậy $x=3$.`,[R`$2$`,R`$3$`,R`$4$`,R`$5$`]],
[3,'mc',R`In the figure, $AB\parallel CD$ and $AD$ meets $BC$ at $O$. $\widehat{OAB}=40^\circ$ and $\widehat{OCD}=65^\circ$. What is the measure of $\widehat{AOB}$?`,'C',10,R`$AB\parallel CD$ nên $\widehat{OBA}=\widehat{OCD}=65^\circ$ (hai góc so le trong).
Trong tam giác $AOB$: $\widehat{AOB}=180^\circ-40^\circ-65^\circ=75^\circ$.`,[R`$105^\circ$`,R`$65^\circ$`,R`$75^\circ$`,R`$115^\circ$`],bowFig],
[3,'mc',R`In triangle $ABC$, $\widehat{A}$ is obtuse and $BC=15$ cm. The perpendicular bisectors of $AB$ and $AC$ meet side $BC$ at $M$ and $N$. What is the perimeter of triangle $AMN$?`,'A',16,R`$M$ thuộc đường trung trực của $AB$ nên $MA=MB$; $N$ thuộc đường trung trực của $AC$ nên $NA=NC$.
Chu vi tam giác $AMN$: $AM+MN+NA=BM+MN+NC=BC=15$ (cm).`,[R`$15$ cm`,R`$7.5$ cm`,R`$30$ cm`,R`$22.5$ cm`]],
[3,'mc',R`Point $M$ lies on the bisector of $\widehat{xOy}$. $MH\perp Ox$ at $H$ and $MK\perp Oy$ at $K$. Given $OH=12$ cm and $MK=5$ cm, what is the perimeter of quadrilateral $OHMK$?`,'D',15,R`Xét hai tam giác vuông $OHM$ và $OKM$: $OM$ là cạnh huyền chung, $\widehat{HOM}=\widehat{KOM}$. Vậy $\triangle OHM=\triangle OKM$ (cạnh huyền – góc nhọn).
Suy ra $OK=OH=12$ cm, $MH=MK=5$ cm.
Chu vi: $2\cdot(12+5)=34$ (cm).`,[R`$17$ cm`,R`$29$ cm`,R`$60$ cm`,R`$34$ cm`]],
[4,'mc',R`Points $D$ and $E$ lie on side $BC$ of triangle $ABC$ such that $BD=BA$ and $CE=CA$. Given $\widehat{BAC}=100^\circ$, what is the measure of $\widehat{DAE}$?`,'B',16,R`Tam giác $ABD$ cân tại $B$: $\widehat{BAD}=(180^\circ-\widehat B):2$. Tam giác $ACE$ cân tại $C$: $\widehat{CAE}=(180^\circ-\widehat C):2$.
$\widehat{BAD}+\widehat{CAE}=180^\circ-(\widehat B+\widehat C):2=180^\circ-80^\circ:2=140^\circ$.
Hai góc này phủ kín góc $BAC$ và chồng lên nhau ở phần góc $DAE$, nên $\widehat{DAE}=140^\circ-100^\circ=40^\circ$.`,[R`$50^\circ$`,R`$40^\circ$`,R`$30^\circ$`,R`$20^\circ$`]],
[4,'mc',R`What is the value of $1+\dfrac1{1+2}+\dfrac1{1+2+3}+\cdots+\dfrac1{1+2+3+\cdots+19}$?`,'C',2,R`$1+2+\cdots+n=\dfrac{n(n+1)}2$ nên mỗi số hạng có dạng $\dfrac2{n(n+1)}=2\cdot\left(\dfrac1n-\dfrac1{n+1}\right)$.
Các hiệu cộng lại: $1-\dfrac12+\dfrac12-\dfrac13+\cdots+\dfrac1{19}-\dfrac1{20}=1-\dfrac1{20}=\dfrac{19}{20}$.
Tổng cần tính: $2\cdot\dfrac{19}{20}=\dfrac{19}{10}$.`,[R`$\dfrac{19}{20}$`,R`$\dfrac{20}{19}$`,R`$\dfrac{19}{10}$`,R`$2$`]],
];
/* Đề 6 cũ: không còn hiện để thi, chỉ giữ để tab "Bài đã làm" tra được lời giải của bài làm trước đây. */
const D6 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which number lies between $-\dfrac12$ and $-\dfrac13$?`,'B',1,R`$-\dfrac12=-0.5$ và $-\dfrac13=-0.(3)$.
$-\dfrac25=-0.4$ và $-0.5<-0.4<-0.(3)$. Còn $-\dfrac35=-0.6$; $-\dfrac14=-0.25$; $-\dfrac23=-0.(6)$ không nằm giữa.`,[R`$-\dfrac35$`,R`$-\dfrac25$`,R`$-\dfrac14$`,R`$-\dfrac23$`]],
[1,'fill',R`At $6$ a.m. the temperature on a mountain is $-3.5^\circ$C. It rises by $7.2^\circ$C by noon and then falls by $9.1^\circ$C by midnight. Find the temperature at midnight in $^\circ$C.`,'-5.4',2,R`$-3.5+7.2-9.1=3.7-9.1=-5.4$ ($^\circ$C).`],
[1,'mc',R`Which of the following is equal to half of $2^{20}$?`,'C',3,R`$2^{20}:2=2^{20-1}=2^{19}$.`,[R`$1^{20}$`,R`$2^{10}$`,R`$2^{19}$`,R`$4^{19}$`]],
[1,'fill',R`A cube has a volume of $\dfrac{27}{64}$ m$^3$. Find the length of its edge in metres. Write your answer as a fraction.`,'3/4',3,R`Thể tích hình lập phương cạnh $a$ là $a^3$.
$\dfrac{27}{64}=\left(\dfrac34\right)^3$ nên $a=\dfrac34$ (m).`],
[1,'mc',R`Which expression is equal to $\dfrac12-\left(\dfrac13-\dfrac14\right)$?`,'B',4,R`Bỏ dấu ngoặc có dấu "−" đằng trước thì đổi dấu tất cả các số hạng trong ngoặc:
$\dfrac12-\left(\dfrac13-\dfrac14\right)=\dfrac12-\dfrac13+\dfrac14$.`,[R`$\dfrac12-\dfrac13-\dfrac14$`,R`$\dfrac12-\dfrac13+\dfrac14$`,R`$\dfrac12+\dfrac13-\dfrac14$`,R`$\dfrac12+\dfrac13+\dfrac14$`]],
[1,'fill',R`Find the greatest two-digit number whose square root is a natural number.`,'81',6,R`$9^2=81$ và $10^2=100$ có ba chữ số.
Số có hai chữ số lớn nhất có căn bậc hai số học là số tự nhiên là $81$.`],
[1,'mc',R`Which statement is FALSE?`,'D',7,R`Tập hợp số thực gồm cả số hữu tỉ và số vô tỉ. Chẳng hạn $\sqrt2$ là số thực nhưng không là số hữu tỉ, nên câu D sai.`,[R`Every integer is a rational number.`,R`Every rational number is a real number.`,R`$\sqrt2$ is a real number.`,R`Every real number is a rational number.`]],
[1,'fill',R`Point $P$ lies on the perpendicular bisector of segment $AB$ and $PA+PB=23$ cm. Find $PA$ in cm.`,'11.5',16,R`Điểm thuộc đường trung trực của đoạn thẳng cách đều hai đầu mút: $PA=PB$.
$PA=23:2=11.5$ (cm).`],
[1,'mc',R`Two angles of a triangle are both $30^\circ$. What kind of triangle is it?`,'A',16,R`Hai góc bằng nhau nên tam giác cân. Góc còn lại: $180^\circ-30^\circ-30^\circ=120^\circ$, là góc tù.
Vậy đó là tam giác cân có một góc tù.`,[R`An obtuse isosceles triangle`,R`An equilateral triangle`,R`A right isosceles triangle`,R`An acute isosceles triangle`]],
/* ----- mức 2 ----- */
[2,'fill',R`Find the value of $\dfrac{2^{12}+2^{10}}{2^{11}-2^9}$. Write your answer as a fraction.`,'10/3',3,R`Đặt thừa số chung ở tử và mẫu:
$2^{12}+2^{10}=2^{10}\cdot(2^2+1)=2^{10}\cdot5$ và $2^{11}-2^9=2^9\cdot(2^2-1)=2^9\cdot3$.
$\dfrac{2^{10}\cdot5}{2^9\cdot3}=\dfrac{2\cdot5}3=\dfrac{10}3$.`],
[2,'fill',R`How many of the fractions $\dfrac12,\dfrac13,\dfrac14,\ldots,\dfrac1{20}$ can be written as terminating decimals?`,'7',5,R`Các phân số đều tối giản, nên mẫu chỉ được có ước nguyên tố $2$ và $5$.
Các mẫu thoả mãn: $2,4,5,8,10,16,20$. Có $7$ phân số.`],
[2,'fill',R`A pole is $10$ m long. $\dfrac14$ of the pole is underground, and $\dfrac25$ of the part above the ground is painted red. The rest of the part above the ground is painted white. How many metres are painted white?`,'4.5',2,R`Phần trên mặt đất: $10\cdot\left(1-\dfrac14\right)=7.5$ (m).
Phần sơn trắng chiếm $1-\dfrac25=\dfrac35$ phần trên mặt đất: $7.5\cdot\dfrac35=4.5$ (m).`],
[2,'fill',R`A square with an area of $2.25$ m$^2$ is divided into $9$ equal small squares. Find the side of each small square in metres.`,'0.5',6,R`Cạnh hình vuông lớn: $\sqrt{2.25}=1.5$ (m).
$9$ hình vuông nhỏ xếp thành $3$ hàng, mỗi hàng $3$ hình, nên cạnh mỗi hình là $1.5:3=0.5$ (m).`],
[2,'mc',R`Three lines $AB$, $CD$ and $EF$ meet at $O$. Rays $OC$ and $OE$ lie on the same side of $AB$, $\widehat{AOC}=35^\circ$ and $\widehat{BOE}=65^\circ$. Find $\widehat{DOF}$ in degrees.`,'A',8,R`$\widehat{AOB}$ là góc bẹt nên $\widehat{COE}=180^\circ-35^\circ-65^\circ=80^\circ$.
$\widehat{DOF}$ đối đỉnh với $\widehat{COE}$ nên $\widehat{DOF}=80^\circ$.`,[R`$80^\circ$`,R`$100^\circ$`,R`$65^\circ$`,R`$35^\circ$`]],
[2,'fill',R`Find the sum of all natural numbers $n$ such that $\sqrt{10}<\sqrt n<4$.`,'65',7,R`$4=\sqrt{16}$ nên $\sqrt{10}<\sqrt n<\sqrt{16}$, tức là $10<n<16$.
$11+12+13+14+15=65$.`],
[2,'fill',R`The line graph shows the number of members of a maths club. In how many months was the number greater than in the month before?`,'3',19,R`Đọc biểu đồ: tháng 1 đến tháng 6 lần lượt là $8,12,10,14,18,16$.
Số thành viên tăng so với tháng trước ở tháng 2 ($8\to12$), tháng 4 ($10\to14$), tháng 5 ($14\to18$). Có $3$ tháng.`,null,lineFig(['Jan','Feb','Mar','Apr','May','Jun'],[8,12,10,14,18,16],2,18,'Line graph of club members from January to June')],
[2,'mc',R`Class $7$A has $40$ students and $30\%$ of them cycle to school. Class $7$B has $50$ students and $24\%$ of them cycle to school. Which class has more students who cycle?`,'C',18,R`Lớp 7A: $40\cdot30\%=12$ học sinh. Lớp 7B: $50\cdot24\%=12$ học sinh.
Hai lớp có số học sinh đi xe đạp bằng nhau. Không thể chỉ so sánh hai tỉ lệ phần trăm vì sĩ số khác nhau.`,[R`Class $7$A`,R`Class $7$B`,R`Both classes have the same number.`,R`There is not enough information.`]],
[2,'mc',R`$a$ and $b$ are chosen from $\{1,2,3,4\}$ ($a$ and $b$ may be equal). How many different rational numbers $\dfrac ab$ can be formed?`,'C',1,R`Mẫu $1$: $1,2,3,4$ (có $4$ số).
Mẫu $2$, các số mới: $\dfrac12,\dfrac32$. Mẫu $3$, các số mới: $\dfrac13,\dfrac23,\dfrac43$. Mẫu $4$, các số mới: $\dfrac14,\dfrac34$ (vì $\dfrac24=\dfrac12$).
Tất cả: $4+2+3+2=11$ số.`,[R`$16$`,R`$12$`,R`$11$`,R`$10$`]],
/* ----- mức 3 ----- */
[3,'fill',R`$\triangle ABC=\triangle BAD$, and $C$, $D$ lie on the same side of $AB$. $AC$ and $BD$ meet at $I$. If $\widehat{CAB}=35^\circ$, find $\widehat{AIB}$ in degrees.`,'110',13,R`Các đỉnh tương ứng: $A\leftrightarrow B$, $B\leftrightarrow A$, $C\leftrightarrow D$. Suy ra $\widehat{DBA}=\widehat{CAB}=35^\circ$.
Trong tam giác $AIB$: $\widehat{AIB}=180^\circ-35^\circ-35^\circ=110^\circ$.`],
[3,'fill',R`Find the natural number $x$ such that $2^{x+1}\cdot3^x=432$.`,'3',3,R`$2^{x+1}\cdot3^x=2\cdot2^x\cdot3^x=2\cdot(2\cdot3)^x=2\cdot6^x$.
$2\cdot6^x=432$ nên $6^x=216=6^3$. Vậy $x=3$.`],
[3,'fill',R`Find $x$ if $|x|+x=9$. Write your answer as a fraction.`,'9/2',7,R`Nếu $x<0$ thì $|x|+x=-x+x=0$, không bằng $9$.
Nếu $x\ge0$ thì $|x|+x=2x=9$ nên $x=\dfrac92$.`],
[3,'fill',R`The pages of a book are numbered $1,2,3,\ldots$ and $222$ digits are used altogether. How many pages does the book have?`,'110','Toán 6. Số tự nhiên',R`Từ trang $1$ đến $9$ dùng $9$ chữ số; từ trang $10$ đến $99$ dùng $90\cdot2=180$ chữ số.
Còn $222-9-180=33$ chữ số cho các trang có ba chữ số, tức $33:3=11$ trang (từ $100$ đến $110$).
Quyển sách có $110$ trang.`],
[3,'fill',R`In $\triangle ABC$, $\widehat A$ is obtuse and $BC=15$ cm. The perpendicular bisectors of $AB$ and $AC$ meet side $BC$ at $M$ and $N$. Find the perimeter of $\triangle AMN$ in cm.`,'15',16,R`$M$ thuộc đường trung trực của $AB$ nên $MA=MB$; $N$ thuộc đường trung trực của $AC$ nên $NA=NC$.
Chu vi tam giác $AMN$: $AM+MN+NA=BM+MN+NC=BC=15$ (cm).`],
[3,'fill',R`Point $M$ lies on the bisector of $\widehat{xOy}$. $MH\perp Ox$ at $H$ and $MK\perp Oy$ at $K$. $OH=12$ cm and $MK=5$ cm. Find the perimeter of quadrilateral $OHMK$ in cm.`,'34',15,R`Xét hai tam giác vuông $OHM$ và $OKM$: $OM$ là cạnh huyền chung, $\widehat{HOM}=\widehat{KOM}$. Vậy $\triangle OHM=\triangle OKM$ (cạnh huyền – góc nhọn).
Suy ra $OK=OH=12$ cm, $MH=MK=5$ cm.
Chu vi: $2\cdot(12+5)=34$ (cm).`],
[3,'fill',R`In the figure, $AB\parallel CD$ and $AD$ meets $BC$ at $O$. $\widehat{OAB}=40^\circ$ and $\widehat{OCD}=65^\circ$. Find $\widehat{AOB}$ in degrees.`,'75',10,R`$AB\parallel CD$ nên $\widehat{OBA}=\widehat{OCD}=65^\circ$ (hai góc so le trong).
Trong tam giác $AOB$: $\widehat{AOB}=180^\circ-40^\circ-65^\circ=75^\circ$.`,null,bowFig],
[3,'mc',R`There are $8$ different points on a circle. How many triangles have all three vertices at these points?`,'B','Toán 6. Điểm, đoạn thẳng; bài toán đếm',R`Chọn lần lượt ba đỉnh: $8$ cách, rồi $7$ cách, rồi $6$ cách, được $8\cdot7\cdot6=336$ cách.
Mỗi tam giác được đếm $6$ lần (đổi thứ tự ba đỉnh), nên có $336:6=56$ tam giác.`,[R`$24$`,R`$56$`,R`$168$`,R`$336$`]],
[3,'mc',R`The length of a rectangle is increased by $20\%$ and its width is decreased by $25\%$. The new area is what percentage of the old area?`,'D',2,R`Gọi chiều dài là $a$, chiều rộng là $b$. Chiều dài mới $1.2a$, chiều rộng mới $0.75b$.
Diện tích mới: $1.2a\cdot0.75b=0.9ab$, bằng $90\%$ diện tích cũ.`,[R`$95\%$`,R`$100\%$`,R`$105\%$`,R`$90\%$`]],
/* ----- mức 4 ----- */
[4,'fill',R`Points $D$ and $E$ lie on side $BC$ of $\triangle ABC$ such that $BD=BA$ and $CE=CA$. If $\widehat{BAC}=100^\circ$, find $\widehat{DAE}$ in degrees.`,'40',16,R`Tam giác $ABD$ cân tại $B$: $\widehat{BAD}=(180^\circ-\widehat B):2$. Tam giác $ACE$ cân tại $C$: $\widehat{CAE}=(180^\circ-\widehat C):2$.
$\widehat{BAD}+\widehat{CAE}=180^\circ-(\widehat B+\widehat C):2=180^\circ-80^\circ:2=140^\circ$.
Hai góc này phủ kín góc $BAC$ và chồng lên nhau ở phần góc $DAE$, nên $\widehat{DAE}=140^\circ-100^\circ=40^\circ$.`],
[4,'fill',R`Find the value of $1+\dfrac1{1+2}+\dfrac1{1+2+3}+\cdots+\dfrac1{1+2+3+\cdots+19}$. Write your answer as a fraction.`,'19/10',2,R`$1+2+\cdots+n=\dfrac{n(n+1)}2$ nên mỗi số hạng có dạng $\dfrac2{n(n+1)}=2\cdot\left(\dfrac1n-\dfrac1{n+1}\right)$.
Các hiệu cộng lại: $1-\dfrac12+\dfrac12-\dfrac13+\cdots+\dfrac1{19}-\dfrac1{20}=1-\dfrac1{20}=\dfrac{19}{20}$.
Tổng cần tính: $2\cdot\dfrac{19}{20}=\dfrac{19}{10}$.`],
[4,'fill',R`How many natural numbers from $1$ to $100$ have an odd number of positive divisors?`,'10',6,R`Các ước của $n$ ghép thành từng cặp có tích bằng $n$. Chỉ khi $n=k^2$ thì ước $k$ ghép với chính nó, và số ước là số lẻ.
Vậy ta đếm các số chính phương từ $1$ đến $100$: $1^2,2^2,\ldots,10^2$. Có $10$ số.`],
];

const fixed = arr => { const e = mkExam(arr); e.forEach((q,i) => { q.rd = Math.floor(i/10)+1; q.lv = i%10+1; }); return e; };   // giữ đúng thứ tự câu
return [fixed(T4), mkExam(D5), fixed(T6), mkExam(D7), { pieFig, lineFig, svg, ln, tx, arc, IT, rad }, mkExam(D6)]; })();   // D7 = Đề 10; FIG10 dùng lại trong questions11.js
