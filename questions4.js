/* Đề số 4 — ĐỀ PHÂN HÓA (Toán 7: Số hữu tỉ, Số thực, Góc đặc biệt & hai đường thẳng song song + Toán 6 nâng cao).
 * Mỗi vòng 10 câu, xếp từ dễ đến khó: 3 Nhận biết (lv1) + 3 Thông hiểu (lv2) + 3 Vận dụng (lv3) + 1 Vận dụng cao (lv4).
 * Điểm theo mức: lv1 = 6, lv2 = 9, lv3 = 12, lv4 = 19  =>  mỗi vòng đúng 100 điểm.
 * rd = vòng (1..3). Dùng parallelFig() trong questions2.js (phải nạp sau file đó).
 */
const QUESTIONS_4 = (() => { const R = String.raw; return [
/* ================= Vòng 1 ================= */
{ id:1, rd:1, lv:1, type:'mc', q:R`What is the value of $-\dfrac34+\dfrac56$?`,
  opts:[R`$\dfrac1{12}$`,R`$\dfrac15$`,R`$-\dfrac1{12}$`,R`$\dfrac{19}{12}$`], ans:'A' },
{ id:2, rd:1, lv:1, type:'fill', q:R`Calculate $(-2)^3\cdot(-3)^2$.`, ans:'-72' },
{ id:3, rd:1, lv:1, type:'mc', q:R`What is the value of $\sqrt{81}-\sqrt{16}$?`,
  opts:[R`$13$`,R`$5$`,R`$25$`,R`$3$`], ans:'B' },
{ id:4, rd:1, lv:2, type:'fill', q:R`Find $x$ if $\dfrac{x+2}{9}=\dfrac{4}{6}$.`, ans:'4' },
{ id:5, rd:1, lv:2, type:'fill', q:R`Find the sum of all values of $x$ that satisfy $|2x-3|=7$.`, ans:'3' },
{ id:6, rd:1, lv:2, type:'mc', q:R`Two angles are supplementary and differ by $30^\circ$. What is the measure of the larger angle?`,
  opts:[R`$95^\circ$`,R`$105^\circ$`,R`$110^\circ$`,R`$115^\circ$`], ans:'B' },
{ id:7, rd:1, lv:3, type:'fill', q:R`Find the value of $\dfrac{1}{3\cdot5}+\dfrac{1}{5\cdot7}+\dfrac{1}{7\cdot9}+\cdots+\dfrac{1}{29\cdot31}$. Write your answer as a fraction in simplest form.`, ans:'14/93' },
{ id:8, rd:1, lv:3, type:'fill', q:R`In the figure, $Ax \parallel By$, $\widehat{xAC}=140^\circ$ and $\widehat{yBC}=115^\circ$. Find $\widehat{ACB}$ in degrees.`, ans:'105', fig:parallelFig(140,115) },
{ id:9, rd:1, lv:3, type:'fill', q:R`How many integers $x$ satisfy $\sqrt5<|x|<\sqrt{50}$?`, ans:'10' },
{ id:10, rd:1, lv:4, type:'fill', q:R`Find the smallest value of $|x-1|+|x-3|+|x-6|+|x-10|$.`, ans:'12' },
/* ================= Vòng 2 ================= */
{ id:11, rd:2, lv:1, type:'mc', q:R`Which of the following numbers is irrational?`,
  opts:[R`$\sqrt{49}$`,R`$0.25$`,R`$\sqrt7$`,R`$\dfrac35$`], ans:'C' },
{ id:12, rd:2, lv:1, type:'fill', q:R`Round $3.14159$ to the nearest hundredth.`, ans:'3.14' },
{ id:13, rd:2, lv:1, type:'mc', q:R`What is the value of $\left(-\dfrac12\right)^3$?`,
  opts:[R`$\dfrac18$`,R`$-\dfrac18$`,R`$-\dfrac32$`,R`$-\dfrac16$`], ans:'B' },
{ id:14, rd:2, lv:2, type:'fill', q:R`Find $x$ if $\dfrac23x+\dfrac14=\dfrac5{12}$. Write your answer as a fraction.`, ans:'1/4' },
{ id:15, rd:2, lv:2, type:'fill', q:R`Find the value of $\dfrac{4^{6}\cdot9^{5}}{6^{10}}$.`, ans:'4' },
{ id:16, rd:2, lv:2, type:'fill', q:R`How many natural numbers $n$ satisfy $5<\sqrt n<7$?`, ans:'23' },
{ id:17, rd:2, lv:3, type:'mc', q:R`Which of the following numbers is the largest?`,
  opts:[R`$\sqrt{18}$`,R`$4.2$`,R`$\dfrac{13}{3}$`,R`$\sqrt{19}$`], ans:'D' },
{ id:18, rd:2, lv:3, type:'fill', q:R`Find $x$ if $3^{x}+3^{x+1}+3^{x+2}=351$.`, ans:'3' },
{ id:19, rd:2, lv:3, type:'fill', q:R`Find the value of $\dfrac12-\dfrac16-\dfrac1{12}-\dfrac1{20}-\cdots-\dfrac1{90}$. Write your answer as a fraction in simplest form.`, ans:'1/10' },
{ id:20, rd:2, lv:4, type:'fill', q:R`How many pairs of integers $(x,y)$ satisfy $|x|+|y|=4$?`, ans:'16' },
/* ================= Vòng 3 ================= */
{ id:21, rd:3, lv:1, type:'mc', q:R`What is the measure of the complement of an angle of $35^\circ$?`,
  opts:[R`$55^\circ$`,R`$65^\circ$`,R`$145^\circ$`,R`$35^\circ$`], ans:'A' },
{ id:22, rd:3, lv:1, type:'fill', q:R`Two lines intersect. One of the angles formed measures $70^\circ$. What is the measure of its vertical angle in degrees?`, ans:'70' },
{ id:23, rd:3, lv:1, type:'mc', q:R`Two parallel lines are cut by a transversal. One of the alternate interior angles is $65^\circ$. What is the measure of the other alternate interior angle?`,
  opts:[R`$65^\circ$`,R`$115^\circ$`,R`$25^\circ$`,R`$90^\circ$`], ans:'A' },
{ id:24, rd:3, lv:2, type:'fill', q:R`An angle is $3$ times its complement. Find the measure of the angle in degrees.`, ans:'67.5' },
{ id:25, rd:3, lv:2, type:'fill', q:R`Two parallel lines are cut by a transversal. Two same-side interior angles measure $(2x+10)^\circ$ and $(3x-20)^\circ$. Find the measure of the larger angle in degrees.`, ans:'94' },
{ id:26, rd:3, lv:2, type:'mc', q:R`Lines $AB$ and $CD$ intersect at $O$ and $\widehat{AOC}=50^\circ$. $Om$ is the bisector of $\widehat{AOD}$. What is $\widehat{AOm}$?`,
  opts:[R`$25^\circ$`,R`$50^\circ$`,R`$65^\circ$`,R`$130^\circ$`], ans:'C' },
{ id:27, rd:3, lv:3, type:'fill', q:R`Six different lines pass through the same point $O$. How many pairs of vertical angles are formed? (Do not count straight angles.)`, ans:'30' },
{ id:28, rd:3, lv:3, type:'fill', q:R`In the figure, $Ax \parallel By$, $\widehat{xAC}=135^\circ$ and $\widehat{yBC}=125^\circ$. Find $\widehat{ACB}$ in degrees.`, ans:'100', fig:parallelFig(135,125) },
{ id:29, rd:3, lv:3, type:'fill', q:R`Rays $Oa$ and $Ob$ are the bisectors of the adjacent angles $\widehat{xOy}=40^\circ$ and $\widehat{yOz}=100^\circ$. Find $\widehat{aOb}$ in degrees.`, ans:'70' },
{ id:30, rd:3, lv:4, type:'fill', q:R`Find the smallest natural number that leaves remainder $2$ when divided by $3$, by $4$ and by $5$, and is divisible by $7$.`, ans:'182' },
]; })();
