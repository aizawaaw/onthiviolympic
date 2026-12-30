/* Ôn thi vòng thành phố – Đề 7, 8, 9: lọc ý tưởng từ bộ "10 đề luyện thi Violympic Toán bằng tiếng Anh" (vòng cấp phường/xã), viết lại lời văn, số liệu và lời giải.
 * Đã bỏ phần ngoài học kì 1: bất đẳng thức tam giác, lăng trụ, đại lượng tỉ lệ, dãy tỉ số bằng nhau. Nạp SAU questions10.js (dùng mkExam, FIG10).
 * Mỗi dòng: [mức, loại, câu hỏi, đáp án, bài, lời giải, phương án, hình]. Mỗi đề 10 trắc nghiệm + 20 điền; mỗi mức có 9-9-9-3 câu.
 */
const [QUESTIONS_C7, QUESTIONS_C8, QUESTIONS_C9] = (() => { const R = String.raw, { pieFig, lineFig, svg, ln, tx, arc, IT, rad } = FIG10;
const T6P = 'Toán 6. Tỉ số và tỉ số phần trăm', T6F = 'Toán 6. Hai bài toán về phân số', T6D = 'Toán 6. Tính toán với số thập phân', T6B = 'Toán 6. Bội chung và bội chung nhỏ nhất', T6S = 'Toán 6. Tỉ lệ xích', T5V = 'Toán 5. Thể tích hình hộp chữ nhật', T5S = 'Toán 5. Quãng đường, vận tốc, thời gian';

const rayFig = (() => {   // Px // Qy cùng chiều, R nằm giữa: góc xPR = 34°, góc yQR = 49°
  const P=[45,25], Q=[45,165], w=140/(Math.tan(rad(34))+Math.tan(rad(49))), r=[45+w,25+w*Math.tan(rad(34))];
  return svg(260,190, ln(P,[225,25])+ln(Q,[225,165])+ln(P,r)+ln(r,Q)+arc(P,-34,0,30)+arc(Q,0,49,26)+arc(r,146,229,14),
    tx(28,24,'P',IT)+tx(231,30,'x',IT)+tx(27,176,'Q',IT)+tx(231,170,'y',IT)+tx(r[0]+9,r[1]+5,'R',IT)+tx(80,42,'34°','font-size="12"')+tx(75,153,'49°','font-size="12"')+tx(r[0]-30,r[1]+5,'?','font-size="13" font-weight="700"'), 'Point R between two parallel rays Px and Qy');
})();

const E7 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which of the following is a rational number whose decimal expansion never terminates?`,'C',5,R`$0.353535\ldots=0.(35)$ là số thập phân vô hạn tuần hoàn nên là số hữu tỉ.
$\sqrt7$ và $0.1212212221\ldots$ (không có chu kì) là số vô tỉ; $0.625$ là số thập phân hữu hạn.`,[R`$\sqrt7$`,R`$0.1212212221\ldots$`,R`$0.353535\ldots$`,R`$0.625$`]],
[1,'fill',R`A point lies exactly halfway between $-0.9$ and $-0.3$ on the number line. What number does it represent?`,'-0.6',1,R`Khoảng cách giữa hai điểm là $-0.3-(-0.9)=0.6$, một nửa là $0.3$.
Số cần tìm: $-0.9+0.3=-0.6$.`],
[1,'mc',R`Which of the following equalities is exactly true?`,'B',6,R`$0.8^2=0.64$ và $0.8>0$ nên $\sqrt{0.64}=0.8$ là đẳng thức đúng.
$\sqrt3$, $\sqrt2$, $\pi$ là số vô tỉ nên không thể bằng đúng một số thập phân hữu hạn.`,[R`$\sqrt3=1.73$`,R`$\sqrt{0.64}=0.8$`,R`$\sqrt2=1.414$`,R`$\pi=3.14$`]],
[1,'fill',R`The temperature of a freezer rises from $-16.5^\circ$C to $-7.8^\circ$C. By how many degrees Celsius does it rise?`,'8.7',2,R`Số độ tăng: $-7.8-(-16.5)=-7.8+16.5=8.7$.`],
[1,'fill',R`A right angle is divided into three angles. Two of them are equal and the third is $15^\circ$ larger than each of them. Find the largest angle in degrees.`,'40',8,R`Gọi mỗi góc trong hai góc bằng nhau là $x$, góc còn lại là $x+15^\circ$.
$x+x+x+15^\circ=90^\circ$ nên $3x=75^\circ$, $x=25^\circ$.
Góc lớn nhất: $25^\circ+15^\circ=40^\circ$.`],
[1,'fill',R`A sector of a pie chart has a central angle of $72^\circ$. What percentage of the whole does it represent? (Write the number only.)`,'20',18,R`Cả hình tròn là $360^\circ$, ứng với $100\%$.
Tỉ số phần trăm: $\dfrac{72}{360}\cdot100\%=20\%$.`],
[1,'mc',R`Given $\triangle KLM=\triangle RST$. Which angle is equal to $\widehat{LMK}$?`,'C',13,R`Các đỉnh tương ứng: $K\to R$, $L\to S$, $M\to T$.
Góc $LMK$ có đỉnh $M$ nên bằng góc có đỉnh $T$: $\widehat{LMK}=\widehat{STR}$.`,[R`$\widehat{RST}$`,R`$\widehat{TRS}$`,R`$\widehat{STR}$`,R`$\widehat{KLM}$`]],
[1,'fill',R`How many integers $n$ satisfy $-4.3<n\le2$?`,'7',7,R`Các số nguyên thoả mãn: $-4;-3;-2;-1;0;1;2$.
Có $7$ số.`],
[1,'mc',R`Which expression is equal to $-4\cdot(3-x)$?`,'D',4,R`Nhân $-4$ với từng số hạng trong ngoặc: $-4\cdot3-(-4)\cdot x=-12+4x$.`,[R`$-12-4x$`,R`$12+4x$`,R`$-12-x$`,R`$-12+4x$`]],
/* ----- mức 2 ----- */
[2,'fill',R`The ratio of red paint to white paint in a mixture is $3:5$. There are $40$ litres of white paint. How many litres of paint are there in the whole mixture?`,'64',T6P,R`Lượng sơn đỏ bằng $\dfrac35$ lượng sơn trắng: $40\cdot\dfrac35=24$ (lít).
Cả hỗn hợp: $24+40=64$ (lít).`],
[2,'mc',R`Which of the following decimals is closest to $\sqrt{15}$?`,'B',6,R`$3.8^2=14.44$; $3.9^2=15.21$ nên $3.8<\sqrt{15}<3.9$.
$3.85^2=14.8225<15$ nên $\sqrt{15}>3.85$, tức là $\sqrt{15}$ gần $3.9$ hơn $3.8$.`,[R`$3.8$`,R`$3.9$`,R`$4.0$`,R`$3.7$`]],
[2,'fill',R`A club has $400$ thousand VND. It buys $9$ tickets at $42$ thousand VND each and pays $75$ thousand VND for transport. How many more thousand VND does the club need?`,'53',4,R`Tổng chi: $9\cdot42+75=378+75=453$ (nghìn đồng).
Còn thiếu: $453-400=53$ (nghìn đồng).`],
[2,'fill',R`A well-mixed drink of $24$ litres contains $6$ litres of juice. After $8$ litres of the drink are poured out, how many litres of juice remain?`,'4',T6F,R`Nước ép chiếm $\dfrac6{24}=\dfrac14$ lượng đồ uống.
Còn lại $24-8=16$ (lít) đồ uống, trong đó nước ép là $16\cdot\dfrac14=4$ (lít).`],
[2,'mc',R`Which of the following rational numbers lies between $2.03$ and $2.04$?`,'B',1,R`Viết $2.03=2.030$ và $2.04=2.040$.
$2.030<2.034<2.040$; các số $2.045$, $2.304$, $2.043$ đều lớn hơn $2.040$.`,[R`$2.045$`,R`$2.034$`,R`$2.304$`,R`$2.043$`]],
[2,'fill',R`$\widehat{AOB}=128^\circ$. $OM$ is the bisector of $\widehat{AOB}$ and $ON$ is the bisector of $\widehat{MOB}$. Find $\widehat{AON}$ in degrees.`,'96',8,R`$\widehat{AOM}=\widehat{MOB}=128^\circ:2=64^\circ$.
$\widehat{MON}=64^\circ:2=32^\circ$.
$\widehat{AON}=\widehat{AOM}+\widehat{MON}=64^\circ+32^\circ=96^\circ$.`],
[2,'fill',R`Two intersecting lines form two adjacent angles of $(2x+20)^\circ$ and $(3x-10)^\circ$. Find $x$.`,'34',8,R`Hai góc này kề bù nên $(2x+20)+(3x-10)=180$.
$5x+10=180$, suy ra $5x=170$ và $x=34$.`],
[2,'mc',R`Which of the following numbers gives $6.3$ when rounded to the nearest tenth?`,'D',5,R`$6.25$ có chữ số hàng phần trăm là $5$ nên làm tròn lên thành $6.3$.
$6.24\approx6.2$; $6.249\approx6.2$; $6.35\approx6.4$.`,[R`$6.24$`,R`$6.35$`,R`$6.249$`,R`$6.25$`]],
[2,'fill',R`The line graph shows the water level of a river (in cm) from Monday to Friday. What is the difference in cm between the highest and the lowest levels?`,'35',19,R`Đọc biểu đồ: mức cao nhất là $55$ cm (Thứ Năm), mức thấp nhất là $20$ cm (Thứ Ba).
Chênh lệch: $55-20=35$ (cm).`,null,lineFig(['Mon','Tue','Wed','Thu','Fri'],[30,20,45,55,40],10,60,'Water level from Monday to Friday')],
/* ----- mức 3 ----- */
[3,'fill',R`A game starts at $0$ points. The changes $+\dfrac56$, $-\dfrac34$ and $+\dfrac12$ are each used exactly once, in any order. What is the greatest score that can appear at any moment? Write your answer as a fraction.`,'4/3',2,R`Điểm lớn nhất khi đã cộng cả hai số dương mà chưa cộng số âm.
$\dfrac56+\dfrac12=\dfrac56+\dfrac36=\dfrac86=\dfrac43$.`],
[3,'fill',R`A tank is $\dfrac15$ full. A pump adds $\dfrac1{10}$ of the tank per minute for $5$ minutes. Then a drain removes $\dfrac1{15}$ of the tank per minute. After how many minutes of draining is the tank $\dfrac3{10}$ full?`,'6',2,R`Sau khi bơm: $\dfrac15+5\cdot\dfrac1{10}=\dfrac2{10}+\dfrac5{10}=\dfrac7{10}$ (bể).
Phần cần tháo: $\dfrac7{10}-\dfrac3{10}=\dfrac25$ (bể).
Thời gian tháo: $\dfrac25:\dfrac1{15}=6$ (phút).`],
[3,'fill',R`Find the value of $\left(\dfrac32\cdot\dfrac43\cdot\dfrac54\cdot\ldots\cdot\dfrac{30}{29}\right):\dfrac14$.`,'60',2,R`Trong tích, tử của mỗi phân số rút gọn với mẫu của phân số đứng sau, còn lại $\dfrac{30}2=15$.
$15:\dfrac14=15\cdot4=60$.`],
[3,'fill',R`In triangle $ABC$, the bisector of angle $A$ meets $BC$ at $D$. The line through $D$ parallel to $AB$ meets $AC$ at $E$. If $AE=7$ cm and $AD+DE=19$ cm, find $AD$ in cm.`,'12',16,R`$DE\parallel AB$ nên $\widehat{ADE}=\widehat{BAD}$ (hai góc so le trong).
$AD$ là phân giác nên $\widehat{BAD}=\widehat{DAE}$, suy ra $\widehat{ADE}=\widehat{DAE}$.
Tam giác $ADE$ cân tại $E$ nên $DE=AE=7$ cm.
$AD=19-7=12$ (cm).`],
[3,'fill',R`What is the units digit of $7^{34}+2^{34}$?`,'3',3,R`$7^4=2401$ có chữ số tận cùng là $1$ nên $7^{34}=(7^4)^8\cdot7^2$ có chữ số tận cùng là $9$.
$2^4=16$ có chữ số tận cùng là $6$ nên $2^{34}=(2^4)^8\cdot2^2$ có chữ số tận cùng giống $6\cdot4=24$, là $4$.
$9+4=13$ nên chữ số tận cùng của tổng là $3$.`],
[3,'mc',R`Natural numbers $m$ and $n$ satisfy $2^m=8^n$ and $m+n=20$. What is the value of $2^{m-n}$?`,'C',3,R`$8^n=(2^3)^n=2^{3n}$ nên $m=3n$.
$3n+n=20$ nên $n=5$, $m=15$.
$2^{m-n}=2^{10}=1024$.`,[R`$256$`,R`$512$`,R`$1024$`,R`$4096$`]],
[3,'fill',R`In triangle $ABC$, $\widehat{A}=76^\circ$. The bisectors of angles $B$ and $C$ meet at $I$. Find $\widehat{BIC}$ in degrees.`,'128',12,R`$\widehat{B}+\widehat{C}=180^\circ-76^\circ=104^\circ$.
$\widehat{IBC}+\widehat{ICB}=104^\circ:2=52^\circ$.
$\widehat{BIC}=180^\circ-52^\circ=128^\circ$.`],
[3,'mc',R`Triangle $ABC$ has $AB=AC$, $BC=10$ cm and perimeter $34$ cm. Its exterior angle at $A$ is $130^\circ$. Which of the following is correct?`,'A',16,R`Góc ngoài tại $A$ bằng $\widehat{B}+\widehat{C}=130^\circ$, mà $\widehat{B}=\widehat{C}$ nên $\widehat{B}=65^\circ$.
$AB=(34-10):2=12$ (cm).`,[R`$\widehat{B}=65^\circ$, $AB=12$ cm`,R`$\widehat{B}=50^\circ$, $AB=12$ cm`,R`$\widehat{B}=65^\circ$, $AB=10$ cm`,R`$\widehat{B}=25^\circ$, $AB=12$ cm`]],
[3,'mc',R`A map has a scale of $1:900$. All lengths on the map are enlarged to $180\%$ of their original size. What is the new scale?`,'A',T6S,R`$1$ cm trên bản đồ cũ ứng với $900$ cm thực tế.
Sau khi phóng to, $1.8$ cm trên bản đồ mới ứng với $900$ cm thực tế, nên $1$ cm ứng với $900:1.8=500$ (cm).
Tỉ lệ mới là $1:500$.`,[R`$1:500$`,R`$1:1620$`,R`$1:720$`,R`$1:450$`]],
/* ----- mức 4 ----- */
[4,'fill',R`In a survey of $90$ pupils, each pupil chose one of $A$, $B$, $C$. In the pie chart, sector $A$ is $120^\circ$ and sector $B$ is $3$ times sector $C$. Then $9$ pupils changed from $B$ to $C$. In the new pie chart, how many degrees larger is sector $B$ than sector $C$?`,'48',18,R`Mỗi học sinh ứng với $360^\circ:90=4^\circ$.
Ban đầu $B$ và $C$ có tổng $360^\circ-120^\circ=240^\circ$, mà $B$ gấp $3$ lần $C$ nên $C=60^\circ$, $B=180^\circ$.
$9$ học sinh ứng với $36^\circ$: $B$ mới là $144^\circ$, $C$ mới là $96^\circ$.
Chênh lệch: $144^\circ-96^\circ=48^\circ$.`],
[4,'fill',R`Machine $P$ releases $4$ labels at the end of every $10$ seconds. Machine $Q$ releases $7$ labels at the end of every $15$ seconds. They start at the same time. After how many seconds do they first have at least $60$ labels in total?`,'75',T6B,R`$BCNN(10,15)=30$. Cứ $30$ giây, hai máy ra $3\cdot4+2\cdot7=26$ (nhãn).
Sau $60$ giây có $52$ nhãn.
Sau $70$ giây, máy $P$ thêm $4$ nhãn: $56$ nhãn.
Sau $75$ giây, máy $Q$ thêm $7$ nhãn: $63$ nhãn, lần đầu đạt ít nhất $60$ nhãn.`],
[4,'fill',R`Point $D$ lies on side $BC$ of triangle $ABC$ such that $AB=AD=DC$ and $\widehat{BAD}=52^\circ$. Find $\widehat{BAC}$ in degrees.`,'84',16,R`Tam giác $ABD$ cân tại $A$ nên $\widehat{ADB}=(180^\circ-52^\circ):2=64^\circ$.
$\widehat{ADB}$ là góc ngoài tại $D$ của tam giác $ADC$ nên $\widehat{DAC}+\widehat{C}=64^\circ$.
Tam giác $ADC$ cân tại $D$ nên $\widehat{DAC}=\widehat{C}=32^\circ$.
$\widehat{BAC}=52^\circ+32^\circ=84^\circ$.`],
];

const E8 = [
/* ----- mức 1 ----- */
[1,'fill',R`Calculate $1.25-\dfrac38$. Write your answer as a fraction.`,'7/8',2,R`$1.25=\dfrac54=\dfrac{10}8$.
$\dfrac{10}8-\dfrac38=\dfrac78$.`],
[1,'mc',R`What is the reciprocal of the opposite number of $\dfrac58$?`,'C',2,R`Số đối của $\dfrac58$ là $-\dfrac58$.
Số nghịch đảo của $-\dfrac58$ là $-\dfrac85$.`,[R`$\dfrac85$`,R`$-\dfrac58$`,R`$-\dfrac85$`,R`$\dfrac58$`]],
[1,'fill',R`Find the value of $|x+4|+|x|$ when $x=-9$.`,'14',7,R`$|-9+4|+|-9|=|-5|+9=5+9=14$.`],
[1,'mc',R`In a plane, two distinct lines $a$ and $b$ are both perpendicular to line $c$. Which statement is true?`,'A',9,R`Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau, nên $a\parallel b$.`,[R`$a\parallel b$`,R`$a\perp b$`,R`$a$ and $b$ coincide`,R`$a$ and $b$ meet at one point`]],
[1,'fill',R`Two lines intersect and one of the angles formed is $124^\circ$. Find the difference in degrees between the largest and the smallest of the four angles.`,'68',8,R`Bốn góc gồm hai góc $124^\circ$ (đối đỉnh) và hai góc $180^\circ-124^\circ=56^\circ$ (kề bù).
Hiệu: $124^\circ-56^\circ=68^\circ$.`],
[1,'fill',R`A school has $500$ pupils. $30\%$ of them join clubs, and $40\%$ of the club members play chess. How many pupils play chess in the clubs?`,'60',T6P,R`Số học sinh tham gia câu lạc bộ: $500\cdot30\%=150$.
Số học sinh chơi cờ: $150\cdot40\%=60$.`],
[1,'mc',R`What is the value of $\sqrt{0.0144}$?`,'D',6,R`$0.12^2=0.0144$ và $0.12>0$ nên $\sqrt{0.0144}=0.12$.`,[R`$1.2$`,R`$0.012$`,R`$0.072$`,R`$0.12$`]],
[1,'fill',R`Find $x$, given that $3.2-x=4.85$.`,'-1.65',4,R`$x=3.2-4.85=-1.65$.`],
[1,'mc',R`Triangles $ABC$ and $DEF$ have $\widehat{B}=\widehat{E}$ and $\widehat{C}=\widehat{F}$. Which additional condition makes them congruent by the angle–side–angle case?`,'B',14,R`Trường hợp góc – cạnh – góc cần cạnh xen giữa hai góc bằng nhau.
Cạnh xen giữa góc $B$ và góc $C$ là $BC$; cạnh xen giữa góc $E$ và góc $F$ là $EF$. Vậy cần $BC=EF$.`,[R`$AB=DE$`,R`$BC=EF$`,R`$AC=DF$`,R`$AB=EF$`]],
/* ----- mức 2 ----- */
[2,'fill',R`A strip of $3.2$ m is cut down to $2$ m. What fraction of the original length is removed? Write your answer in simplest form.`,'3/8',T6P,R`Phần cắt bỏ: $3.2-2=1.2$ (m).
Tỉ số với độ dài ban đầu: $\dfrac{1.2}{3.2}=\dfrac{12}{32}=\dfrac38$.`],
[2,'fill',R`Lan spends $\dfrac15$ of her money, and then $\dfrac14$ of the money left. What fraction of the original money does she still have?`,'3/5',2,R`Sau lần một còn $1-\dfrac15=\dfrac45$ số tiền.
Sau lần hai còn $\dfrac45\cdot\left(1-\dfrac14\right)=\dfrac45\cdot\dfrac34=\dfrac35$ số tiền ban đầu.`],
[2,'mc',R`Which of the following comparisons is correct?`,'C',7,R`$48<49$ nên $\sqrt{48}<\sqrt{49}=7$: đúng.
$\sqrt{50}>\sqrt{49}=7$; $\sqrt{35}<\sqrt{36}=6$; $\sqrt{35}<\sqrt{48}$ nên các phương án còn lại sai.`,[R`$\sqrt{50}<7$`,R`$\sqrt{35}>6$`,R`$\sqrt{48}<7$`,R`$\sqrt{35}>\sqrt{48}$`]],
[2,'fill',R`A transversal cuts lines $a$ and $b$. Two consecutive interior angles are $(4x+9)^\circ$ and $(3x+17)^\circ$. Find $x$ so that $a\parallel b$.`,'22',10,R`Khi $a\parallel b$, hai góc trong cùng phía bù nhau (suy ra từ hai góc so le trong bằng nhau và hai góc kề bù).
$(4x+9)+(3x+17)=180$ nên $7x=154$, $x=22$.`],
[2,'fill',R`The total on a bill is $96.2$ dollars, but an item of $48$ dollars was entered as $4.8$ dollars by mistake. What is the correct total in dollars?`,'139.4',T6D,R`Số tiền ghi thiếu: $48-4.8=43.2$ (đô la).
Tổng đúng: $96.2+43.2=139.4$ (đô la).`],
[2,'mc',R`Two triangles with equal corresponding angles are not always congruent. Which pair of triangles shows this?`,'B',13,R`Hai tam giác đều cạnh $4$ cm và $6$ cm có các góc đều bằng $60^\circ$ nhưng các cạnh không bằng nhau nên không bằng nhau.
Các cặp còn lại hoặc bằng nhau, hoặc có các góc tương ứng không bằng nhau.`,[R`Two equilateral triangles with side $4$ cm`,R`Two equilateral triangles with sides $4$ cm and $6$ cm`,R`Two triangles with sides $3$ cm, $4$ cm, $5$ cm`,R`An equilateral triangle and a right triangle`]],
[2,'fill',R`Given $\triangle ABC=\triangle DEF$, $AB=9$ cm, $BC=11$ cm and $DF=14$ cm. Find the perimeter of triangle $ABC$ in cm.`,'34',13,R`$\triangle ABC=\triangle DEF$ nên $AC=DF=14$ cm.
Chu vi: $9+11+14=34$ (cm).`],
[2,'mc',R`In a survey of $60$ pupils, the percentage of pupils who chose football is $18\%$ after rounding to the nearest percent. How many pupils chose football?`,'B',5,R`$\dfrac{11}{60}\cdot100\%=18.(3)\%\approx18\%$.
Với $12$ học sinh là $20\%$; $10$ học sinh là $16.(6)\%\approx17\%$; $9$ học sinh là $15\%$.`,[R`$12$`,R`$11$`,R`$10$`,R`$9$`]],
[2,'fill',R`The line graph shows the temperature (in $^\circ$C) at four times of a day. What is the average of the four temperatures in $^\circ$C?`,'20',19,R`Đọc biểu đồ: $16$; $22$; $24$; $18$ ($^\circ$C).
Trung bình: $(16+22+24+18):4=80:4=20$ ($^\circ$C).`,null,lineFig(['7 h','10 h','13 h','19 h'],[16,22,24,18],4,28,'Temperature at four times of a day')],
/* ----- mức 3 ----- */
[3,'fill',R`A number $x$ lies between $-7$ and $8$ on the number line. Its distance from $-7$ is twice its distance from $8$. Find $x$.`,'3',7,R`Khoảng cách từ $-7$ đến $8$ là $15$, chia thành $2+1=3$ phần bằng nhau, mỗi phần $5$.
$x$ cách $-7$ hai phần: $x=-7+2\cdot5=3$.`],
[3,'fill',R`Nam rides at $10$ km/h. $40$ minutes later, Minh starts from the same place and follows him at $15$ km/h. How many minutes after Minh starts does he catch up with Nam?`,'80',T5S,R`Trong $40$ phút, tức $\dfrac23$ giờ, Nam đi được $10\cdot\dfrac23=\dfrac{20}3$ (km).
Mỗi giờ Minh đến gần Nam thêm $15-10=5$ (km).
Thời gian đuổi kịp: $\dfrac{20}3:5=\dfrac43$ (giờ), tức $80$ phút.`],
[3,'mc',R`A plus sign or a minus sign is placed before each of the fractions $\dfrac12$, $\dfrac14$, $\dfrac16$, $\dfrac1{12}$. How many of the $16$ ways give a total of $0$?`,'C',2,R`Quy đồng: $\dfrac6{12}$; $\dfrac3{12}$; $\dfrac2{12}$; $\dfrac1{12}$, tổng là $\dfrac{12}{12}$.
Tổng bằng $0$ khi các số mang dấu cộng có tổng $\dfrac6{12}$, tức là chọn trong $6;3;2;1$ các số có tổng $6$: $\{6\}$ hoặc $\{3;2;1\}$.
Có $2$ cách.`,[R`$0$`,R`$1$`,R`$2$`,R`$4$`]],
[3,'fill',R`Each volunteer packs $6$ boxes per hour. $8$ volunteers work for $30$ minutes, then $3$ of them leave. How many more minutes do the others need so that $99$ boxes are packed in total?`,'150',T5S,R`Trong $30$ phút đầu: $8\cdot6\cdot\dfrac12=24$ (hộp).
Còn lại $99-24=75$ (hộp).
$5$ người mỗi giờ đóng được $5\cdot6=30$ (hộp) nên cần $75:30=2.5$ (giờ), tức $150$ phút.`],
[3,'fill',R`What is the sum of the first $30$ digits after the decimal point of $0.(4173)$?`,'110',5,R`Mỗi chu kì có $4$ chữ số với tổng $4+1+7+3=15$.
$30=4\cdot7+2$ nên có $7$ chu kì và hai chữ số $4$; $1$.
Tổng: $7\cdot15+4+1=110$.`],
[3,'fill',R`A library has $120$ books, and $50$ of them are in English. It only receives new books in Vietnamese. What is the least number of new books so that English books are at most $30\%$ of all books?`,'47',T6P,R`Cần $50\le30\%$ tổng số sách, tức tổng số sách ít nhất là $50:30\%=166.(6)$.
Tổng số sách là số tự nhiên nên ít nhất là $167$.
Số sách nhận thêm ít nhất: $167-120=47$ (cuốn).`],
[3,'mc',R`A cyclist travels $30$ km at $10$ km/h and returns along the same road at $15$ km/h. What is the average speed for the whole trip?`,'A',T5S,R`Thời gian đi: $30:10=3$ (giờ); thời gian về: $30:15=2$ (giờ).
Vận tốc trung bình: $(30+30):(3+2)=12$ (km/h).`,[R`$12$ km/h`,R`$12.5$ km/h`,R`$13$ km/h`,R`$25$ km/h`]],
[3,'fill',R`Points $B$ and $D$ lie on opposite sides of line $AC$. Given $\widehat{ABC}=47^\circ$, $\widehat{ADC}=73^\circ$ and $\widehat{BAC}+\widehat{CAD}=125^\circ$. Find $\widehat{BCA}+\widehat{ACD}$ in degrees.`,'115',12,R`Tổng các góc của hai tam giác $ABC$ và $ADC$ là $2\cdot180^\circ=360^\circ$.
$\widehat{BCA}+\widehat{ACD}=360^\circ-47^\circ-73^\circ-125^\circ=115^\circ$.`],
[3,'mc',R`Multiplying $x$ by $\dfrac34$ and then subtracting $\dfrac16$ gives the same result as adding $\dfrac13$ to $x$ and then doubling. What is the value of $x$?`,'D',4,R`$\dfrac34x-\dfrac16=2\left(x+\dfrac13\right)=2x+\dfrac23$.
$\dfrac34x-2x=\dfrac23+\dfrac16$, tức $-\dfrac54x=\dfrac56$.
$x=\dfrac56:\left(-\dfrac54\right)=-\dfrac23$.`,[R`$\dfrac23$`,R`$-\dfrac25$`,R`$-\dfrac32$`,R`$-\dfrac23$`]],
/* ----- mức 4 ----- */
[4,'fill',R`Class $A$ has $28$ pupils and $20$ of them passed a test. Class $B$ has $22$ pupils and $14$ of them passed. How many of the pupils in class $B$ who failed must pass the retest so that exactly $80\%$ of the pupils in both classes have passed?`,'6',T6P,R`Hai lớp có $28+22=50$ (học sinh); $80\%$ của $50$ là $40$ (học sinh).
Đã đạt: $20+14=34$ (học sinh).
Cần thêm $40-34=6$ học sinh (lớp $B$ có $8$ bạn chưa đạt nên điều này thực hiện được).`],
[4,'fill',R`In quadrilateral $ABCD$, $\widehat{A}=74^\circ$, $\widehat{C}=110^\circ$ and $\widehat{B}=\widehat{D}$. Diagonal $BD$ divides angle $B$ into two parts whose ratio is $3:5$. Find the larger part in degrees.`,'55',12,R`Đường chéo $BD$ chia tứ giác thành hai tam giác nên tổng bốn góc là $2\cdot180^\circ=360^\circ$.
$\widehat{B}=\widehat{D}=(360^\circ-74^\circ-110^\circ):2=88^\circ$.
Góc $B$ gồm $3+5=8$ phần bằng nhau, phần lớn là $88^\circ:8\cdot5=55^\circ$.`],
[4,'fill',R`The pie chart shows the choices of $120$ pupils. Then $12$ pupils changed from $C$ to $A$, and the sectors $A$ and $B$ were joined into one sector. Find the angle of the new sector in degrees.`,'234',18,R`Ban đầu $A$ có $120\cdot30\%=36$ (học sinh), $B$ có $120\cdot25\%=30$ (học sinh).
Sau khi đổi, $A$ có $36+12=48$ (học sinh). $A$ và $B$ gộp lại có $48+30=78$ (học sinh).
Góc ở tâm: $\dfrac{78}{120}\cdot360^\circ=234^\circ$.`,null,pieFig([['A',30,'30%'],['B',25,'25%'],['C',45,'45%']],'Pie chart: A 30%, B 25%, C 45%')],
];

const E9 = [
/* ----- mức 1 ----- */
[1,'mc',R`If $a$ is a positive rational number, which of the following is always greater than $a$?`,'C',2,R`$a:\dfrac23=\dfrac32a>a$ vì $a>0$ và $\dfrac32>1$.
$\dfrac34a<a$; $a:\dfrac54=\dfrac45a<a$; $a-0.1<a$.`,[R`$\dfrac34\cdot a$`,R`$a:\dfrac54$`,R`$a:\dfrac23$`,R`$a-0.1$`]],
[1,'mc',R`Round $29.996$ to the nearest hundredth.`,'B',5,R`Chữ số hàng phần nghìn là $6\ge5$ nên hàng phần trăm tăng thêm $1$: $29.99+0.01=30.00$.`,[R`$29.99$`,R`$30.00$`,R`$29.90$`,R`$30.01$`]],
[1,'fill',R`A natural number becomes $700$ when rounded to the nearest hundred. What is the smallest possible value of this number?`,'650',5,R`Các số tự nhiên làm tròn đến hàng trăm được $700$ là từ $650$ đến $749$.
Số nhỏ nhất là $650$.`],
[1,'fill',R`Four rays $OA$, $OB$, $OC$, $OD$ lie in this order around $O$ with $\widehat{AOB}=84^\circ$, $\widehat{BOC}=113^\circ$, $\widehat{COD}=71^\circ$ and $\widehat{DOA}=92^\circ$. Find $\widehat{AOC}$ in degrees (less than $180^\circ$).`,'163',8,R`Đi qua tia $OB$: $84^\circ+113^\circ=197^\circ>180^\circ$ nên không phải góc cần tìm.
Đi qua tia $OD$: $\widehat{AOC}=71^\circ+92^\circ=163^\circ$.`],
[1,'mc',R`Which of the following sums is a rational number?`,'D',6,R`$\sqrt5+(-\sqrt5)=0$ là số hữu tỉ.
$\sqrt7+\sqrt7=2\sqrt7$, $\sqrt2+1$ và $\sqrt2+\sqrt3$ đều là số vô tỉ.`,[R`$\sqrt2+\sqrt3$`,R`$\sqrt7+\sqrt7$`,R`$\sqrt2+1$`,R`$\sqrt5+(-\sqrt5)$`]],
[1,'fill',R`An account shows $-60$ thousand VND. After a deposit and a fee of $15$ thousand VND, it shows $25$ thousand VND. How many thousand VND were deposited?`,'100',4,R`Gọi số tiền nạp là $x$ (nghìn đồng): $-60+x-15=25$.
$x=25+60+15=100$.`],
[1,'fill',R`A cube has a volume of $343$ cm$^3$. Find the area of one face in cm$^2$.`,'49',3,R`$343=7^3$ nên cạnh của hình lập phương là $7$ cm.
Diện tích một mặt: $7^2=49$ (cm$^2$).`],
[1,'fill',R`Given $\triangle PQR=\triangle XYZ$, $\widehat{Q}=54^\circ$ and $\widehat{Z}=71^\circ$. Find $\widehat{P}$ in degrees.`,'55',13,R`$\triangle PQR=\triangle XYZ$ nên $\widehat{R}=\widehat{Z}=71^\circ$.
$\widehat{P}=180^\circ-54^\circ-71^\circ=55^\circ$.`],
[1,'mc',R`A transversal cuts two lines $a$ and $b$. Which pair of consecutive interior angles shows that $a\parallel b$?`,'B',9,R`Nếu hai góc trong cùng phía bù nhau thì hai góc so le trong bằng nhau, do đó $a\parallel b$.
Chỉ có $64^\circ+116^\circ=180^\circ$.`,[R`$75^\circ$ and $115^\circ$`,R`$64^\circ$ and $116^\circ$`,R`$90^\circ$ and $80^\circ$`,R`$97^\circ$ and $97^\circ$`]],
/* ----- mức 2 ----- */
[2,'fill',R`A shop charges a fee of $10\%$ only on the part of an order above $300$ thousand VND. An order is worth $450$ thousand VND. How many thousand VND must be paid in total?`,'465',T6P,R`Phần vượt quá $300$ nghìn đồng: $450-300=150$ (nghìn đồng).
Phí: $150\cdot10\%=15$ (nghìn đồng).
Tổng phải trả: $450+15=465$ (nghìn đồng).`],
[2,'fill',R`Given $a<0<b$, $|a|+|b|=9$ and $a+b=3$. Find the value of $a^2+b^2$.`,'45',7,R`$a<0<b$ nên $|a|=-a$, $|b|=b$, do đó $b-a=9$.
Kết hợp $b+a=3$: $2b=12$ nên $b=6$, $a=-3$.
$a^2+b^2=9+36=45$.`],
[2,'mc',R`An cycles $1.2$ km in $4$ minutes, rests for $2$ minutes, and then cycles $2.4$ km in $9$ minutes. What is his average speed for the whole trip, including the rest?`,'A',T5S,R`Tổng quãng đường: $1.2+2.4=3.6$ (km).
Tổng thời gian: $4+2+9=15$ (phút) $=0.25$ (giờ).
Vận tốc trung bình: $3.6:0.25=14.4$ (km/h).`,[R`$14.4$ km/h`,R`$16$ km/h`,R`$18$ km/h`,R`$24$ km/h`]],
[2,'fill',R`Thermometer $A$ always shows $0.8^\circ$C more than the true temperature. Thermometer $B$ always shows $0.6^\circ$C less than the true temperature. In the morning $A$ shows $-3^\circ$C; in the afternoon $B$ shows $4.5^\circ$C. By how many $^\circ$C does the true temperature rise?`,'8.9',2,R`Nhiệt độ thật buổi sáng: $-3-0.8=-3.8$ ($^\circ$C).
Nhiệt độ thật buổi chiều: $4.5+0.6=5.1$ ($^\circ$C).
Mức tăng: $5.1-(-3.8)=8.9$ ($^\circ$C).`],
[2,'fill',R`A recipe uses $80$ g of sugar for every $250$ g of flour. A cook has mixed $1000$ g of flour with $245$ g of sugar. How many more grams of sugar are needed to follow the recipe?`,'75',T6P,R`$1000$ g bột gấp $1000:250=4$ lần công thức nên cần $4\cdot80=320$ (g) đường.
Cần thêm: $320-245=75$ (g).`],
[2,'mc',R`A bag costs $300{,}000$ VND. Offer $1$: a $20\%$ discount, then a $28{,}000$ VND voucher. Offer $2$: a $30\%$ discount. Which offer is cheaper, and by how much?`,'B',T6P,R`Ưu đãi 1: $300\,000\cdot80\%-28\,000=212\,000$ (đồng).
Ưu đãi 2: $300\,000\cdot70\%=210\,000$ (đồng).
Ưu đãi 2 rẻ hơn $2\,000$ đồng.`,[R`Offer $1$, by $2{,}000$ VND`,R`Offer $2$, by $2{,}000$ VND`,R`Offer $2$, by $28{,}000$ VND`,R`The two prices are equal`]],
[2,'fill',R`A rectangular field of $60$ m by $40$ m is drawn as a rectangle of $12$ cm by $8$ cm. How many m$^2$ of the field does $1$ cm$^2$ of the drawing represent?`,'25',T6S,R`$1$ cm trên bản vẽ ứng với $60:12=5$ (m) thực tế.
$1$ cm$^2$ trên bản vẽ ứng với $5\cdot5=25$ (m$^2$).`],
[2,'mc',R`Lines $AB$ and $CD$ meet at $M$, the midpoint of both segments $AB$ and $CD$. Which case of congruence directly gives $\triangle AMC=\triangle BMD$?`,'C',14,R`$AM=BM$, $CM=DM$ (vì $M$ là trung điểm) và $\widehat{AMC}=\widehat{BMD}$ (hai góc đối đỉnh).
Góc bằng nhau xen giữa hai cặp cạnh bằng nhau nên đây là trường hợp cạnh – góc – cạnh.`,[R`side – side – side`,R`angle – side – angle`,R`side – angle – side`,R`hypotenuse – leg`]],
[2,'fill',R`The line graph shows the number of boxes in a store from Monday to Friday. Find the largest decrease between two consecutive days.`,'20',19,R`Đọc biểu đồ: $30$; $45$; $40$; $20$; $25$ (hộp).
Các lần giảm: Thứ Ba sang Thứ Tư giảm $45-40=5$; Thứ Tư sang Thứ Năm giảm $40-20=20$.
Mức giảm lớn nhất là $20$ (hộp).`,null,lineFig(['Mon','Tue','Wed','Thu','Fri'],[30,45,40,20,25],10,50,'Number of boxes from Monday to Friday')],
/* ----- mức 3 ----- */
[3,'fill',R`$15$ litres of a drink with $20\%$ juice are mixed with $5$ litres of a drink with $60\%$ juice. What percentage of the mixture is juice? (Write the number only.)`,'30',T6P,R`Lượng nước ép: $15\cdot20\%+5\cdot60\%=3+3=6$ (lít).
Cả hỗn hợp: $15+5=20$ (lít).
Tỉ số phần trăm: $\dfrac6{20}\cdot100\%=30\%$.`],
[3,'fill',R`For a trip of $d$ km, company $A$ charges $25+6d$ thousand VND and company $B$ charges $9+8d$ thousand VND. Find the smallest natural number $d$ for which company $A$ is cheaper.`,'9',4,R`Hiệu giá: $(9+8d)-(25+6d)=2d-16$ (nghìn đồng).
Hãng $A$ rẻ hơn khi $2d-16>0$, tức $2d>16$, $d>8$.
Số tự nhiên nhỏ nhất là $d=9$.`],
[3,'fill',R`A fraction with natural numerator and denominator lies strictly between $\dfrac13$ and $\dfrac38$. What is its smallest possible denominator?`,'11',1,R`Gọi phân số là $\dfrac ab$. $\dfrac13<\dfrac ab$ nên $b<3a$; $\dfrac ab<\dfrac38$ nên $8a<3b$, tức $b>\dfrac{8a}3$.
$a=1$: $2.(6)<b<3$; $a=2$: $5.(3)<b<6$; $a=3$: $8<b<9$: không có số tự nhiên $b$.
$a=4$: $10.(6)<b<12$ nên $b=11$. Với $a\ge5$ thì $b>\dfrac{40}3>13$.
Mẫu nhỏ nhất là $11$ (phân số $\dfrac4{11}$).`],
[3,'mc',R`Pens are sold in packs of $4$ for $50{,}000$ VND, or singly for $14{,}000$ VND each. A class needs exactly $23$ pens. How much can it save at most, compared with buying all pens singly?`,'A',4,R`Mua lẻ cả $23$ bút: $23\cdot14=322$ (nghìn đồng).
Mỗi hộp $4$ bút rẻ hơn mua lẻ $4\cdot14-50=6$ (nghìn đồng).
$23=4\cdot5+3$ nên mua được nhiều nhất $5$ hộp, tiết kiệm $5\cdot6=30$ (nghìn đồng).`,[R`$30{,}000$ VND`,R`$36{,}000$ VND`,R`$24{,}000$ VND`,R`$42{,}000$ VND`]],
[3,'fill',R`The average of five numbers is $26$. One of them, $15$, is replaced by $25$, and then a sixth number, $34$, is added. Find the average of the six numbers.`,'29',4,R`Tổng năm số ban đầu: $5\cdot26=130$.
Tổng mới: $130-15+25+34=174$.
Trung bình cộng của sáu số: $174:6=29$.`],
[3,'mc',R`A triangle has a perimeter of $37$ cm and its shortest side is $11$ cm. The other two sides are consecutive even numbers of centimetres. How long is the longest side?`,'C',T6D,R`Tổng hai cạnh còn lại: $37-11=26$ (cm).
Hai số chẵn liên tiếp hơn kém nhau $2$ nên cạnh dài nhất là $(26+2):2=14$ (cm).`,[R`$12$ cm`,R`$13$ cm`,R`$14$ cm`,R`$16$ cm`]],
[3,'fill',R`$76$ pupils form $20$ teams. Each team has either $3$ or $5$ pupils. What fraction of the pupils are in teams of $5$? Write your answer in simplest form.`,'10/19',T6P,R`Nếu cả $20$ đội đều có $3$ người thì có $60$ học sinh, thiếu $76-60=16$ (học sinh).
Mỗi đội $5$ người có thêm $2$ người nên có $16:2=8$ đội $5$ người, tức $40$ học sinh.
Tỉ số: $\dfrac{40}{76}=\dfrac{10}{19}$.`],
[3,'mc',R`Given that $5.47^2<30<5.48^2$. When $\sqrt{30}$ is replaced by $5.4$, the error $E=\sqrt{30}-5.4$ satisfies:`,'D',6,R`$5.47^2<30<5.48^2$ nên $5.47<\sqrt{30}<5.48$.
Trừ $5.4$: $0.07<\sqrt{30}-5.4<0.08$.`,[R`$0<E<0.01$`,R`$0.04<E<0.05$`,R`$0.47<E<0.48$`,R`$0.07<E<0.08$`]],
[3,'fill',R`In the figure, $Px\parallel Qy$, $\widehat{xPR}=34^\circ$ and $\widehat{yQR}=49^\circ$. Find $\widehat{PRQ}$ in degrees.`,'83',10,R`Qua $R$ kẻ đường thẳng song song với $Px$; khi đó nó cũng song song với $Qy$. Gọi $Rt$ là tia trên đường thẳng này nằm trong góc $PRQ$.
$\widehat{PRt}=\widehat{xPR}=34^\circ$ và $\widehat{QRt}=\widehat{yQR}=49^\circ$ (các cặp góc so le trong).
$\widehat{PRQ}=34^\circ+49^\circ=83^\circ$.`,null,rayFig],
/* ----- mức 4 ----- */
[4,'fill',R`A cube of side $5$ cm is painted on all six faces and then cut into cubes of side $1$ cm. What fraction of the small cubes have exactly one painted face?`,'54/125',3,R`Có $5^3=125$ hình lập phương nhỏ.
Trên mỗi mặt lớn, các hình có đúng một mặt được sơn nằm bên trong, không chạm cạnh: $3\cdot3=9$ (hình).
Sáu mặt có $6\cdot9=54$ (hình). Tỉ số: $\dfrac{54}{125}$.`],
[4,'fill',R`In triangle $ABC$, the bisectors of angles $B$ and $C$ meet at $I$. Given $\widehat{BIC}-\widehat{BAC}=56^\circ$, find $\widehat{BAC}$ in degrees.`,'68',12,R`$\widehat{IBC}+\widehat{ICB}=\dfrac{\widehat{B}+\widehat{C}}2=\dfrac{180^\circ-\widehat{A}}2=90^\circ-\dfrac{\widehat{A}}2$.
$\widehat{BIC}=180^\circ-\left(90^\circ-\dfrac{\widehat{A}}2\right)=90^\circ+\dfrac{\widehat{A}}2$.
$90^\circ+\dfrac{\widehat{A}}2-\widehat{A}=56^\circ$ nên $\dfrac{\widehat{A}}2=34^\circ$, $\widehat{A}=68^\circ$.`],
[4,'fill',R`A tank has a rectangular base of $50$ cm by $30$ cm and holds water to a depth of $16$ cm. A stone of volume $4500$ cm$^3$ is put completely under the water and no water overflows. Then $6$ litres of water are taken out and the stone stays under the water. Find the final depth in cm.`,'15',T5V,R`Diện tích đáy: $50\cdot30=1500$ (cm$^2$).
Thả đá, mực nước tăng $4500:1500=3$ (cm).
Lấy ra $6$ lít $=6000$ cm$^3$, mực nước giảm $6000:1500=4$ (cm).
Độ sâu cuối: $16+3-4=15$ (cm).`],
];
return [E7,E8,E9].map(a => mkExam(a)); })();
