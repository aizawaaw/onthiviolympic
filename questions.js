/* Ngân hàng câu hỏi — nguồn: De_vong_truong_1_xao_tron.pdf + Dap_an_vong_truong_1_xao_tron.pdf
 * type: 'mc' (trắc nghiệm: opts + ans là chữ A-D) | 'fill' (điền: ans là chuỗi số, chấp nhận 7, 2.5, -1/2026...)
 * Công thức viết bằng LaTeX trong $...$ (hiển thị bằng KaTeX).
 * Lưu ý: đáp án các câu 3, 6, 9, 11, 19 trong file đáp án KHÔNG khớp đề; đã tự giải lại (xem 'note').
 */
const R = String.raw;
const QUESTIONS = [
{ id:1, type:'mc', q:R`The exterior angles at vertices $A$ and $B$ of $\triangle ABC$ measure $110^\circ$ and $130^\circ$. What is the measure of $\widehat{C}$?`,
  opts:[R`$50^\circ$`,R`$60^\circ$`,R`$70^\circ$`,R`$120^\circ$`], ans:'B' },
{ id:2, type:'mc', q:R`What is the value of $\left(-\dfrac12\right)^3\cdot 16+\dfrac34 : 0.25$?`,
  opts:[R`$-5$`,R`$-1$`,R`$5$`,R`$1$`], ans:'D' },
{ id:3, type:'fill', q:R`How many prime numbers are there between $30$ and $60$?`, ans:'7',
  note:'Đáp án trong file (-12) thuộc đề khác; tự giải: 31, 37, 41, 43, 47, 53, 59.' },
{ id:4, type:'mc', q:R`What is the value of $\sqrt{0.36}+\sqrt{\dfrac{25}{16}}-\sqrt{(-3)^2}$?`,
  opts:[R`$-1.15$`,R`$4.85$`,R`$1.15$`,R`$-2.35$`], ans:'A' },
{ id:5, type:'mc', q:R`Which of the following statements is <i>false</i>?`,
  opts:[R`Two vertical angles are equal.`,R`Two angles that form a linear pair add up to $180^\circ$.`,
        R`If a line is perpendicular to one of two parallel lines, then it is also perpendicular to the other.`,R`Two equal angles are vertical angles.`], ans:'D' },
{ id:6, type:'fill', q:R`Find $x$ if $\dfrac23x-\dfrac14=\dfrac12x+\dfrac16$. Write your answer as a decimal.`, ans:'2.5',
  note:'Đáp án trong file (1/6) thuộc đề khác; tự giải: x/6 = 5/12.' },
{ id:7, type:'mc', q:R`Which of the following fractions can be written as a terminating decimal?`,
  opts:[R`$\dfrac{7}{12}$`,R`$\dfrac{5}{14}$`,R`$\dfrac{9}{40}$`,R`$\dfrac{4}{15}$`], ans:'C' },
{ id:8, type:'fill', q:R`The five-digit number $\overline{25a4b}$ is divisible by 2, by 5 and by 9. Find the digit $a$.`, ans:'7' },
{ id:9, type:'fill', q:R`The angles $\widehat{xOy}$ and $\widehat{yOz}$ form a linear pair. $Om$ is the bisector of $\widehat{xOy}$ and $On$ is the bisector of $\widehat{yOz}$. Find $\widehat{mOn}$ in degrees.`, ans:'90',
  note:'Đáp án trong file (100) thuộc đề khác; hai tia phân giác của cặp góc kề bù vuông góc nhau.' },
{ id:10, type:'mc', q:R`How many integers $x$ satisfy $-\dfrac53<x<\dfrac{17}{4}$?`,
  opts:[R`$6$`,R`$5$`,R`$7$`,R`$8$`], ans:'A' },
{ id:11, type:'fill', q:R`How many of the following numbers are irrational?<br>$\sqrt4$; &nbsp;$\sqrt5$; &nbsp;$0.(3)$; &nbsp;$\pi$; &nbsp;$\sqrt{\dfrac{9}{16}}$; &nbsp;$-\sqrt{11}$`, ans:'3',
  note:'Đáp án trong file (-1.25) thuộc đề khác; vô tỉ: √5, π, −√11.' },
{ id:12, type:'mc', q:R`How many positive divisors does $360$ have?`,
  opts:[R`$24$`,R`$18$`,R`$12$`,R`$36$`], ans:'A' },
{ id:13, type:'mc', q:R`Two lines $xx'$ and $yy'$ intersect at $O$ and $\widehat{xOy}=4\,\widehat{x'Oy}$. What is the measure of $\widehat{x'Oy'}$?`,
  opts:[R`$36^\circ$`,R`$72^\circ$`,R`$144^\circ$`,R`$108^\circ$`], ans:'C' },
{ id:14, type:'mc', q:R`Which of the following numbers becomes $3.14$ when it is rounded to the nearest hundredth?`,
  opts:[R`$3.1462$`,R`$3.1349$`,R`$3.1438$`,R`$3.1450$`], ans:'C' },
{ id:15, type:'fill', q:R`Find $x$ if $(2x-1)^3=-\dfrac{27}{8}$. Write your answer as a decimal.`, ans:'-0.25' },
{ id:16, type:'fill', q:R`Class 7C has fewer than $50$ students. When the students form groups of $3$, of $4$ or of $6$, there is always $1$ student left over. When they form groups of $7$, nobody is left over. How many students are in class 7C?`, ans:'49' },
{ id:17, type:'fill', q:R`In the figure, $Ax \parallel By$, $\widehat{xAC}=130^\circ$ and $\widehat{yBC}=140^\circ$. Find $\widehat{ACB}$ in degrees.`, ans:'90',
  fig:`<svg viewBox="0 0 300 160" width="300" role="img" aria-label="Hình vẽ câu 17"><g fill="none" stroke="currentColor" stroke-width="1.6">
    <line x1="120" y1="25" x2="270" y2="25"/><line x1="120" y1="135" x2="270" y2="135"/>
    <line x1="120" y1="25" x2="70" y2="80"/><line x1="70" y1="80" x2="120" y2="135"/>
    <path d="M140 25 A20 20 0 0 1 107.1 40.3"/><path d="M140 135 A20 20 0 0 0 104.7 122.1"/></g>
    <g fill="currentColor" font-size="14" font-style="italic"><text x="114" y="17">A</text><text x="114" y="153">B</text><text x="50" y="85">C</text>
    <text x="276" y="30">x</text><text x="276" y="140">y</text><text x="145" y="48" font-style="normal" font-size="12">130°</text><text x="145" y="122" font-style="normal" font-size="12">140°</text></g></svg>` },
{ id:18, type:'mc', q:R`Which of the following numbers is the greatest?`,
  opts:[R`$2^{30}$`,R`$3^{20}$`,R`$4^{14}$`,R`$5^{12}$`], ans:'B' },
{ id:19, type:'fill', q:R`The numbers $x$ and $y$ satisfy $|x-2|+|y+3|=0$. Find the value of $x^2+y$.`, ans:'1',
  note:'Đáp án trong file (3) thuộc đề khác; x=2, y=−3 nên x²+y = 1.' },
{ id:20, type:'fill', q:R`A tank is full of water. On the first day, $\dfrac13$ of the water is used. On the second day, $\dfrac35$ of the remaining water is used, and then $120$ litres are left. How many litres does the tank hold when it is full?`, ans:'450' },
{ id:21, type:'fill', q:R`Line $c$ cuts two parallel lines $a$ and $b$ at $A$ and $B$. One of the four angles at $A$ is $5$ times one of the four angles at $B$. Find the measure, in degrees, of the larger of these two angles.`, ans:'150' },
{ id:22, type:'fill', q:R`How many integers lie between $-\sqrt{30}$ and $\sqrt{50}$?`, ans:'13' },
{ id:23, type:'fill', q:R`Find the natural number $n$ such that $2^n+2^{n+3}=144$.`, ans:'4' },
{ id:24, type:'fill', q:R`Two natural numbers have a greatest common divisor of $12$ and a product of $2160$. What is their least common multiple?`, ans:'180' },
{ id:25, type:'fill', q:R`Six different lines pass through the same point $O$. How many pairs of vertical angles are formed? (Do not count straight angles.)`, ans:'30' },
{ id:26, type:'fill', q:R`Find the value of $0.(3)+0.(12)\cdot 3.3$. Write your answer as a fraction in simplest form.`, ans:'11/15' },
{ id:27, type:'fill', q:R`There are $15$ points in a plane. Exactly $5$ of them lie on one line, and no other three of the points lie on a line. How many different lines can be drawn through pairs of these points?`, ans:'96' },
{ id:28, type:'fill', q:R`Find the value of $\left(\dfrac12-1\right)\cdot\left(\dfrac13-1\right)\cdot\left(\dfrac14-1\right)\cdot\ldots\cdot\left(\dfrac1{2026}-1\right)$. Write your answer as a fraction.`, ans:'-1/2026' },
{ id:29, type:'fill', q:R`In $\triangle ABC$, $\widehat{A}=80^\circ$. The bisectors of the exterior angles at $B$ and $C$ meet at $K$. Find $\widehat{BKC}$ in degrees.`, ans:'50' },
{ id:30, type:'fill', q:R`What is the units digit of $1+3+3^2+3^3+\cdots+3^{2025}$?`, ans:'4' },
];
