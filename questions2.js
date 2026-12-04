/* Đề số 2 — dạng tư duy quen thuộc, trong phạm vi Toán 7 (Số hữu tỉ, Số thực, Góc đặc biệt & hai đường thẳng song song) + Toán 6 nâng cao.
 * Cấu trúc giống Đề số 1: 30 câu = 10 trắc nghiệm + 20 điền. Đáp án đã tự giải và kiểm tra lại từng câu.
 */
/* Hình: Ax // By, góc xAC = a°, góc yBC = b° (a, b > 90°). Tìm góc ACB = 360° − a − b. */
function parallelFig(a,b){
  const rad=d=>d*Math.PI/180, A=[120,25], B=[120,135], r=20, f=n=>Math.round(n*10)/10;
  const t=110*Math.cos(rad(b))/Math.sin(rad(a+b));
  const C=[A[0]+t*Math.cos(rad(a)), A[1]+t*Math.sin(rad(a))];
  const pa=[A[0]+r*Math.cos(rad(a)), A[1]+r*Math.sin(rad(a))], pb=[B[0]+r*Math.cos(rad(b)), B[1]-r*Math.sin(rad(b))];
  return `<svg viewBox="0 0 300 160" width="300" role="img" aria-label="Hình vẽ"><g fill="none" stroke="currentColor" stroke-width="1.6">
    <line x1="120" y1="25" x2="270" y2="25"/><line x1="120" y1="135" x2="270" y2="135"/>
    <line x1="120" y1="25" x2="${f(C[0])}" y2="${f(C[1])}"/><line x1="${f(C[0])}" y1="${f(C[1])}" x2="120" y2="135"/>
    <path d="M140 25 A20 20 0 0 1 ${f(pa[0])} ${f(pa[1])}"/><path d="M140 135 A20 20 0 0 0 ${f(pb[0])} ${f(pb[1])}"/></g>
    <g fill="currentColor" font-size="14" font-style="italic"><text x="114" y="17">A</text><text x="114" y="153">B</text><text x="${f(C[0]-20)}" y="${f(C[1]+5)}">C</text>
    <text x="276" y="30">x</text><text x="276" y="140">y</text><text x="145" y="48" font-style="normal" font-size="12">${a}°</text><text x="145" y="122" font-style="normal" font-size="12">${b}°</text></g></svg>`;
}

