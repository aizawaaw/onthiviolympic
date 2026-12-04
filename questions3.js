/* Đề số 3 — dạng tư duy quen thuộc, trong phạm vi Toán 7 (Số hữu tỉ, Số thực, Góc đặc biệt & hai đường thẳng song song) + Toán 6 nâng cao.
 * Cấu trúc: 30 câu = 10 trắc nghiệm + 20 điền. Đáp án đã tự giải và kiểm tra lại từng câu.
 * Dùng hàm parallelFig() khai báo trong questions2.js (phải nạp sau file đó).
 */
const QUESTIONS_3 = (() => { const R = String.raw; return [
/* ---- Số hữu tỉ ---- */
{ id:1, type:'mc', q:R`What is the value of $\dfrac34:\left(-\dfrac38\right)+\left(-\dfrac12\right)^2\cdot 8$?`,
  opts:[R`$0$`,R`$-4$`,R`$4$`,R`$2$`], ans:'A' },
{ id:2, type:'fill', q:R`Find $x$ if $\dfrac23x-\dfrac16=\dfrac12\left(x+\dfrac13\right)$.`, ans:'2' },
{ id:3, type:'fill', q:R`Find the value of $\dfrac{3^{12}\cdot5^{4}-3^{11}\cdot5^{5}}{3^{11}\cdot5^{4}}$.`, ans:'-2' },
{ id:4, type:'mc', q:R`Which of the following fractions lies between $\dfrac13$ and $\dfrac12$?`,
  opts:[R`$\dfrac14$`,R`$\dfrac25$`,R`$\dfrac35$`,R`$\dfrac78$`], ans:'B' },
{ id:5, type:'fill', q:R`Find the value of $\dfrac{1}{2\cdot4}+\dfrac{1}{4\cdot6}+\dfrac{1}{6\cdot8}+\cdots+\dfrac{1}{48\cdot50}$. Write your answer as a fraction in simplest form.`, ans:'6/25' },
{ id:6, type:'mc', q:R`What is the value of $\left(-\dfrac12\right)^2:\left(-\dfrac12\right)^4$?`,
  opts:[R`$4$`,R`$-4$`,R`$\dfrac14$`,R`$-\dfrac14$`], ans:'A' },
{ id:7, type:'fill', q:R`Find $x$ if $3^{x+2}-3^{x}=72$.`, ans:'2' },
/* ---- Số thực ---- */
{ id:8, type:'mc', q:R`What is the value of $\sqrt{1.44}-\sqrt{\dfrac{4}{25}}+\sqrt{(-5)^2}$?`,
  opts:[R`$5.8$`,R`$4.2$`,R`$6.6$`,R`$-3.8$`], ans:'A' },
{ id:9, type:'fill', q:R`How many integers $x$ satisfy $-\sqrt{21}<x<\sqrt{60}$?`, ans:'12' },
{ id:10, type:'mc', q:R`Which of the following numbers becomes $7.06$ when it is rounded to the nearest hundredth?`,
  opts:[R`$7.0549$`,R`$7.0551$`,R`$7.0449$`,R`$7.0650$`], ans:'B' },
{ id:11, type:'fill', q:R`Find the product of all values of $x$ that satisfy $|3x+2|=10$. Write your answer as a fraction.`, ans:'-32/3' },
{ id:12, type:'fill', q:R`Find the smallest value of $|x-1|+|x-4|+|x-10|$.`, ans:'9' },
{ id:13, type:'mc', q:R`Which of the following numbers is a real number that is <i>not</i> rational?`,
  opts:[R`$\sqrt{\dfrac{25}{9}}$`,R`$0.1(2)$`,R`$-\sqrt{50}$`,R`$3.14$`], ans:'C' },
{ id:14, type:'fill', q:R`How many natural numbers $n$ satisfy $\sqrt{30}<n<\sqrt{150}$?`, ans:'7' },
/* ---- Góc đặc biệt, hai đường thẳng song song ---- */
{ id:15, type:'mc', q:R`Two angles are complementary, and one of them is $2$ times the other. What is the measure of the smaller angle?`,
  opts:[R`$20^\circ$`,R`$30^\circ$`,R`$40^\circ$`,R`$45^\circ$`], ans:'B' },
{ id:16, type:'fill', q:R`Lines $AB$ and $CD$ intersect at $O$ and $\widehat{AOC}=40^\circ$. $On$ is the bisector of $\widehat{BOC}$. Find $\widehat{AOn}$ in degrees.`, ans:'110' },
{ id:17, type:'mc', q:R`Two parallel lines are cut by a transversal. Two same-side interior angles differ by $40^\circ$. What is the measure of the smaller angle?`,
  opts:[R`$60^\circ$`,R`$70^\circ$`,R`$80^\circ$`,R`$110^\circ$`], ans:'B' },
{ id:18, type:'fill', q:R`In the figure, $Ax \parallel By$, $\widehat{xAC}=110^\circ$ and $\widehat{yBC}=125^\circ$. Find $\widehat{ACB}$ in degrees.`, ans:'125', fig:parallelFig(110,125) },
{ id:19, type:'fill', q:R`Eight different lines pass through the same point $O$. How many pairs of vertical angles are formed? (Do not count straight angles.)`, ans:'56' },
{ id:20, type:'mc', q:R`In a plane, which of the following statements is <i>false</i>?`,
  opts:[R`If two lines are parallel to a third line, then they are parallel to each other.`,R`Through a point outside a line there is exactly one line parallel to the given line.`,R`If a transversal makes equal alternate interior angles with two lines, then the two lines are parallel.`,R`If two lines are cut by a transversal, then the corresponding angles are equal.`], ans:'D' },
{ id:21, type:'fill', q:R`Angle $A$ is $20^\circ$ less than $3$ times its supplement. Find the measure of $\widehat{A}$ in degrees.`, ans:'130' },
{ id:22, type:'fill', q:R`Two parallel lines are cut by a transversal. Two corresponding angles measure $(3x+10)^\circ$ and $(5x-30)^\circ$. Find the measure of one of these angles in degrees.`, ans:'70' },
/* ---- Toán 6 nâng cao ---- */
{ id:23, type:'mc', q:R`How many two-digit prime numbers have units digit $7$?`,
  opts:[R`$4$`,R`$5$`,R`$6$`,R`$7$`], ans:'B' },
{ id:24, type:'fill', q:R`Find the smallest natural number that leaves remainder $1$ when divided by $4$, by $5$ and by $6$, and is divisible by $7$.`, ans:'301' },
{ id:25, type:'fill', q:R`The product of two natural numbers is $1008$ and their least common multiple is $168$. What is their greatest common divisor?`, ans:'6' },
{ id:26, type:'fill', q:R`There are $12$ points in a plane. Exactly $4$ of them lie on one line, and no other three of the points lie on a line. How many different lines can be drawn through pairs of these points?`, ans:'61' },
{ id:27, type:'fill', q:R`What is the units digit of $3^{2025}$?`, ans:'3' },
{ id:28, type:'fill', q:R`How many positive divisors does $240$ have?`, ans:'20' },
{ id:29, type:'fill', q:R`A farm has chickens and rabbits. There are $36$ heads and $100$ legs in total. How many rabbits are there?`, ans:'14' },
{ id:30, type:'fill', q:R`Find the value of $1-2+3-4+\cdots+99-100$.`, ans:'-50' },
]; })();
