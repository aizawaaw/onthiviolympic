/* Ôn thi vòng trường: 3 đề, mỗi đề 30 câu. Phạm vi: Toán 7 học kì 1, Chương trình GDPT 2018 (thứ tự bài theo SGK Kết nối tri thức).
 * Lời giải chỉ dùng kiến thức học sinh đã học tới lúc đó: KHÔNG dùng đồng dư, hằng đẳng thức, Pythagore, tỉ lệ thức / dãy tỉ số bằng nhau.
 * Mỗi dòng: [mức, loại, câu hỏi, đáp án, số bài trong SGK, lời giải, phương án]. Mỗi mức có 9-9-9-3 câu nên 3 vòng chia đều.
 */
/* Dựng đề từ mảng dòng; dùng chung cho questions10.js. Cột "bài" là số bài trong SGK Toán 7 tập 1, hoặc chuỗi ghi kiến thức Toán 6. Cột cuối (nếu có) là hình SVG. */
const mkExam = (() => {
const BAI = {
  1:'Bài 1. Tập hợp các số hữu tỉ', 2:'Bài 2. Cộng, trừ, nhân, chia số hữu tỉ', 3:'Bài 3. Luỹ thừa với số mũ tự nhiên của một số hữu tỉ',
  4:'Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', 5:'Bài 5. Làm quen với số thập phân vô hạn tuần hoàn', 6:'Bài 6. Số vô tỉ. Căn bậc hai số học',
  7:'Bài 7. Tập hợp các số thực', 8:'Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc', 9:'Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết',
  10:'Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song', 12:'Bài 12. Tổng các góc trong một tam giác',
  13:'Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất', 14:'Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác',
  15:'Bài 15. Các trường hợp bằng nhau của tam giác vuông', 16:'Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng',
  17:'Bài 17. Thu thập và phân loại dữ liệu', 18:'Bài 18. Biểu đồ hình quạt tròn', 19:'Bài 19. Biểu đồ đoạn thẳng',
};
const safe = s => String(s).replace(/\$[^$]+\$/g, m => m.replace(/</g,'&lt;'));
return arr => arr.map(([lv,type,q,ans,bai,sol,opts,fig],i) => {
  const o = { id:i+1, type, lv, bai, q:safe(q), ans, sol:`${safe(sol).split('\n').map((l,k)=>k?`<span class="sol-step">${l}</span>`:l).join('')}<span class="sol-ref">Kiến thức: ${BAI[bai]||bai}</span>` };
  if(opts) o.opts = opts.map(safe);
  if(fig) o.fig = fig;
  return o;
});
})();