const QUESTIONS_2 = (() => { const R = String.raw; return [
/* ---- Số hữu tỉ ---- */
{ id:1, type:'mc', q:R`What is the value of $\left(-\dfrac23\right)^2\cdot\dfrac94-\dfrac12$?`,
  opts:[R`$\dfrac12$`,R`$-\dfrac12$`,R`$\dfrac32$`,R`$\dfrac14$`], ans:'A' },
{ id:2, type:'fill', q:R`Find the sum of all values of $x$ that satisfy $(2x-3)(x+4)=0$. Write your answer as a decimal.`, ans:'-2.5' },
{ id:3, type:'fill', q:R`Find the value of $\dfrac{2^{10}\cdot3^{5}+2^{9}\cdot3^{6}}{2^{9}\cdot3^{5}}$.`, ans:'5' },
{ id:4, type:'mc', q:R`Which of the following numbers is the smallest?`,
  opts:[R`$-\dfrac34$`,R`$-\dfrac56$`,R`$-\dfrac79$`,R`$-\dfrac23$`], ans:'B' },
{ id:5, type:'fill', q:R`Find the value of $\dfrac{1}{1\cdot2}+\dfrac{1}{2\cdot3}+\dfrac{1}{3\cdot4}+\cdots+\dfrac{1}{99\cdot100}$. Write your answer as a fraction.`, ans:'99/100' },
{ id:6, type:'mc', q:R`Which of the following fractions can <i>not</i> be written as a terminating decimal?`,
  opts:[R`$\dfrac38$`,R`$\dfrac{7}{20}$`,R`$\dfrac{5}{12}$`,R`$\dfrac{9}{25}$`], ans:'C' },
{ id:7, type:'fill', q:R`Find $x$ if $2^{x+1}+2^{x}=96$.`, ans:'5' },
/* ---- Số thực ---- */
{ id:8, type:'mc', q:R`What is the value of $\sqrt{0.49}+\sqrt{\dfrac{9}{25}}-\sqrt{(-2)^2}$?`,
  opts:[R`$-0.7$`,R`$0.7$`,R`$-1.3$`,R`$3.3$`], ans:'A' },
{ id:9, type:'fill', q:R`How many integers $x$ satisfy $\sqrt{10}<|x|<\sqrt{40}$?`, ans:'6' },
{ id:10, type:'mc', q:R`Which of the following numbers becomes $5.27$ when it is rounded to the nearest hundredth?`,
  opts:[R`$5.2649$`,R`$5.2751$`,R`$5.2749$`,R`$5.2591$`], ans:'C' },
{ id:11, type:'fill', q:R`Find the product of all values of $x$ that satisfy $|2x-1|=7$.`, ans:'-12' },
{ id:12, type:'fill', q:R`Find the smallest value of $|x-2|+|x-6|$.`, ans:'4' },
{ id:13, type:'mc', q:R`Which of the following numbers is irrational?`,
  opts:[R`$\sqrt{\dfrac{16}{25}}$`,R`$0.(45)$`,R`$\sqrt{18}$`,R`$-\dfrac{22}{7}$`], ans:'C' },
{ id:14, type:'fill', q:R`How many natural numbers $n$ satisfy $6<\sqrt{n}<9$?`, ans:'44' },
/* ---- Góc đặc biệt, hai đường thẳng song song ---- */
{ id:15, type:'mc', q:R`Two angles are supplementary, and one of them is $4$ times the other. What is the measure of the smaller angle?`,
  opts:[R`$30^\circ$`,R`$36^\circ$`,R`$40^\circ$`,R`$45^\circ$`], ans:'B' },
{ id:16, type:'fill', q:R`Lines $AB$ and $CD$ intersect at $O$ and $\widehat{AOC}=50^\circ$. $Om$ is the bisector of $\widehat{AOD}$. Find $\widehat{BOm}$ in degrees.`, ans:'115' },
{ id:17, type:'mc', q:R`Two parallel lines are cut by a transversal. One of the same-side interior angles is $3$ times the other. What is the measure of the larger angle?`,
  opts:[R`$120^\circ$`,R`$135^\circ$`,R`$140^\circ$`,R`$150^\circ$`], ans:'B' },
{ id:18, type:'fill', q:R`In the figure, $Ax \parallel By$, $\widehat{xAC}=120^\circ$ and $\widehat{yBC}=110^\circ$. Find $\widehat{ACB}$ in degrees.`, ans:'130', fig:parallelFig(120,110) },
{ id:19, type:'fill', q:R`Seven different lines pass through the same point $O$. How many pairs of vertical angles are formed? (Do not count straight angles.)`, ans:'42' },
{ id:20, type:'mc', q:R`In a plane, which of the following statements is true?`,
  opts:[R`Two adjacent angles are supplementary.`,R`Two supplementary angles are adjacent.`,R`If two lines are both perpendicular to a third line, then they are parallel.`,R`Two angles with the same measure are corresponding angles.`], ans:'C' },
{ id:21, type:'fill', q:R`Angles $A$ and $B$ are complementary and $\widehat{A}-\widehat{B}=24^\circ$. Find the measure of $\widehat{A}$ in degrees.`, ans:'57' },
{ id:22, type:'fill', q:R`Two parallel lines are cut by a transversal. The sum of two alternate exterior angles is $140^\circ$. Find the measure, in degrees, of the larger of the eight angles formed.`, ans:'110' },
/* ---- Toán 6 nâng cao ---- */
{ id:23, type:'mc', q:R`How many prime numbers are there between $20$ and $50$?`,
  opts:[R`$6$`,R`$7$`,R`$8$`,R`$9$`], ans:'B' },
{ id:24, type:'fill', q:R`Find the smallest natural number greater than $5$ that leaves remainder $2$ when divided by $3$, by $4$ and by $5$.`, ans:'62' },
{ id:25, type:'fill', q:R`Two natural numbers $a<b$ have sum $120$ and greatest common divisor $12$. How many such pairs $(a,b)$ are there?`, ans:'2' },
{ id:26, type:'fill', q:R`There are $10$ points in a plane and no three of them lie on a line. How many different triangles have their vertices among these points?`, ans:'120' },
{ id:27, type:'fill', q:R`What is the units digit of $7^{2026}$?`, ans:'9' },
{ id:28, type:'fill', q:R`How many positive divisors does $180$ have?`, ans:'18' },
{ id:29, type:'fill', q:R`A test has $20$ questions. A correct answer scores $+5$ points and a wrong answer scores $-2$ points. Nam answered every question and scored $58$ points. How many questions did he answer correctly?`, ans:'14' },
{ id:30, type:'fill', q:R`Find the value of $1+3+5+7+\cdots+99$.`, ans:'2500' },
]; })();