const [QUESTIONS_S1, QUESTIONS_S2, QUESTIONS_S3] = (() => { const R = String.raw;

const S1 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which of the following is a positive rational number?`,'C',1,R`$\dfrac{-4}{-9}=\dfrac49>0$ nên là số hữu tỉ dương.
$\dfrac{-3}5$ và $-1.2$ là số hữu tỉ âm; $0$ không là số hữu tỉ dương, cũng không là số hữu tỉ âm.`,[R`$\dfrac{-3}{5}$`,R`$0$`,R`$\dfrac{-4}{-9}$`,R`$-1.2$`]],
[1,'fill',R`Calculate $\dfrac{-5}{6}+\dfrac34$.`,'-1/12',2,R`Quy đồng mẫu số $12$: $\dfrac{-10}{12}+\dfrac{9}{12}=\dfrac{-1}{12}$.`],
[1,'mc',R`What is the value of $\left(\dfrac{-2}{5}\right)^2$?`,'A',3,R`$\left(\dfrac{-2}5\right)^2=\dfrac{(-2)^2}{5^2}=\dfrac4{25}$. Luỹ thừa bậc chẵn của một số âm là số dương.`,[R`$\dfrac{4}{25}$`,R`$-\dfrac{4}{25}$`,R`$-\dfrac{4}{5}$`,R`$\dfrac{4}{10}$`]],
[1,'fill',R`Calculate $\sqrt{169}-\sqrt{64}$.`,'5',6,R`Vì $13^2=169$ và $13>0$ nên $\sqrt{169}=13$; tương tự $\sqrt{64}=8$.
Kết quả: $13-8=5$.`],
[1,'mc',R`Which fraction can be written as a terminating decimal?`,'D',5,R`Các phân số đều tối giản, mẫu dương. Phân số viết được thành số thập phân hữu hạn khi mẫu không có ước nguyên tố khác $2$ và $5$.
$20=2^2\cdot5$ nên chọn $\dfrac{11}{20}=0.55$. Các mẫu $6$, $15$ có ước $3$, mẫu $22$ có ước $11$.`,[R`$\dfrac56$`,R`$\dfrac7{15}$`,R`$\dfrac9{22}$`,R`$\dfrac{11}{20}$`]],
[1,'fill',R`Calculate $|-7.5|-|2.5|$.`,'5',7,R`$|-7.5|=7.5$ (số đối của số âm) và $|2.5|=2.5$.
Kết quả: $7.5-2.5=5$.`],
[1,'fill',R`$\widehat{xOy}$ and $\widehat{yOz}$ are adjacent supplementary angles and $\widehat{xOy}=65^\circ$. Find $\widehat{yOz}$ in degrees.`,'115',8,R`Hai góc kề bù có tổng bằng $180^\circ$: $\widehat{yOz}=180^\circ-65^\circ=115^\circ$.`],
[1,'fill',R`In $\triangle ABC$, $\widehat A=48^\circ$ and $\widehat B=67^\circ$. Find $\widehat C$ in degrees.`,'65',12,R`Tổng ba góc của một tam giác bằng $180^\circ$: $\widehat C=180^\circ-48^\circ-67^\circ=65^\circ$.`],
[1,'mc',R`Which of the following is quantitative data (data given by numbers)?`,'B',17,R`Chiều cao được ghi bằng số (ví dụ $150$ cm) nên là số liệu. Màu sắc, tên thành phố, loại vật nuôi không phải là số.`,[R`Favourite colours of the students in class 7A`,R`Heights (in cm) of the students in class 7A`,R`Names of the cities in Viet Nam`,R`Kinds of pets kept by the students`]],
/* ----- mức 2 ----- */
[2,'fill',R`Find $x$ if $\dfrac23-x=\dfrac56$.`,'-1/6',4,R`Chuyển vế: $x=\dfrac23-\dfrac56=\dfrac46-\dfrac56=\dfrac{-1}6$.`],
[2,'fill',R`Calculate $\dfrac57\cdot\dfrac{-9}{11}+\dfrac57\cdot\dfrac{-2}{11}$.`,'-5/7',2,R`Dùng tính chất phân phối của phép nhân đối với phép cộng:
$\dfrac57\cdot\left(\dfrac{-9}{11}+\dfrac{-2}{11}\right)=\dfrac57\cdot(-1)=\dfrac{-5}7$.`],
[2,'fill',R`Find the natural number $n$ if $2^n=16^{12}$.`,'48',3,R`$16=2^4$ nên $16^{12}=(2^4)^{12}=2^{4\cdot12}=2^{48}$ (luỹ thừa của luỹ thừa).
Vậy $n=48$.`],
[2,'mc',R`Round $27.3862$ with an accuracy of $0.05$.`,'B',5,R`Làm tròn với độ chính xác $0.05$ tức là làm tròn đến hàng phần mười.
Chữ số hàng phần trăm là $8>5$ nên hàng phần mười tăng thêm $1$: $27.3862\approx27.4$.`,[R`$27.3$`,R`$27.4$`,R`$27.39$`,R`$27$`]],
[2,'mc',R`Which of the following numbers is the largest?`,'C',7,R`$3.16^2=9.9856<10$ nên $\sqrt{10}>3.16$.
Còn $\dfrac{22}7=3.142\ldots$, $3.(14)=3.1414\ldots$ và $3.1$ đều nhỏ hơn $3.16$. Vậy $\sqrt{10}$ lớn nhất.`,[R`$3.(14)$`,R`$\dfrac{22}{7}$`,R`$\sqrt{10}$`,R`$3.1$`]],
[2,'fill',R`Two parallel lines are cut by a transversal. Two corresponding angles are $(3x+5)^\circ$ and $65^\circ$. Find $x$.`,'20',10,R`Hai đường thẳng song song nên hai góc đồng vị bằng nhau: $3x+5=65$.
Suy ra $3x=60$, $x=20$.`],
[2,'fill',R`$\triangle ABC=\triangle MNP$, $AB=5$ cm, $BC=7$ cm and $MP=6$ cm. Find the perimeter of $\triangle ABC$ in cm.`,'18',13,R`Hai tam giác bằng nhau nên các cạnh tương ứng bằng nhau: $AC=MP=6$ cm.
Chu vi tam giác $ABC$: $5+7+6=18$ (cm).`],
[2,'fill',R`$\triangle ABC$ is isosceles at $A$ and $\widehat A=40^\circ$. Find $\widehat B$ in degrees.`,'70',16,R`Tam giác $ABC$ cân tại $A$ nên $\widehat B=\widehat C$.
$\widehat B+\widehat C=180^\circ-40^\circ=140^\circ$, suy ra $\widehat B=140^\circ:2=70^\circ$.`],
[2,'fill',R`A pie chart shows how $240$ students go to school: $45\%$ walk, $30\%$ cycle and the rest go by bus. How many students go by bus?`,'60',18,R`Cả hình tròn biểu diễn $100\%$, nên phần đi xe buýt là $100\%-45\%-30\%=25\%$.
Số học sinh đi xe buýt: $240\cdot25\%=60$.`],
/* ----- mức 3 ----- */
[3,'fill',R`Find the positive value of $x$ such that $\left(x-\dfrac12\right)^2=\dfrac9{16}$.`,'5/4',3,R`$\dfrac9{16}=\left(\dfrac34\right)^2=\left(-\dfrac34\right)^2$ nên $x-\dfrac12=\dfrac34$ hoặc $x-\dfrac12=-\dfrac34$.
Suy ra $x=\dfrac54$ hoặc $x=-\dfrac14$. Vì $x>0$ nên $x=\dfrac54$.`],
[3,'fill',R`Find the sum of all values of $x$ such that $|x-1.5|=4$.`,'3',7,R`$x-1.5=4$ hoặc $x-1.5=-4$.
Suy ra $x=5.5$ hoặc $x=-2.5$. Tổng: $5.5+(-2.5)=3$.`],
[3,'mc',R`How many integers $x$ satisfy $\dfrac{-7}3<x<\dfrac94$?`,'C',1,R`$\dfrac{-7}3=-2.(3)$ và $\dfrac94=2.25$.
Các số nguyên nằm giữa hai số này trên trục số: $-2,-1,0,1,2$. Có $5$ số.`,[R`$3$`,R`$4$`,R`$5$`,R`$6$`]],
[3,'fill',R`A tank is full of water. On the first day $\dfrac14$ of the tank is used, on the second day $\dfrac25$ of the tank is used, and $140$ litres are left. How many litres does the full tank hold?`,'400',2,R`Phần nước còn lại chiếm: $1-\dfrac14-\dfrac25=\dfrac{20-5-8}{20}=\dfrac7{20}$ (bể).
Dung tích bể: $140:\dfrac7{20}=140\cdot\dfrac{20}7=400$ (lít).`],
[3,'fill',R`$Ax\parallel By$, and the rays $Ax$, $By$ point in the same direction. Point $C$ lies between the two lines with $\widehat{xAC}=35^\circ$ and $\widehat{yBC}=50^\circ$. Find $\widehat{ACB}$ in degrees.`,'85',10,R`Qua $C$ kẻ đường thẳng song song với $Ax$, lấy trên đó tia $Cz$ ngược hướng với $Ax$. Vì $Ax\parallel By$ nên $Cz\parallel By$.
$\widehat{ACz}=\widehat{xAC}=35^\circ$ và $\widehat{zCB}=\widehat{yBC}=50^\circ$ (các cặp góc so le trong).
Tia $Cz$ nằm giữa $CA$ và $CB$ nên $\widehat{ACB}=35^\circ+50^\circ=85^\circ$.`],
[3,'fill',R`Two right triangles $ABC$ (right angle at $A$) and $DEF$ (right angle at $D$) have $BC=EF$ and $\widehat B=\widehat E$. If $AC=(3x-1)$ cm and $DF=14$ cm, find $x$.`,'5',15,R`$\triangle ABC=\triangle DEF$ (cạnh huyền – góc nhọn) vì $BC=EF$, $\widehat B=\widehat E$.
Suy ra $AC=DF$ (hai cạnh tương ứng): $3x-1=14$, nên $3x=15$, $x=5$.`],
[3,'fill',R`Segments $AB$ and $CD$ intersect at $O$, the midpoint of each segment. $\widehat{AOC}=70^\circ$ and $\widehat{OAC}=50^\circ$. Find $\widehat{ODB}$ in degrees.`,'60',14,R`Xét $\triangle OAC$ và $\triangle OBD$: $OA=OB$, $OC=OD$ (vì $O$ là trung điểm), $\widehat{AOC}=\widehat{BOD}$ (hai góc đối đỉnh). Vậy $\triangle OAC=\triangle OBD$ (c.g.c).
Suy ra $\widehat{ODB}=\widehat{OCA}$ (hai góc tương ứng).
Mà $\widehat{OCA}=180^\circ-70^\circ-50^\circ=60^\circ$, nên $\widehat{ODB}=60^\circ$.`],
[3,'fill',R`Point $M$ lies on the perpendicular bisector of segment $AB$. $AB=8$ cm and the perimeter of $\triangle MAB$ is $26$ cm. Find $MA$ in cm.`,'9',16,R`Điểm thuộc đường trung trực của đoạn thẳng thì cách đều hai đầu mút: $MA=MB$.
$MA+MB=26-8=18$ (cm), nên $MA=18:2=9$ (cm).`],
[3,'mc',R`A line graph shows the temperature at five times of a day: $6$ h: $18^\circ$C; $9$ h: $22^\circ$C; $12$ h: $27^\circ$C; $15$ h: $29^\circ$C; $18$ h: $24^\circ$C. In which period did the temperature increase the most?`,'B',19,R`Mức tăng từng khoảng: từ $6$ h đến $9$ h tăng $4^\circ$C; từ $9$ h đến $12$ h tăng $5^\circ$C; từ $12$ h đến $15$ h tăng $2^\circ$C; từ $15$ h đến $18$ h giảm $5^\circ$C.
Tăng nhiều nhất là từ $9$ h đến $12$ h.`,[R`From $6$ h to $9$ h`,R`From $9$ h to $12$ h`,R`From $12$ h to $15$ h`,R`From $15$ h to $18$ h`]],
/* ----- mức 4 ----- */
[4,'fill',R`Calculate $\dfrac3{1\cdot4}+\dfrac3{4\cdot7}+\dfrac3{7\cdot10}+\cdots+\dfrac3{28\cdot31}$.`,'30/31',2,R`Nhận xét: $\dfrac3{1\cdot4}=\dfrac{4-1}{1\cdot4}=1-\dfrac14$; $\dfrac3{4\cdot7}=\dfrac14-\dfrac17$; …; $\dfrac3{28\cdot31}=\dfrac1{28}-\dfrac1{31}$.
Cộng lại, các số đối nhau triệt tiêu: tổng $=1-\dfrac1{31}=\dfrac{30}{31}$.`],
[4,'fill',R`Find the natural number $n$ such that $3^{n+2}+3^n=810$.`,'4',3,R`$3^{n+2}=3^n\cdot3^2$ nên $3^n\cdot9+3^n=3^n\cdot(9+1)=3^n\cdot10$.
$3^n\cdot10=810$ nên $3^n=81=3^4$. Vậy $n=4$.`],
[4,'fill',R`$\triangle ABC$ is isosceles at $A$ with $\widehat A=36^\circ$. The bisector of $\widehat{ABC}$ meets $AC$ at $D$. Find $\widehat{BDC}$ in degrees.`,'72',16,R`Tam giác $ABC$ cân tại $A$ nên $\widehat{ABC}=\widehat C=(180^\circ-36^\circ):2=72^\circ$.
$BD$ là tia phân giác của $\widehat{ABC}$ nên $\widehat{DBC}=72^\circ:2=36^\circ$.
Trong tam giác $BDC$: $\widehat{BDC}=180^\circ-36^\circ-72^\circ=72^\circ$.`],
];

const S2 = [
/* ----- mức 1 ----- */
[1,'mc',R`What is the opposite of $\dfrac{-5}8$?`,'C',1,R`Hai số đối nhau nằm về hai phía của gốc $O$ và cách đều $O$ trên trục số. Số đối của $\dfrac{-5}8$ là $\dfrac58$.`,[R`$\dfrac85$`,R`$\dfrac{-8}5$`,R`$\dfrac58$`,R`$\dfrac{-5}8$`]],
[1,'fill',R`Calculate $\dfrac{-3}4\cdot\dfrac89$.`,'-2/3',2,R`Nhân tử với tử, mẫu với mẫu: $\dfrac{-3\cdot8}{4\cdot9}=\dfrac{-24}{36}=\dfrac{-2}3$.`],
[1,'mc',R`Which expression is equal to $\left(\dfrac12\right)^3\cdot\left(\dfrac12\right)^2$?`,'B',3,R`Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số và cộng các số mũ.
$\left(\dfrac12\right)^{3+2}=\left(\dfrac12\right)^5$.`,[R`$\left(\dfrac12\right)^6$`,R`$\left(\dfrac12\right)^5$`,R`$\left(\dfrac14\right)^5$`,R`$\left(\dfrac14\right)^6$`]],
[1,'fill',R`The decimal form of $\dfrac5{11}$ is a repeating decimal. Write its period (the group of repeating digits).`,'45',5,R`Đặt phép chia: $5:11=0.454545\ldots=0.(45)$. Chu kì là $45$.`],
[1,'fill',R`A square has an area of $144$ cm$^2$. Find the length of its side in cm.`,'12',6,R`Độ dài cạnh hình vuông là căn bậc hai số học của diện tích: $\sqrt{144}=12$ (cm), vì $12^2=144$ và $12>0$.`],
[1,'mc',R`Which statement is correct?`,'C',7,R`Giá trị tuyệt đối của số âm bằng số đối của nó: $|-2.4|=2.4$.
Ba câu còn lại sai vì $|-3|=3$, $|0|=0$, $|5|=5$.`,[R`$|-3|=-3$`,R`$|0|=1$`,R`$|-2.4|=2.4$`,R`$|5|=-5$`]],
[1,'fill',R`$Ot$ is the bisector of $\widehat{xOy}$ and $\widehat{xOt}=37^\circ$. Find $\widehat{xOy}$ in degrees.`,'74',8,R`$Ot$ là tia phân giác nên $\widehat{xOt}=\widehat{tOy}=\dfrac12\widehat{xOy}$.
Vậy $\widehat{xOy}=2\cdot37^\circ=74^\circ$.`],
[1,'mc',R`$\triangle ABC=\triangle MNP$. Which statement is correct?`,'B',13,R`Các đỉnh tương ứng viết theo đúng thứ tự: $A\leftrightarrow M$, $B\leftrightarrow N$, $C\leftrightarrow P$. Vậy $BC=NP$.`,[R`$AB=NP$`,R`$BC=NP$`,R`$\widehat A=\widehat N$`,R`$AC=MN$`]],
[1,'fill',R`A pie chart has four sectors. Three of them show $35\%$, $28\%$ and $22\%$. What percentage does the fourth sector show?`,'15',18,R`Cả hình tròn biểu diễn $100\%$: $100\%-35\%-28\%-22\%=15\%$.`],
/* ----- mức 2 ----- */
[2,'fill',R`Calculate $\dfrac52+\dfrac34:\left(\dfrac{-3}2\right)$.`,'2',4,R`Thực hiện phép chia trước, phép cộng sau:
$\dfrac34:\left(\dfrac{-3}2\right)=\dfrac34\cdot\dfrac{-2}3=\dfrac{-1}2$.
$\dfrac52+\dfrac{-1}2=\dfrac42=2$.`],
[2,'fill',R`Find $x$ if $x+\dfrac35=\dfrac{-7}{10}$.`,'-13/10',4,R`Chuyển $\dfrac35$ sang vế phải và đổi dấu: $x=\dfrac{-7}{10}-\dfrac35=\dfrac{-7}{10}-\dfrac6{10}=\dfrac{-13}{10}$.`],
[2,'fill',R`Calculate $\dfrac{8^5}{4^6}$.`,'8',3,R`Đưa về cùng cơ số $2$: $8^5=(2^3)^5=2^{15}$, $4^6=(2^2)^6=2^{12}$.
$2^{15}:2^{12}=2^3=8$.`],
[2,'mc',R`Round $3\,475\,912$ to the nearest thousand.`,'B',5,R`Chữ số hàng trăm là $9>5$ nên chữ số hàng nghìn tăng thêm $1$, các chữ số sau thay bằng $0$: $3\,476\,000$.`,[R`$3\,475\,000$`,R`$3\,476\,000$`,R`$3\,475\,900$`,R`$3\,480\,000$`]],
[2,'mc',R`Which of the following numbers is irrational?`,'C',6,R`$\sqrt{49}=7$, $\sqrt{\dfrac9{16}}=\dfrac34$, $1.(3)$ là số thập phân vô hạn tuần hoàn: đều là số hữu tỉ.
$15$ không là bình phương của một số tự nhiên nên $\sqrt{15}$ là số vô tỉ.`,[R`$\sqrt{49}$`,R`$\sqrt{\dfrac9{16}}$`,R`$\sqrt{15}$`,R`$1.(3)$`]],
[2,'fill',R`Two parallel lines are cut by a transversal. Two alternate interior angles are $(5x-20)^\circ$ and $(3x+10)^\circ$. Find $x$.`,'15',10,R`Hai đường thẳng song song nên hai góc so le trong bằng nhau: $5x-20=3x+10$.
Chuyển vế: $5x-3x=10+20$, $2x=30$, $x=15$.`],
[2,'fill',R`In $\triangle ABC$, the exterior angle at $C$ is $110^\circ$ and $\widehat A=45^\circ$. Find $\widehat B$ in degrees.`,'65',12,R`Góc ngoài tại $C$ kề bù với góc $C$ nên $\widehat C=180^\circ-110^\circ=70^\circ$.
$\widehat B=180^\circ-45^\circ-70^\circ=65^\circ$ (tổng ba góc của một tam giác).`],
[2,'fill',R`$\triangle ABC$ is isosceles at $A$ and $\widehat B=52^\circ$. Find $\widehat A$ in degrees.`,'76',16,R`Tam giác $ABC$ cân tại $A$ nên $\widehat C=\widehat B=52^\circ$.
$\widehat A=180^\circ-52^\circ-52^\circ=76^\circ$.`],
[2,'fill',R`A line graph shows the number of books sold in five days: Mon $40$, Tue $55$, Wed $50$, Thu $70$, Fri $65$. By what percentage did the number of books sold on Thursday exceed that on Monday?`,'75',19,R`Đọc biểu đồ: thứ Hai bán $40$ quyển, thứ Năm bán $70$ quyển, nhiều hơn $30$ quyển.
Tỉ số phần trăm: $\dfrac{30}{40}\cdot100\%=75\%$.`],
/* ----- mức 3 ----- */
[3,'fill',R`Find $x$ if $(2x+1)^3=-27$.`,'-2',3,R`$-27=(-3)^3$ nên $2x+1=-3$.
$2x=-4$, $x=-2$.`],
[3,'fill',R`Find the product of all values of $x$ such that $|x+2|=5$.`,'-21',7,R`$x+2=5$ hoặc $x+2=-5$.
Suy ra $x=3$ hoặc $x=-7$. Tích: $3\cdot(-7)=-21$.`],
[3,'mc',R`Which list is in ascending order?`,'D',7,R`$1.7^2=2.89<3$ nên $\sqrt3>1.7$, do đó $-\sqrt3<-1.7$.
$1.5^2=2.25>2$ nên $\sqrt2<1.5$.
Vậy $-\sqrt3<-1.7<\sqrt2<1.5$.`,[R`$-1.7<-\sqrt3<\sqrt2<1.5$`,R`$-\sqrt3<-1.7<1.5<\sqrt2$`,R`$-1.7<-\sqrt3<1.5<\sqrt2$`,R`$-\sqrt3<-1.7<\sqrt2<1.5$`]],
[3,'fill',R`Minh reads a book in three days. On the first day he reads $\dfrac13$ of the book, on the second day $\dfrac25$ of the remaining pages, and on the third day the last $72$ pages. How many pages does the book have?`,'180',2,R`Sau ngày thứ nhất còn $1-\dfrac13=\dfrac23$ quyển sách.
Ngày thứ ba đọc $1-\dfrac25=\dfrac35$ số trang còn lại, tức $\dfrac35\cdot\dfrac23=\dfrac25$ quyển sách.
Số trang: $72:\dfrac25=72\cdot\dfrac52=180$ (trang).`],
[3,'fill',R`Line $c$ cuts two parallel lines $a$ and $b$ at $A$ and $B$. Two same-side interior angles $\widehat{A_1}$ and $\widehat{B_1}$ satisfy $\widehat{A_1}-\widehat{B_1}=40^\circ$. Find $\widehat{A_1}$ in degrees.`,'110',10,R`Gọi $\widehat{A_2}$ là góc kề bù với $\widehat{A_1}$ và so le trong với $\widehat{B_1}$. Vì $a\parallel b$ nên $\widehat{A_2}=\widehat{B_1}$.
Do đó $\widehat{A_1}+\widehat{B_1}=\widehat{A_1}+\widehat{A_2}=180^\circ$.
Mà $\widehat{A_1}-\widehat{B_1}=40^\circ$ nên $\widehat{A_1}=(180^\circ+40^\circ):2=110^\circ$.`],
[3,'fill',R`$Ot$ is the bisector of $\widehat{xOy}$. Points $A$ on $Ox$ and $B$ on $Oy$ satisfy $OA=OB$, and $M$ is a point on $Ot$ ($M\ne O$). If $MA=12$ cm and $MB=(2x+4)$ cm, find $x$.`,'4',14,R`Xét $\triangle OAM$ và $\triangle OBM$: $OA=OB$, $\widehat{AOM}=\widehat{BOM}$ ($Ot$ là tia phân giác), $OM$ là cạnh chung. Vậy $\triangle OAM=\triangle OBM$ (c.g.c).
Suy ra $MA=MB$: $2x+4=12$, $2x=8$, $x=4$.`],
[3,'fill',R`$\triangle ABC$ is isosceles at $A$. $AH\perp BC$ at $H$ and $BC=14$ cm. Find $BH$ in cm.`,'7',15,R`Xét hai tam giác vuông $AHB$ và $AHC$ (vuông tại $H$): $AB=AC$, $AH$ là cạnh chung. Vậy $\triangle AHB=\triangle AHC$ (cạnh huyền – cạnh góc vuông).
Suy ra $BH=CH=14:2=7$ (cm).`],
[3,'fill',R`In quadrilateral $ABCD$, $AB=CD$ and $AD=BC$. $\widehat{ABD}=42^\circ$ and $\widehat{ADB}=33^\circ$. Find $\widehat{BCD}$ in degrees.`,'105',13,R`Xét $\triangle ABD$ và $\triangle CDB$: $AB=CD$, $AD=CB$, $BD$ là cạnh chung. Vậy $\triangle ABD=\triangle CDB$ (c.c.c).
Suy ra $\widehat{BCD}=\widehat{BAD}$ (hai góc tương ứng).
$\widehat{BAD}=180^\circ-42^\circ-33^\circ=105^\circ$, nên $\widehat{BCD}=105^\circ$.`],
[3,'fill',R`In a survey, $18$ students chose basketball. The pie chart shows that this is $15\%$ of all students surveyed. How many students were surveyed?`,'120',18,R`$15\%$ số học sinh được khảo sát là $18$ em.
Số học sinh được khảo sát: $18:15\%=18\cdot\dfrac{100}{15}=120$.`],
/* ----- mức 4 ----- */
[4,'fill',R`Calculate $S=\dfrac12+\dfrac1{2^2}+\dfrac1{2^3}+\cdots+\dfrac1{2^8}$.`,'255/256',3,R`Nhân hai vế với $2$: $2S=1+\dfrac12+\dfrac1{2^2}+\cdots+\dfrac1{2^7}$.
Lấy $2S-S$, các số hạng giống nhau triệt tiêu: $S=1-\dfrac1{2^8}=1-\dfrac1{256}=\dfrac{255}{256}$.`],
[4,'fill',R`The expression $B=|x-4|+(y+7)^2+2$ takes its minimum value. Find $x+y$.`,'-3',7,R`Với mọi $x$, $y$: $|x-4|\ge0$ và $(y+7)^2\ge0$, nên $B\ge0+0+2=2$.
$B$ nhỏ nhất bằng $2$ khi $x-4=0$ và $y+7=0$, tức là $x=4$, $y=-7$.
Vậy $x+y=-3$.`],
[4,'fill',R`In $\triangle ABC$, $\widehat A=80^\circ$. The bisectors of $\widehat B$ and $\widehat C$ meet at $I$. Find $\widehat{BIC}$ in degrees.`,'130',12,R`$\widehat B+\widehat C=180^\circ-80^\circ=100^\circ$.
$BI$, $CI$ là các tia phân giác nên $\widehat{IBC}+\widehat{ICB}=\dfrac12\left(\widehat B+\widehat C\right)=50^\circ$.
Trong tam giác $BIC$: $\widehat{BIC}=180^\circ-50^\circ=130^\circ$.`],
];

const S3 = [
/* ----- mức 1 ----- */
[1,'mc',R`Which comparison is correct?`,'B',1,R`Quy đồng: $\dfrac{-3}4=\dfrac{-9}{12}$, $\dfrac{-2}3=\dfrac{-8}{12}$. Vì $-9<-8$ nên $\dfrac{-3}4<\dfrac{-2}3$: đúng.
Các câu khác sai: $\dfrac{-2}3=\dfrac{-4}6<\dfrac{-3}6=\dfrac{-1}2$; $\dfrac1{-5}<0$; $\dfrac37=\dfrac6{14}<\dfrac7{14}=\dfrac12$.`,[R`$\dfrac{-2}3>\dfrac{-1}2$`,R`$\dfrac{-3}4<\dfrac{-2}3$`,R`$\dfrac1{-5}>0$`,R`$\dfrac37>\dfrac12$`]],
[1,'fill',R`Calculate $1.2:\left(\dfrac{-3}5\right)$.`,'-2',2,R`Viết $1.2=\dfrac65$: $\dfrac65:\dfrac{-3}5=\dfrac65\cdot\dfrac{-5}3=-2$.`],
[1,'fill',R`Calculate $\left(\dfrac13\right)^2\cdot27$.`,'3',3,R`$\left(\dfrac13\right)^2=\dfrac19$ nên $\dfrac19\cdot27=3$.`],
[1,'fill',R`Calculate $\sqrt{0.25}+\sqrt{2.25}$.`,'2',6,R`$0.5^2=0.25$ nên $\sqrt{0.25}=0.5$; $1.5^2=2.25$ nên $\sqrt{2.25}=1.5$.
Tổng: $0.5+1.5=2$.`],
[1,'mc',R`Which fraction can be written as an infinite repeating decimal?`,'C',5,R`Các phân số đều tối giản, mẫu dương. $12=2^2\cdot3$ có ước nguyên tố $3$ (khác $2$ và $5$) nên $\dfrac5{12}=0.41(6)$ là số thập phân vô hạn tuần hoàn.
Các mẫu $8=2^3$, $25=5^2$, $40=2^3\cdot5$ cho số thập phân hữu hạn.`,[R`$\dfrac38$`,R`$\dfrac7{25}$`,R`$\dfrac5{12}$`,R`$\dfrac9{40}$`]],
[1,'fill',R`Calculate $|-9|-2\cdot|-4|$.`,'1',7,R`$|-9|=9$ và $|-4|=4$.
$9-2\cdot4=9-8=1$.`],
[1,'mc',R`Line $c$ cuts two distinct lines $a$ and $b$. Which condition shows that $a\parallel b$?`,'A',9,R`Dấu hiệu nhận biết: nếu đường thẳng $c$ cắt $a$, $b$ và trong các góc tạo thành có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau) thì $a\parallel b$.
Hai góc đối đỉnh luôn bằng nhau, hai góc kề bù luôn có tổng $180^\circ$, nên không cho biết $a\parallel b$.`,[R`Two alternate interior angles are equal.`,R`Two vertical angles are equal.`,R`Two adjacent supplementary angles have a sum of $180^\circ$.`,R`Line $c$ is perpendicular to $a$ only.`]],
[1,'fill',R`$\triangle ABC$ has a right angle at $A$ and $\widehat B=38^\circ$. Find $\widehat C$ in degrees.`,'52',12,R`Trong tam giác vuông, hai góc nhọn phụ nhau: $\widehat C=90^\circ-38^\circ=52^\circ$.`],
[1,'mc',R`A school wants to know the favourite sport of all its students. Which group is the most representative to survey?`,'C',17,R`Dữ liệu có tính đại diện khi đối tượng khảo sát được chọn ngẫu nhiên từ toàn bộ nhóm cần tìm hiểu.
Chỉ hỏi câu lạc bộ bóng đá, một lớp hay giáo viên thì không đại diện cho học sinh toàn trường.`,[R`Members of the football club`,R`Students of class 7A only`,R`Students chosen at random from every class`,R`All the teachers`]],
/* ----- mức 2 ----- */
[2,'fill',R`Find $x$ if $\dfrac34x-\dfrac12=1$.`,'2',4,R`Chuyển vế: $\dfrac34x=1+\dfrac12=\dfrac32$.
$x=\dfrac32:\dfrac34=\dfrac32\cdot\dfrac43=2$.`],
[2,'fill',R`Calculate $\dfrac{12}{17}+\dfrac49+\dfrac5{17}-\dfrac{22}9$.`,'-1',2,R`Dùng tính chất giao hoán và kết hợp:
$\left(\dfrac{12}{17}+\dfrac5{17}\right)+\left(\dfrac49-\dfrac{22}9\right)=1+(-2)=-1$.`],
[2,'mc',R`Which expression is equal to $2^{30}$?`,'B',3,R`$8^{10}=(2^3)^{10}=2^{30}$.
Các biểu thức khác: $4^{20}=2^{40}$; $16^8=2^{32}$; $2^{15}+2^{15}=2\cdot2^{15}=2^{16}$.`,[R`$4^{20}$`,R`$8^{10}$`,R`$16^8$`,R`$2^{15}+2^{15}$`]],
[2,'fill',R`A square garden has an area of $625$ m$^2$. Find its perimeter in metres.`,'100',6,R`Cạnh khu vườn: $\sqrt{625}=25$ (m), vì $25^2=625$.
Chu vi: $4\cdot25=100$ (m).`],
[2,'fill',R`Calculate $0.(3)+\dfrac16$. Write your answer as a fraction.`,'1/2',5,R`$1:3=0.333\ldots$ nên $0.(3)=\dfrac13$.
$\dfrac13+\dfrac16=\dfrac26+\dfrac16=\dfrac36=\dfrac12$.`],
[2,'fill',R`Two lines intersect at $O$. The sum of two vertical angles is $140^\circ$. Find the measure of each obtuse angle in degrees.`,'110',8,R`Hai góc đối đỉnh bằng nhau nên mỗi góc nhọn bằng $140^\circ:2=70^\circ$.
Góc tù kề bù với góc nhọn: $180^\circ-70^\circ=110^\circ$.`],
[2,'fill',R`Two parallel lines are cut by a transversal. Two corresponding angles are $(2x+30)^\circ$ and $(4x-10)^\circ$. Find $x$.`,'20',10,R`Hai đường thẳng song song nên hai góc đồng vị bằng nhau: $2x+30=4x-10$.
Chuyển vế: $30+10=4x-2x$, $2x=40$, $x=20$.`],
[2,'fill',R`$\triangle ABC=\triangle DEF$, $\widehat A=70^\circ$ and $\widehat E=45^\circ$. Find $\widehat C$ in degrees.`,'65',13,R`Hai tam giác bằng nhau nên $\widehat B=\widehat E=45^\circ$ (hai góc tương ứng).
$\widehat C=180^\circ-70^\circ-45^\circ=65^\circ$.`],
[2,'fill',R`A line graph shows the water used by a family (in m$^3$): Jan $18$, Feb $16$, Mar $21$, Apr $25$, May $20$. In how many months did the family use more than $19$ m$^3$?`,'3',19,R`Đọc biểu đồ và so sánh với $19$: tháng 3 ($21$), tháng 4 ($25$), tháng 5 ($20$) đều lớn hơn $19$.
Có $3$ tháng.`],
/* ----- mức 3 ----- */
[3,'fill',R`Find the sum of all values of $x$ such that $(x-2)^2=49$.`,'4',3,R`$49=7^2=(-7)^2$ nên $x-2=7$ hoặc $x-2=-7$.
Suy ra $x=9$ hoặc $x=-5$. Tổng: $9+(-5)=4$.`],
[3,'fill',R`Find the negative value of $x$ such that $|2x+1|+3=10$.`,'-4',7,R`$|2x+1|=10-3=7$ nên $2x+1=7$ hoặc $2x+1=-7$.
Suy ra $x=3$ hoặc $x=-4$. Vì $x<0$ nên $x=-4$.`],
[3,'fill',R`How many natural numbers $n$ satisfy $\sqrt5<n<\sqrt{70}$?`,'6',7,R`Viết $n=\sqrt{n^2}$, ta cần $5<n^2<70$.
Các số chính phương thoả mãn: $9,16,25,36,49,64$, ứng với $n=3,4,5,6,7,8$. Có $6$ số.`],
[3,'fill',R`A shirt costs $250$ thousand dong. The shop reduces the price by $20\%$, then takes another $10\%$ off the new price. Find the final price in thousand dong.`,'180',2,R`Giá sau lần giảm thứ nhất: $250\cdot(100\%-20\%)=250\cdot0.8=200$ (nghìn đồng).
Giá sau lần giảm thứ hai: $200\cdot(100\%-10\%)=200\cdot0.9=180$ (nghìn đồng).`],
[3,'fill',R`Two distinct lines $a$ and $b$ are both perpendicular to line $c$. Line $d$ cuts $a$ and $b$, and one of the angles between $d$ and $a$ is $62^\circ$. Find the measure of each obtuse angle formed by $d$ and $b$, in degrees.`,'118',10,R`$a\perp c$, $b\perp c$ nên $a\parallel b$ (hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba).
Hai góc đồng vị bằng nhau nên góc nhọn tạo bởi $d$ và $b$ cũng bằng $62^\circ$.
Góc tù kề bù với nó: $180^\circ-62^\circ=118^\circ$.`],
[3,'fill',R`$\triangle ABC$ and $\triangle MNP$ have $\widehat A=\widehat M$, $AB=MN$ and $\widehat B=\widehat N$. If $BC=(4x-3)$ cm and $NP=(2x+7)$ cm, find $x$.`,'5',14,R`$\triangle ABC=\triangle MNP$ (g.c.g) vì cạnh $AB=MN$ và hai góc kề cạnh đó tương ứng bằng nhau.
Suy ra $BC=NP$: $4x-3=2x+7$, $2x=10$, $x=5$.`],
[3,'fill',R`In $\triangle ABC$, $AB=7$ cm and $AC=11$ cm. The perpendicular bisector of $BC$ meets side $AC$ at $D$. Find the perimeter of $\triangle ABD$ in cm.`,'18',16,R`$D$ thuộc đường trung trực của $BC$ nên $DB=DC$.
Chu vi tam giác $ABD$: $AB+AD+DB=AB+AD+DC=AB+AC=7+11=18$ (cm).`],
[3,'fill',R`$\triangle ABC$ is equilateral. Point $D$ lies on the ray opposite to ray $CB$ such that $CD=CA$. Find $\widehat{CDA}$ in degrees.`,'30',16,R`Tam giác $ABC$ đều nên $\widehat{ACB}=60^\circ$. Góc $ACD$ kề bù với góc $ACB$: $\widehat{ACD}=180^\circ-60^\circ=120^\circ$.
$CD=CA$ nên tam giác $ACD$ cân tại $C$: $\widehat{CDA}=(180^\circ-120^\circ):2=30^\circ$.`],
[3,'mc',R`A farm has $1200$ trees. A pie chart shows $40\%$ mango, $25\%$ orange, $20\%$ guava and the rest lemon. Which statement is correct?`,'B',18,R`Cây chanh chiếm $100\%-40\%-25\%-20\%=15\%$, tức $1200\cdot15\%=180$ cây: đúng.
Các câu khác sai: ổi có $1200\cdot20\%=240$ cây; xoài có $1200\cdot40\%=480$ cây; cam ($25\%$) ít hơn xoài ($40\%$).`,[R`There are $300$ guava trees.`,R`There are $180$ lemon trees.`,R`There are $400$ mango trees.`,R`There are more orange trees than mango trees.`]],
/* ----- mức 4 ----- */
[4,'fill',R`Calculate $\left(1-\dfrac12\right)\cdot\left(1-\dfrac13\right)\cdot\left(1-\dfrac14\right)\cdot\ldots\cdot\left(1-\dfrac1{20}\right)$.`,'1/20',2,R`Tính từng ngoặc: $\dfrac12\cdot\dfrac23\cdot\dfrac34\cdots\dfrac{19}{20}$.
Rút gọn tử của phân số sau với mẫu của phân số liền trước, còn lại $\dfrac1{20}$.`],
[4,'fill',R`Find the largest natural number $n$ such that $n^{200}<5^{300}$.`,'11',3,R`Đưa về cùng số mũ $100$: $n^{200}=(n^2)^{100}$, $5^{300}=(5^3)^{100}=125^{100}$.
Vậy cần $n^2<125$. Vì $11^2=121<125$ và $12^2=144>125$ nên $n$ lớn nhất là $11$.`],
[4,'fill',R`$\triangle ABC$ has a right angle at $A$ and $\widehat C=32^\circ$. $AH\perp BC$ at $H$, and $AD$ is the bisector of $\widehat{BAC}$ with $D$ on $BC$. Find $\widehat{HAD}$ in degrees.`,'13',12,R`Tam giác $ABC$ vuông tại $A$: $\widehat B=90^\circ-32^\circ=58^\circ$.
Tam giác $ABH$ vuông tại $H$: $\widehat{BAH}=90^\circ-58^\circ=32^\circ$.
$AD$ là tia phân giác của góc vuông nên $\widehat{BAD}=45^\circ$.
Vì $32^\circ<45^\circ$ nên tia $AH$ nằm giữa $AB$ và $AD$: $\widehat{HAD}=45^\circ-32^\circ=13^\circ$.`],
];

return [S1,S2,S3].map(a => mkExam(a)); })();
