/* Từ vựng Toán tiếng Anh lớp 7: từ đầu năm đến hết chương Thu thập và biểu diễn dữ liệu.
 * Mỗi dòng: [nhóm, English, Tiếng Việt, ví dụ, phiên âm, nhóm phụ]. Ba mục cuối có thể bỏ trống. Thêm từ mới bằng cách thêm một dòng vào VOCAB_RAW.
 * "Nhóm phụ" dùng khi một từ xuất hiện ở hai bài: từ chỉ ghi một lần nhưng hiện ở cả hai nhóm.
 */
const VOCAB_GROUPS = {
  g6:'Ôn lớp 6 (ước, bội, chữ số)',
  c1:'Chương 1 · Số hữu tỉ',
  c2:'Chương 2 · Số thực',
  c3:'Chương 3 · Góc & đường thẳng song song',
  c5:'Chương 4 · Tam giác bằng nhau',
  c6:'Chương 4 · Tam giác cân, đường trung trực',
  c4:'Chương 5 · Thu thập & biểu diễn dữ liệu',
  kw:'Từ khóa trong đề bài',
};
const VOCAB_RAW = [
/* ---- Ôn lớp 6 ---- */
['g6','natural number','số tự nhiên','0, 1, 2, 3... are natural numbers.'],
['g6','integer','số nguyên','-3 and 5 are integers.'],
['g6','digit','chữ số','The number 25 has two digits.'],
['g6','units digit','chữ số tận cùng (hàng đơn vị)','The units digit of 128 is 8.'],
['g6','prime number','số nguyên tố','7 is a prime number.'],
['g6','composite number','hợp số','9 is a composite number.'],
['g6','divisor (factor)','ước (ước số)','3 is a divisor of 12.'],
['g6','multiple','bội','12 is a multiple of 4.'],
['g6','divisible by','chia hết cho','18 is divisible by 9.'],
['g6','remainder','số dư','The remainder of 7 divided by 3 is 1.'],
['g6','greatest common divisor (GCD)','ước chung lớn nhất (ƯCLN)','The GCD of 12 and 18 is 6.'],
['g6','least common multiple (LCM)','bội chung nhỏ nhất (BCNN)','The LCM of 4 and 6 is 12.'],
['g6','sum of digits','tổng các chữ số','A number is divisible by 9 if its sum of digits is.'],
['g6','sum / difference','tổng / hiệu','The sum of 3 and 5 is 8.'],
['g6','product / quotient','tích / thương','The product of 3 and 5 is 15.'],
/* ---- Chương 1: Số hữu tỉ ---- */
['c1','rational number','số hữu tỉ','Every integer is a rational number.'],
['c1','fraction','phân số','3/4 is a fraction.'],
['c1','numerator','tử số','The numerator of 3/4 is 3.'],
['c1','denominator','mẫu số','The denominator of 3/4 is 4.'],
['c1','simplest form (lowest terms)','dạng tối giản','6/8 in simplest form is 3/4.'],
['c1','simplify (reduce) a fraction','rút gọn phân số','Simplify the fraction 10/15.'],
['c1','equivalent fractions','các phân số bằng nhau','1/2 and 2/4 are equivalent fractions.'],
['c1','common denominator','mẫu số chung','Find a common denominator before adding.'],
['c1','positive number','số dương','5 is a positive number.'],
['c1','negative number','số âm','-5 is a negative number.'],
['c1','opposite number (additive inverse)','số đối','The opposite of 3/4 is -3/4.'],
['c1','reciprocal','số nghịch đảo','The reciprocal of 2/3 is 3/2.'],
['c1','number line','trục số','Mark -1/2 on the number line.'],
['c1','compare','so sánh','Compare -2/3 and -3/4.'],
['c1','greater than / less than','lớn hơn / nhỏ hơn','1/2 is greater than 1/3.'],
['c1','in ascending / descending order','theo thứ tự tăng dần / giảm dần','Arrange the numbers in ascending order.'],
['c1','add / subtract','cộng / trừ',''],
['c1','multiply / divide','nhân / chia',''],
['c1','power (exponent)','lũy thừa (số mũ)','2 to the power of 3 is 8.'],
['c1','base','cơ số','In 2^3 the base is 2.'],
['c1','square / cube','bình phương / lập phương','The cube of 2 is 8.'],
['c1','power of a power','lũy thừa của một lũy thừa','(2^3)^2 = 2^6.'],
['c1','product of powers','tích hai lũy thừa cùng cơ số','2^3 · 2^2 = 2^5.'],
['c1','quotient of powers','thương hai lũy thừa cùng cơ số','2^5 : 2^2 = 2^3.'],
['c1','order of operations','thứ tự thực hiện phép tính','Follow the order of operations.'],
['c1','parentheses (brackets)','dấu ngoặc','Calculate inside the parentheses first.'],
['c1','expression','biểu thức','Evaluate the expression.'],
['c1','evaluate / calculate','tính giá trị','Evaluate 2 + 3 · 4.'],
['c1','equation','phương trình / đẳng thức','Solve the equation x + 2 = 5.'],
['c1','unknown (variable)','ẩn số (biến)','Find the unknown x.'],
['c1','solve','giải','Solve for x.'],
['c1','transposition rule','quy tắc chuyển vế','Use the transposition rule: move a term to the other side and change its sign.'],
['c1','distributive property','tính chất phân phối','a(b + c) = ab + ac is the distributive property.'],
['c1','commutative property','tính chất giao hoán','a + b = b + a.'],
['c1','associative property','tính chất kết hợp','(a + b) + c = a + (b + c).'],
['c1','decimal','số thập phân','0.25 is a decimal.'],
['c1','terminating decimal','số thập phân hữu hạn','1/4 = 0.25 is a terminating decimal.'],
['c1','repeating (recurring) decimal','số thập phân vô hạn tuần hoàn','1/3 = 0.(3) is a repeating decimal.'],
['c1','period (of a decimal)','chu kì (của số thập phân)','The period of 0.(12) is 12.'],
/* ---- Chương 2: Số thực ---- */
['c2','square root','căn bậc hai','The square root of 9 is 3.'],
['c2','radical sign','dấu căn','√ is the radical sign.'],
['c2','perfect square','số chính phương','16 is a perfect square.'],
['c2','irrational number','số vô tỉ','√2 is an irrational number.'],
['c2','real number','số thực','Real numbers include rational and irrational numbers.'],
['c2','set','tập hợp','The set of real numbers.'],
['c2','subset','tập con','The integers are a subset of the rational numbers.'],
['c2','belongs to (∈)','thuộc','3 belongs to the set of natural numbers.'],
['c2','infinite non-repeating decimal','số thập phân vô hạn không tuần hoàn','π is an infinite non-repeating decimal.'],
['c2','pi (π)','số pi','π ≈ 3.14.'],
['c2','absolute value','giá trị tuyệt đối','The absolute value of -5 is 5.'],
['c2','distance','khoảng cách','Absolute value is the distance from 0.'],
['c2','round (rounding)','làm tròn','Round 3.14159 to two decimal places.'],
['c2','round to the nearest hundredth','làm tròn đến hàng phần trăm','3.146 rounded to the nearest hundredth is 3.15.'],
['c2','round to the nearest tenth','làm tròn đến hàng phần mười','3.14 rounded to the nearest tenth is 3.1.'],
['c2','round to the nearest whole number','làm tròn đến số nguyên','2.7 rounded to the nearest whole number is 3.'],
['c2','approximate (≈)','xấp xỉ','√2 ≈ 1.41.'],
['c2','estimate','ước lượng','Estimate the value of √30.'],
['c2','exact value','giá trị chính xác','Give the exact value.'],
['c2','between','nằm giữa','Find an integer between √5 and √10.'],
/* ---- Chương 3: Góc và đường thẳng song song ---- */
['c3','point','điểm','Mark a point O.'],
['c3','line','đường thẳng','Draw a line through two points.'],
['c3','line segment','đoạn thẳng','Measure the line segment AB.'],
['c3','ray','tia','Ray Ox starts at O.'],
['c3','intersect (intersection)','cắt nhau (giao điểm)','Two lines intersect at O.','/ˌɪntəˈsekt/','c6'],
['c3','collinear points','các điểm thẳng hàng','A, B and C are collinear points.'],
['c3','angle','góc','Angle xOy has vertex O.'],
['c3','vertex (plural: vertices)','đỉnh','O is the vertex of the angle.'],
['c3','side of an angle','cạnh của góc','Ox and Oy are the sides of angle xOy.'],
['c3','degree','độ','A right angle measures 90 degrees.'],
['c3','measure of an angle','số đo góc','The measure of angle A is 50°.'],
['c3','protractor','thước đo góc','Use a protractor to measure the angle.'],
['c3','acute angle','góc nhọn','An acute angle is less than 90°.'],
['c3','right angle','góc vuông','A right angle is 90°.'],
['c3','obtuse angle','góc tù','An obtuse angle is between 90° and 180°.'],
['c3','straight angle','góc bẹt','A straight angle is 180°.'],
['c3','adjacent angles','hai góc kề nhau','Angles xOy and yOz are adjacent angles.'],
['c3','complementary angles','hai góc phụ nhau','Complementary angles add up to 90°.'],
['c3','supplementary angles','hai góc bù nhau','Supplementary angles add up to 180°.'],
['c3','linear pair (adjacent supplementary angles)','hai góc kề bù','A linear pair adds up to 180°.'],
['c3','vertical angles (vertically opposite angles)','hai góc đối đỉnh','Vertical angles are equal.'],
['c3','angle bisector','tia phân giác của góc','Om is the bisector of angle xOy.'],
['c3','bisect','chia đôi','Om bisects angle xOy.'],
['c3','perpendicular lines','hai đường thẳng vuông góc','Line a is perpendicular to line b.'],
['c3','perpendicular bisector','đường trung trực','The perpendicular bisector of a segment.','/ˌpɜːpənˈdɪkjʊlə baɪˈsektə/','c6'],
['c3','parallel lines','hai đường thẳng song song','Parallel lines never intersect.'],
['c3','transversal','đường thẳng cắt (cát tuyến)','A transversal cuts two parallel lines.'],
['c3','corresponding angles','hai góc đồng vị','Corresponding angles are equal when lines are parallel.'],
['c3','alternate interior angles','hai góc so le trong','Alternate interior angles are equal.'],
['c3','alternate exterior angles','hai góc so le ngoài','Alternate exterior angles are equal.'],
['c3','same-side interior angles','hai góc trong cùng phía','Same-side interior angles add up to 180°.'],
['c3','Euclid’s parallel postulate','tiên đề Euclid về đường thẳng song song','Through a point outside a line there is exactly one parallel line.'],
['c3','axiom (postulate)','tiên đề','An axiom is accepted without proof.'],
['c3','theorem','định lí','State the theorem.'],
['c3','converse (of a theorem)','định lí đảo','Write the converse of the theorem.','/ˈkɒnvɜːs/','c6'],
['c3','hypothesis (given)','giả thiết','Write the hypothesis and the conclusion.'],
['c3','conclusion','kết luận','The conclusion is that the lines are parallel.'],
['c3','prove (proof)','chứng minh','Prove that the angles are equal.'],
['c3','ruler / set square / compass','thước kẻ / ê ke / compa','Draw a perpendicular line with a set square.'],
['c3','figure (diagram)','hình vẽ','In the figure, Ax // By.'],
/* ---- Từ khóa thường gặp trong đề ---- */
['kw','Find the value of …','Tìm giá trị của …',''],
['kw','Find x if …','Tìm x biết …',''],
['kw','How many … are there?','Có bao nhiêu … ?','How many prime numbers are there between 30 and 60?'],
['kw','What is the measure of …?','Số đo của … là bao nhiêu?',''],
['kw','Write your answer as a fraction / decimal','Viết đáp án dưới dạng phân số / số thập phân',''],
['kw','in simplest form','ở dạng tối giản',''],
['kw','Which of the following … ?','Trong các … sau, … nào … ?',''],
['kw','statement (true / false)','khẳng định (đúng / sai)','Which of the following statements is false?'],
['kw','satisfy','thỏa mãn','How many integers x satisfy …?'],
['kw','greatest / smallest (least)','lớn nhất / nhỏ nhất','Which number is the greatest?'],
['kw','at most / at least','nhiều nhất / ít nhất',''],
['kw','sum of all values','tổng tất cả các giá trị',''],
['kw','left over','còn dư','There is 1 student left over.'],
['kw','a group of … students','một nhóm … học sinh',''],
['kw','litres (L)','lít','120 litres of water.'],
['kw','triangle','tam giác','Triangle ABC.'],
['kw','exterior angle (of a triangle)','góc ngoài (của tam giác)','Find the exterior angle at B.'],
/* ===== Bổ sung ===== */
/* ---- Ôn lớp 6 ---- */
['g6','even number / odd number','số chẵn / số lẻ','8 is an even number; 7 is an odd number.'],
['g6','consecutive numbers','các số liên tiếp','5, 6, 7 are consecutive numbers.'],
['g6','prime factorization','phân tích ra thừa số nguyên tố','The prime factorization of 12 is 2 × 2 × 3.'],
['g6','coprime (relatively prime)','nguyên tố cùng nhau','8 and 15 are coprime.'],
['g6','common divisor','ước chung','2 is a common divisor of 4 and 6.'],
['g6','common multiple','bội chung','12 is a common multiple of 3 and 4.'],
['g6','divisibility rule','dấu hiệu chia hết','Use the divisibility rule for 3.'],
['g6','quotient','thương','The quotient of 12 and 4 is 3.'],
['g6','two-digit number','số có hai chữ số','45 is a two-digit number.'],
['g6','tens digit','chữ số hàng chục','The tens digit of 47 is 4.'],
['g6','set of natural numbers','tập hợp số tự nhiên','Write the set of natural numbers less than 5.'],
['g6','element of a set','phần tử của tập hợp','2 is an element of the set {1, 2, 3}.'],
['g6','percentage (percent)','phần trăm','25 percent of 80 is 20.','/pəˈsentɪdʒ/','c4'],
['g6','ratio','tỉ số','The ratio of 2 to 3 is 2:3.'],
['g6','proportion','tỉ lệ thức','2/3 = 4/6 is a proportion.'],
['g6','total / altogether','tổng cộng','There are 36 heads altogether.'],
['g6','twice / three times','gấp đôi / gấp ba','Nam is twice as old as Lan.'],
['g6','less than / more than','ít hơn / nhiều hơn','A is 5 less than B.'],
['g6','average (mean)','trung bình cộng','The average of 4 and 8 is 6.'],
['g6','speed / time / distance','vận tốc / thời gian / quãng đường','Distance = speed × time.'],
/* ---- Chương 1: Số hữu tỉ ---- */
['c1','mixed number','hỗn số','1 1/2 is a mixed number.'],
['c1','improper fraction','phân số không tối giản (lớn hơn 1)','7/4 is an improper fraction.'],
['c1','proper fraction','phân số thực sự','3/4 is a proper fraction.'],
['c1','lowest common denominator (LCD)','mẫu số chung nhỏ nhất','The LCD of 1/4 and 1/6 is 12.'],
['c1','cross-multiply','nhân chéo','Cross-multiply to solve the proportion.'],
['c1','whole number part','phần nguyên','The whole number part of 3.7 is 3.'],
['c1','decimal point','dấu phẩy thập phân','Move the decimal point one place.'],
['c1','decimal place','chữ số thập phân','3.14 has two decimal places.'],
['c1','recurring decimal notation','kí hiệu chu kì','0.(3) means 0.333...'],
['c1','zero exponent','số mũ bằng 0','Any non-zero number to the power 0 is 1.'],
['c1','exponent rule (law of exponents)','quy tắc về luỹ thừa','Use the exponent rules to simplify.'],
['c1','power of a product','luỹ thừa của một tích','(ab)^n = a^n · b^n.'],
['c1','power of a quotient','luỹ thừa của một thương','(a/b)^n = a^n / b^n.'],
['c1','simplify an expression','rút gọn biểu thức','Simplify the expression 2(x + 3) − 2x.'],
['c1','expand (brackets)','khai triển (bỏ ngoặc)','Expand 3(x + 2).'],
['c1','like terms','các hạng tử đồng dạng','3x and 5x are like terms.'],
['c1','term','hạng tử','The expression 2x + 3 has two terms.'],
['c1','coefficient','hệ số','The coefficient of 5x is 5.'],
['c1','constant','hằng số','In 2x + 7, the constant is 7.'],
['c1','solution (root)','nghiệm','x = 3 is the solution of the equation.'],
['c1','isolate the variable','tách biến (đưa ẩn về một vế)','Isolate the variable on the left side.'],
['c1','left-hand side / right-hand side','vế trái / vế phải','Both sides of the equation are equal.'],
['c1','sign (positive or negative sign)','dấu','The product of two negatives has a positive sign.'],
['c1','rule of signs','quy tắc dấu','Use the rule of signs for multiplication.'],
['c1','remove brackets','bỏ dấu ngoặc','Remove the brackets, then collect like terms.'],
['c1','arrange (list) in order','sắp xếp theo thứ tự','Arrange the numbers in ascending order.'],
['c1','mean (average) of rational numbers','trung bình cộng của các số hữu tỉ','The mean of 1/2 and 1/4 is 3/8.'],
['c1','telescoping sum','tổng thu gọn (khử liên tiếp)','Use a telescoping sum to evaluate the series.'],
['c1','pattern (sequence)','quy luật (dãy số)','Find the pattern in the sequence.'],
['c1','term of a sequence','số hạng của dãy','The next term is 16.'],
['c1','between two numbers','nằm giữa hai số','Find a fraction between 1/3 and 1/2.'],
['c1','integer part / fractional part','phần nguyên / phần phân số','The integer part of 5/2 is 2.'],
['c1','ratio of two numbers','tỉ số của hai số','The ratio of 3/4 to 1/2 is 3/2.'],
/* ---- Chương 2: Số thực ---- */
['c2','cube root','căn bậc ba','The cube root of 8 is 2.'],
['c2','principal (non-negative) square root','căn bậc hai số học','The principal square root of 9 is 3.'],
['c2','radicand','biểu thức dưới dấu căn','In √16, the radicand is 16.'],
['c2','rational and irrational numbers','số hữu tỉ và số vô tỉ','Real numbers are rational or irrational.'],
['c2','natural, integer, rational, real','số tự nhiên, nguyên, hữu tỉ, thực','N ⊂ Z ⊂ Q ⊂ R.'],
['c2','is a subset of (⊂)','là tập con của','The set of integers is a subset of the rationals.'],
['c2','union (∪)','hợp của hai tập hợp','Q ∪ I = R.'],
['c2','intersection (∩)','giao của hai tập hợp','Q ∩ I is the empty set.'],
['c2','empty set (∅)','tập rỗng','The empty set has no elements.'],
['c2','number axis (real number line)','trục số thực','Mark √2 on the number axis.'],
['c2','represent on the number line','biểu diễn trên trục số','Represent 3/2 on the number line.'],
['c2','opposite of a real number','số đối của một số thực','The opposite of √2 is −√2.'],
['c2','compare real numbers','so sánh các số thực','Compare √7 and 2.6.'],
['c2','distance from a point to the origin','khoảng cách từ một điểm đến gốc','|x| is the distance from x to 0.'],
['c2','modulus (absolute value) equation','phương trình chứa giá trị tuyệt đối','Solve the equation |x − 2| = 5.'],
['c2','non-negative','không âm','An absolute value is always non-negative.'],
['c2','minimum / maximum value','giá trị nhỏ nhất / lớn nhất','Find the minimum value of |x| + 1.'],
['c2','round up / round down','làm tròn lên / làm tròn xuống','Round 3.46 up to 3.5.'],
['c2','rounding rule','quy tắc làm tròn','If the next digit is 5 or more, round up.'],
['c2','significant figure','chữ số có nghĩa','3.14 has three significant figures.'],
['c2','nearest hundred / thousand','hàng trăm / nghìn gần nhất','Round 2 468 to the nearest hundred.'],
['c2','error (margin of error)','sai số','The error of rounding is at most 0.05.'],
['c2','calculator','máy tính cầm tay','Use a calculator to find √7.'],
['c2','integer solutions','nghiệm nguyên','Find all integer solutions of the inequality.'],
['c2','inequality','bất đẳng thức / bất phương trình','x < 5 is an inequality.'],
['c2','strictly between','nằm giữa (không kể hai đầu)','x lies strictly between 1 and 4.'],
['c2','lies between','nằm trong khoảng','√10 lies between 3 and 4.'],
['c2','square of a number','bình phương của một số','The square of −3 is 9.'],
['c2','perfect cube','lập phương đúng','27 is a perfect cube.'],
['c2','decimal expansion','khai triển thập phân','The decimal expansion of π never repeats.'],
['c2','never terminates','không bao giờ kết thúc','An irrational number never terminates.'],
['c2','is it rational or irrational?','là số hữu tỉ hay vô tỉ?','Is √20 rational or irrational?'],
['c2','side length of a square','độ dài cạnh hình vuông','A square of area 25 has side length 5.'],
['c2','area / perimeter','diện tích / chu vi','Find the area of the square.'],
/* ---- Chương 3: Góc & đường thẳng song song ---- */
['c3','plane','mặt phẳng','Two lines in a plane may be parallel.'],
['c3','endpoint','đầu mút','A segment has two endpoints.'],
['c3','midpoint','trung điểm','M is the midpoint of AB.','/ˈmɪdpɔɪnt/','c6'],
['c3','length of a segment','độ dài đoạn thẳng','The length of AB is 5 cm.'],
['c3','opposite rays','hai tia đối nhau','Ox and Oy are opposite rays.'],
['c3','common vertex','đỉnh chung','Two angles with a common vertex.'],
['c3','common side','cạnh chung','The two angles share a common side.','/ˈkɒmən/','c5'],
['c3','interior / exterior','bên trong / bên ngoài','Point C lies in the interior of the angle.'],
['c3','lies inside the angle','nằm trong góc','Ray Om lies inside angle xOy.'],
['c3','full angle (complete turn)','góc đầy (một vòng)','A full angle is 360°.'],
['c3','reflex angle','góc lớn hơn 180° (góc phản)','A reflex angle is greater than 180°.'],
['c3','right angle symbol','kí hiệu góc vuông','Draw the right angle symbol.'],
['c3','congruent (equal) angles','các góc bằng nhau','Vertical angles are congruent.'],
['c3','sum of angles','tổng các góc','The sum of the angles around a point is 360°.'],
['c3','angles around a point','các góc quanh một điểm','Angles around a point add up to 360°.'],
['c3','angles on a straight line','các góc trên một đường thẳng','Angles on a straight line add up to 180°.'],
['c3','two angles are equal','hai góc bằng nhau','Two angles are equal if they have the same measure.'],
['c3','sum is 90° / 180°','có tổng bằng 90° / 180°','Two angles whose sum is 90° are complementary.'],
['c3','one angle is 3 times the other','một góc gấp 3 lần góc kia','One angle is 3 times the other.'],
['c3','exceeds by','lớn hơn (một lượng)','Angle A exceeds angle B by 20°.'],
['c3','difference of two angles','hiệu của hai góc','The difference of the two angles is 30°.'],
['c3','complement / supplement of an angle','góc phụ / góc bù của một góc','The supplement of 70° is 110°.'],
['c3','line drawn through a point','đường thẳng vẽ qua một điểm','Draw a line through A perpendicular to d.'],
['c3','draw a line parallel to','vẽ đường thẳng song song với','Draw a line parallel to AB through C.'],
['c3','distinct (different) lines','các đường thẳng phân biệt','Five distinct lines pass through O.'],
['c3','pair of vertical angles','cặp góc đối đỉnh','Two intersecting lines form two pairs of vertical angles.'],
['c3','intersecting lines','hai đường thẳng cắt nhau','Intersecting lines share exactly one point.'],
['c3','coincide','trùng nhau','Two coinciding lines are the same line.'],
['c3','cut by a transversal','bị cắt bởi một cát tuyến','Two parallel lines cut by a transversal.'],
['c3','interior angles / exterior angles','góc trong / góc ngoài','Alternate interior angles are equal.'],
['c3','same side of the transversal','cùng phía của cát tuyến','Same-side interior angles lie on the same side.'],
['c3','opposite sides of the transversal','khác phía của cát tuyến','Alternate angles are on opposite sides.'],
['c3','alternate angles are equal','hai góc so le trong bằng nhau','If a ∥ b, alternate angles are equal.'],
['c3','sum of same-side interior angles is 180°','hai góc trong cùng phía bù nhau','If a ∥ b, same-side interior angles are supplementary.'],
['c3','two lines are parallel if …','hai đường thẳng song song nếu …','Two lines are parallel if a pair of corresponding angles are equal.'],
['c3','sign (criterion) for parallel lines','dấu hiệu nhận biết hai đường thẳng song song','State the criterion for parallel lines.'],
['c3','property of parallel lines','tính chất của hai đường thẳng song song','Use the property of parallel lines.'],
['c3','perpendicular to the same line','cùng vuông góc với một đường thẳng','Two lines perpendicular to the same line are parallel.'],
['c3','parallel to the same line','cùng song song với một đường thẳng','Two lines parallel to a third line are parallel to each other.'],
['c3','unique (exactly one)','duy nhất','There is exactly one line through A parallel to d.'],
['c3','through a point outside a line','qua một điểm nằm ngoài đường thẳng','Through a point outside a line, draw a parallel.'],
['c3','if … then …','nếu … thì …','If two lines are parallel, then alternate angles are equal.'],
['c3','true / false statement','mệnh đề đúng / sai','This statement is false.'],
['c3','counterexample','phản ví dụ','Give a counterexample to the statement.','/ˈkaʊntərɪɡzɑːmpl/','c5'],
['c3','reason (justify)','giải thích (lập luận)','Give a reason for each step.'],
['c3','denote (notation)','kí hiệu','Denote the angle by ∠ABC.'],
['c3','in the figure','trong hình vẽ','In the figure, Ax ∥ By.'],
['c3','draw an auxiliary line','kẻ đường phụ','Draw an auxiliary line through C parallel to Ax.'],
['c3','broken line (zigzag)','đường gấp khúc','Use an auxiliary line for the broken line ACB.'],
['c3','angle at a vertex','góc tại đỉnh','Find the angle at vertex C.'],
/* ---- Từ khóa trong đề bài ---- */
['kw','Calculate …','Tính …','Calculate 3/4 + 1/2.'],
['kw','Simplify …','Rút gọn …','Simplify the expression.'],
['kw','Solve for x','Tìm x','Solve for x: 2x + 3 = 9.'],
['kw','Prove that …','Chứng minh rằng …','Prove that a ∥ b.'],
['kw','Show that …','Chứng tỏ rằng …','Show that the value is an integer.'],
['kw','Compare … and …','So sánh … và …','Compare 2/3 and 3/5.'],
['kw','Arrange in order','Sắp xếp theo thứ tự','Arrange in order from smallest to largest.'],
['kw','Determine / Find out','Xác định / Tìm ra','Determine whether the statement is true.'],
['kw','Draw a figure','Vẽ hình','Draw a figure and find the angle.'],
['kw','Given that …','Cho biết …','Given that Ax ∥ By.'],
['kw','Suppose / Assume','Giả sử','Assume that x is positive.'],
['kw','respectively','lần lượt','The angles measure 50° and 60° respectively.'],
['kw','Express … as a fraction','Viết … dưới dạng phân số','Express 0.75 as a fraction.'],
['kw','correct to … decimal places','chính xác đến … chữ số thập phân','Give the answer correct to 2 decimal places.'],
['kw','exactly / only one','chính xác / chỉ một','There is exactly one solution.'],
['kw','at least / at most','ít nhất / nhiều nhất','At least two angles are equal.'],
['kw','how many different …','có bao nhiêu … khác nhau','How many different lines can be drawn?'],
['kw','is equal to / equals','bằng','x equals 5.'],
['kw','the number of …','số lượng …','The number of pairs is 10.'],
['kw','whose … is','mà … của nó là','A number whose square is 49.'],
['kw','each / every','mỗi / mọi','Each angle measures 30°.'],
['kw','all possible values','tất cả các giá trị có thể','Find all possible values of x.'],
['kw','positive integer','số nguyên dương','Find the smallest positive integer n.'],
['kw','negative integer','số nguyên âm','Find the largest negative integer.'],
['kw','the product of all …','tích của tất cả …','Find the product of all values of x.'],
['kw','digit sum','tổng các chữ số','The digit sum is 9.'],
['kw','chickens and rabbits (puzzle)','bài toán gà và thỏ','A farm has chickens and rabbits.'],
['kw','heads and legs','đầu và chân','36 heads and 100 legs.'],
['kw','score / points','điểm số','A correct answer scores 5 points.'],
['kw','a test has … questions','bài kiểm tra có … câu','A test has 20 questions.'],
/* ---- Chương 5: Thu thập và biểu diễn dữ liệu ---- */
['c4','data','dữ liệu','The data are numbers, so they are quantitative.','/ˈdeɪtə/'],
['c4','collect (data)','thu thập (dữ liệu)','We collect data by asking our classmates.','/kəˈlekt/'],
['c4','survey','cuộc khảo sát','Class 7A made a survey about favourite sports.','/ˈsɜːveɪ/'],
['c4','questionnaire','phiếu hỏi','Please fill in this questionnaire.','/ˌkwestʃəˈneə/'],
['c4','quantitative (numerical) data','dữ liệu định lượng (là số)','Heights and scores are quantitative data.','/ˈkwɒntɪtətɪv/'],
['c4','qualitative (categorical) data','dữ liệu định tính (không là số)','Favourite colour is qualitative data.','/ˈkwɒlɪtətɪv/'],
['c4','ordinal data','dữ liệu có thể sắp thứ tự','poor < good < excellent are ordinal data.','/ˈɔːdɪnəl/'],
['c4','sample','mẫu (nhóm được hỏi)','We asked a sample of 30 out of 600 students.','/ˈsɑːmpəl/'],
['c4','representative','mang tính đại diện','The sample must be representative of the whole school.','/ˌreprɪˈzentətɪv/'],
['c4','reasonable','hợp lí','A test score of 8 out of 10 is reasonable.','/ˈriːzənəbəl/'],
['c4','unreasonable','không hợp lí','The data are unreasonable because the total is 110%.','/ʌnˈriːzənəbəl/'],
['c4','frequency table','bảng thống kê (bảng tần số)','Put the results in a frequency table.','/ˈfriːkwənsi ˈteɪbəl/'],
['c4','bar chart (column chart)','biểu đồ cột','The height of each bar shows the number of students.','/ˈbɑː tʃɑːt/'],
['c4','pie chart','biểu đồ hình quạt tròn','A pie chart shows the parts of one whole.','/ˈpaɪ tʃɑːt/'],
['c4','sector','hình quạt','Mangoes make up the biggest sector.','/ˈsektə/'],
['c4','central angle','góc ở tâm','25% of the circle has a central angle of 90°.','/ˈsentrəl ˈæŋɡəl/'],
['c4','line graph','biểu đồ đoạn thẳng','A line graph shows changes over time.','/ˈlaɪn ɡrɑːf/'],
['c4','per cent (%)','phần trăm','35% is read thirty-five per cent.','/pəˈsent/'],
['c4','increase','tăng','The temperature increased by 3°C.','/ɪnˈkriːs/'],
['c4','decrease','giảm','The number of books decreased from 35 to 30.','/dɪˈkriːs/'],
['c4','trend','xu hướng','The trend is going up.','/trend/'],
['c4','observation','quan sát','We count the cars by observation.'],
['c4','interview','phỏng vấn','We did an interview with the school librarian.'],
['c4','existing sources','nguồn có sẵn','Books and the Internet are existing sources.'],
['c4','horizontal axis','trục nằm ngang','The horizontal axis shows the time.'],
['c4','vertical axis','trục thẳng đứng','The vertical axis shows the quantity.'],
['c4','make up … %','chiếm … %','Mangoes make up 35% of the pie chart.'],
/* ---- Chương 4: Tam giác cân, đường trung trực ---- */
['c6','isosceles triangle','tam giác cân','Triangle ABC with AB = AC is an isosceles triangle.','/aɪˈsɒsəliːz/'],
['c6','isosceles at A','cân tại A','Triangle ABC is isosceles at A, so A is the vertex.'],
['c6','legs (of an isosceles triangle)','hai cạnh bên','AB and AC are the legs.','/leɡz/'],
['c6','base (of an isosceles triangle)','cạnh đáy','BC is the base.','/beɪs/'],
['c6','vertex angle (apex angle)','góc ở đỉnh','Angle A is the vertex angle.','/ˈvɜːteks/, /ˈeɪpeks/'],
['c6','base angles','các góc ở đáy','The two base angles are equal.'],
['c6','equilateral triangle','tam giác đều','Each angle of an equilateral triangle is 60°.','/ˌiːkwɪˈlætərəl/'],
['c6','right isosceles triangle','tam giác vuông cân','A right isosceles triangle has angles 90°, 45°, 45°.'],
['c6','scalene triangle','tam giác thường (ba cạnh khác nhau)','A triangle with sides 3, 4, 6 is scalene.','/ˈskeɪliːn/'],
['c6','perpendicular','vuông góc','Line d is perpendicular to AB.','/ˌpɜːpənˈdɪkjʊlə/'],
['c6','equidistant (from)','cách đều','M is equidistant from A and B, so MA = MB.','/ˌiːkwɪˈdɪstənt/'],
['c6','axis of symmetry','trục đối xứng','An isosceles triangle has an axis of symmetry.','/ˈæksɪs/, /ˈsɪmətri/'],
['c6','symmetric (about a line)','đối xứng (qua một đường thẳng)','A and B are symmetric about d.'],
['c6','compass','com-pa','Use a compass to draw the arcs.','/ˈkʌmpəs/'],
['c6','arc','cung tròn','Draw an arc with centre A.','/ɑːk/'],
['c6','straightedge','thước thẳng','Use a straightedge to draw line MN.'],
/* ---- Chương 4: Tam giác bằng nhau ---- */
['c5','corresponding angles (of congruent triangles)','các góc tương ứng','Angle A and angle D are corresponding angles.','/ˌkɒrəˈspɒndɪŋ/'],
['c5','congruent','bằng nhau (hai hình)','Triangle ABC is congruent to triangle DEF.','/ˈkɒŋɡruənt/'],
['c5','corresponding sides','các cạnh tương ứng','AB and DE are corresponding sides.','/ˌkɒrəˈspɒndɪŋ/'],
['c5','included angle','góc xen giữa (hai cạnh)','Angle B is the included angle of AB and BC.','/ɪnˈkluːdɪd/'],
['c5','included side','cạnh xen giữa (hai góc)','BC is the included side of angles B and C.','/ɪnˈkluːdɪd/'],
['c5','adjacent','kề','Angles B and C are adjacent to side BC.','/əˈdʒeɪsnt/'],
['c5','Side–Angle–Side (SAS)','cạnh – góc – cạnh (c.g.c)','Triangles are congruent by SAS.'],
['c5','Angle–Side–Angle (ASA)','góc – cạnh – góc (g.c.g)','Triangles are congruent by ASA.'],
['c5','Angle–Angle–Angle (AAA)','góc – góc – góc (g.g.g): không phải trường hợp bằng nhau','AAA is not a congruence test.'],
['c5','criterion (plural: criteria)','trường hợp (dấu hiệu) bằng nhau','SAS is a congruence criterion.','/kraɪˈtɪəriən/'],
['c5','leg','cạnh góc vuông','The two legs of a right triangle are equal.','/leɡ/'],
['c5','hypotenuse','cạnh huyền','The hypotenuse is opposite the right angle.','/haɪˈpɒtənjuːz/'],
['c5','similar','đồng dạng (cùng hình dạng)','Two equilateral triangles are similar but not congruent.','/ˈsɪmələ/'],
['c5','Therefore … (⇒)','Do đó …','Therefore triangle ABC = triangle DEF (SAS).'],
['c5','Consider triangles … and …','Xét tam giác … và …','Consider triangles OAC and OBD.'],
];
const VOCAB = VOCAB_RAW.map(([g,en,vi,ex,ipa,also])=>({g,en,vi,ex,ipa,also}));

/* ===== Giao diện tab Ôn từ vựng ===== */
const vs = { only:null, game:null, mode:'game', group:'all', unknownOnly:false, idx:0, flipped:false, q:'', deck:[], quiz:null };
function vKnownSet(){ try{ return new Set(JSON.parse(localStorage.getItem('tvo_known')||'[]')); }catch(e){ return new Set(); } }
function vSaveKnown(s){ try{ localStorage.setItem('tvo_known', JSON.stringify([...s])); }catch(e){} }
const vKey = w => w.g+'|'+w.en;
const vIn = (w,g) => w.g===g || w.also===g;
function vPool(){
  if(vs.only) return vs.only;
  const known = vKnownSet();
  const list = VOCAB.filter(w => (vs.group==='all' || vIn(w,vs.group)) && (!vs.unknownOnly || !known.has(vKey(w))));
  return vs.group==='all' ? list : [...list.filter(w=>w.g===vs.group), ...list.filter(w=>w.g!==vs.group)];   // từ chính của bài đứng trước, từ học lại đứng sau
}
function speak(text){
  try{
    const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g,'').replace(/[/…]/g,' ')); u.lang='en-US'; u.rate=.9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }catch(e){}
}

function showVocab(){
  if(vs.game){ clearInterval(vs.game.timer); vs.game=null; }
  cur=null; stopExam(); $('#timer').style.display='none'; $('#bar i').style.width='100%'; renderSteps(-1); updateScore();
  const known = vKnownSet();
  const knownIn = k => { const ws=VOCAB.filter(w=>k==='all'||vIn(w,k)); return [ws.filter(w=>known.has(vKey(w))).length, ws.length]; };
  const groups = [['all','Tất cả từ vựng'],...Object.entries(VOCAB_GROUPS)];
  const [kn,all] = knownIn('all');
  setStage(`<div class="vocab">
    <div class="vhead">
      <div><h1>Ôn từ vựng Toán tiếng Anh</h1>
      <p class="lead">Từ đầu lớp 7 đến hết chương Thu thập và biểu diễn dữ liệu.</p></div>
      <div class="vprog"><span>Đã thuộc <b id="vkn">${kn}/${all}</b> từ</span><div class="track"><i id="vkb" style="width:${kn/all*100}%"></i></div></div>
    </div>
    <div class="vlayout">
      <nav class="vgroups" aria-label="Nhóm từ vựng">
        ${groups.map(([k,t])=>{ const [a,b]=knownIn(k); return `<button class="vchip ${!vs.only&&vs.group===k?'on':''}" data-g="${k}" aria-pressed="${!vs.only&&vs.group===k}"><span>${t}</span><small>${a?a+'/'+b:b}</small></button>`; }).join('')}
      </nav>
      <div class="vselect"><label for="vgsel">Nhóm từ</label><select id="vgsel">${vs.only?'<option value="" selected>Các từ vừa làm sai</option>':''}${groups.map(([k,t])=>`<option value="${k}" ${!vs.only&&vs.group===k?'selected':''}>${t} (${knownIn(k)[1]})</option>`).join('')}</select></div>
      <div class="card vcard">
        ${vs.only?`<p class="vnote">Đang ôn <b>${vs.only.length}</b> từ vừa làm sai. Chọn một nhóm từ để quay về bình thường.</p>`:''}
        <div class="vtools">
          <div class="seg">${[['game','game','Trò chơi'],['cards','cards','Thẻ ghi nhớ'],['list','list','Danh sách'],['quiz','target','Trắc nghiệm']].map(([m,i,t])=>`<button class="${vs.mode===m?'on':''}" data-m="${m}" aria-pressed="${vs.mode===m}">${ic(i,18)}<span>${t}</span></button>`).join('')}</div>
          <label class="chk"><input type="checkbox" id="unk" ${vs.unknownOnly?'checked':''}> Chỉ từ chưa thuộc</label>
        </div>
        <div id="vbody"></div>
      </div>
    </div>
  </div>`);
  const pickG = g => { if(!g) return; vs.only=null; vs.group=g; vs.idx=0; vs.flipped=false; vs.quiz=null; showVocab(); };
  document.querySelectorAll('.vchip').forEach(b=>b.onclick=()=>pickG(b.dataset.g));
  $('#vgsel').onchange = e => pickG(e.target.value);
  document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{ vs.mode=b.dataset.m; vs.idx=0; vs.flipped=false; vs.quiz=null; showVocab(); });
  $('#unk').onchange = e => { vs.only=null; vs.unknownOnly=e.target.checked; vs.idx=0; vs.flipped=false; vs.quiz=null; showVocab(); };
  vRenderBody();
}

function vSyncKnown(){
  const s=vKnownSet(), n=VOCAB.filter(w=>s.has(vKey(w))).length;
  if($('#vkn')){ $('#vkn').textContent=n+'/'+VOCAB.length; $('#vkb').style.width=n/VOCAB.length*100+'%'; }
  document.querySelectorAll('.vchip').forEach(b=>{ const ws=VOCAB.filter(w=>b.dataset.g==='all'||vIn(w,b.dataset.g)), k=ws.filter(w=>s.has(vKey(w))).length; b.querySelector('small').textContent = k?k+'/'+ws.length:ws.length; });
}
function vRenderBody(){
  const body=$('#vbody'), pool=vPool();
  if(!pool.length){ body.innerHTML = `<p class="center muted" style="padding:30px">Bạn đã thuộc hết các từ trong nhóm này.</p>`; return; }
  if(vs.mode==='game')  return vGame(body,pool);
  if(vs.mode==='cards') return vCards(body,pool);
  if(vs.mode==='list')  return vList(body,pool);
  return vQuiz(body,pool);
}

function vCards(body,pool){
  if(vs.deck.length!==pool.length || vs.idx>=pool.length || !vs.deck.every(w=>pool.includes(w))) vs.deck = pool;
  const deck=vs.deck, w=deck[vs.idx], known=vKnownSet(), isK=known.has(vKey(w));
  body.innerHTML = `<div class="qno"><span class="fc-count">Thẻ ${vs.idx+1}/${deck.length}</span><span class="tag">${esc(VOCAB_GROUPS[vs.group!=='all'&&vIn(w,vs.group)?vs.group:w.g])}</span></div>
    <div class="fc ${vs.flipped?'flip':''}" id="fc" role="button" tabindex="0" aria-label="Lật thẻ"><div class="fc-in">
      <div class="fc-face fc-front"><div class="fc-en">${esc(w.en)}</div>${w.ipa?`<div class="ipa">${esc(w.ipa)}</div>`:''}<button class="spk" id="spk" aria-label="Nghe phát âm">${ic('sound')}</button><div class="fc-tip">Bấm vào thẻ để xem nghĩa</div></div>
      <div class="fc-face fc-back"><div class="fc-vi">${esc(w.vi)}</div>${w.ex?`<div class="fc-ex">${esc(w.ex)}</div>`:''}<div class="fc-tip">${esc(w.en)}</div></div>
    </div></div>
    <div class="row fc-ctl">
      <button class="btn alt" id="prev" aria-label="Thẻ trước">${ic('left')}</button>
      <button class="btn ${isK?'done':''}" id="know">${isK?ic('check')+' Đã thuộc':'Đánh dấu đã thuộc'}</button>
      <button class="btn alt" id="next" aria-label="Thẻ sau">${ic('right')}</button>
      <button class="btn alt" id="shuf">${ic('shuffle')} Trộn thẻ</button>
    </div><div class="kbd-hint">Phím tắt: <kbd>←</kbd> <kbd>→</kbd> chuyển thẻ, <kbd>Space</kbd> lật thẻ</div>`;
  const go = d => { vs.idx=(vs.idx+d+deck.length)%deck.length; vs.flipped=false; vCards(body,pool); };
  $('#fc').onclick = e => { if(e.target.closest('#spk')) return; vs.flipped=!vs.flipped; $('#fc').classList.toggle('flip'); };
  $('#spk').onclick = () => speak(w.en);
  $('#prev').onclick=()=>go(-1); $('#next').onclick=()=>go(1);
  $('#shuf').onclick=()=>{ vs.deck=shuffle(pool); vs.idx=0; vs.flipped=false; vCards(body,pool); };
  $('#know').onclick=()=>{ const s=vKnownSet(); s.has(vKey(w))?s.delete(vKey(w)):s.add(vKey(w)); vSaveKnown(s); vCards(body,pool); vSyncKnown(); };
}
document.addEventListener('keydown', e => {
  if(typeof curTab==='undefined' || curTab!=='vocab' || vs.mode!=='cards' || !$('#fc') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(e.key==='ArrowRight') $('#next').click(); else if(e.key==='ArrowLeft') $('#prev').click(); else if((e.key===' '||e.key==='Enter') && !(document.activeElement.tagName==='BUTTON')){ e.preventDefault(); $('#fc').click(); }
});

function vList(body,pool){
  const known=vKnownSet(), q=vs.q.trim().toLowerCase();
  const rows = pool.filter(w=>!q || w.en.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q));
  body.innerHTML = `<div class="input-wrap">${ic('search')}<input type="text" id="vq" placeholder="Tìm từ tiếng Anh hoặc tiếng Việt" aria-label="Tìm từ" value="${esc(vs.q)}"></div>
    ${rows.length?`<ul class="vlist">${rows.map((w,i)=>`<li><button class="spk" data-s="${i}" aria-label="Nghe ${esc(w.en)}">${ic('sound',18)}</button>
      <div class="vl-en"><b>${esc(w.en)}</b>${w.ipa?`<span class="ipa">${esc(w.ipa)}</span>`:''}${w.ex?`<p>${esc(w.ex)}</p>`:''}</div>
      <div class="vl-vi">${esc(w.vi)}</div>
      <label class="chk"><input type="checkbox" data-k="${i}" ${known.has(vKey(w))?'checked':''}><span>Thuộc</span></label></li>`).join('')}</ul>`:'<p class="empty-lb">Không tìm thấy từ nào. Thử gõ ngắn hơn hoặc chọn “Tất cả từ vựng”.</p>'}`;
  const inp=$('#vq'); inp.oninput=()=>{ vs.q=inp.value; const p=inp.selectionStart; vList(body,pool); const n=$('#vq'); n.focus(); n.setSelectionRange(p,p); };
  body.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>speak(rows[+b.dataset.s].en));
  body.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{ const s=vKnownSet(), k=vKey(rows[+c.dataset.k]); c.checked?s.add(k):s.delete(k); vSaveKnown(s); vSyncKnown(); });
}

function vQuiz(body,pool){
  if(pool.length<4){ body.innerHTML='<p class="center muted" style="padding:30px">Cần ít nhất 4 từ trong bộ lọc để làm trắc nghiệm.</p>'; return; }
  if(!vs.quiz){
    const items = shuffle(pool).slice(0,10).map(w=>{
      const rev = Math.random()<.5;   // false: En → Vi, true: Vi → En
      const others = shuffle(VOCAB.filter(x=>x!==w && (rev?x.en:x.vi)!==(rev?w.en:w.vi))).slice(0,3);
      return { w, rev, opts:shuffle([w,...others]) };
    });
    vs.quiz = { items, n:0, score:0, wrong:[] };
  }
  const Q=vs.quiz;
  if(Q.n>=Q.items.length){
    body.innerHTML = `<div class="center"><div class="result-mark ${Q.score>=Q.items.length*.8?'gold':'plain'}">${ic(Q.score>=Q.items.length*.8?'trophy':'book',44)}</div><div class="big">${Q.score}/${Q.items.length}</div>
      ${Q.wrong.length?`<div style="text-align:left"><h2>Cần ôn lại</h2><ul class="wrong">${Q.wrong.map(w=>`<li><b>${esc(w.en)}</b>: ${esc(w.vi)}</li>`).join('')}</ul></div>`:'<p>Xuất sắc, bạn nhớ hết rồi!</p>'}
      <button class="btn" id="again">${ic('redo')} Làm bộ khác</button></div>`;
    $('#again').onclick=()=>{ vs.quiz=null; vQuiz(body,pool); };
    if(Q.score>=Q.items.length*.8) confetti();
    return;
  }
  const it=Q.items[Q.n], lab = o => it.rev ? o.en : o.vi;
  body.innerHTML = `<div class="qno">Câu ${Q.n+1}/${Q.items.length} · ${it.rev?'Chọn từ tiếng Anh đúng':'Chọn nghĩa tiếng Việt đúng'}</div>
    <div class="q vq"><b>${esc(it.rev?it.w.vi:it.w.en)}</b> ${it.rev?'':`<button class="spk" id="qs" aria-label="Nghe phát âm">${ic('sound')}</button>`}</div>
    <div class="opts">${it.opts.map((o,i)=>`<button class="opt" data-i="${i}"><b>${'ABCD'[i]}</b><span>${esc(lab(o))}</span></button>`).join('')}</div><div class="fb" id="fb"></div>`;
  const qs=$('#qs'); if(qs) qs.onclick=()=>speak(it.w.en);
  let locked=false;
  body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    if(locked) return; locked=true; const o=it.opts[+b.dataset.i], ok=o===it.w; b.classList.add(ok?'ok':'bad'); (ok?sfxCorrect():sfxWrong());
    if(ok) Q.score++; else { Q.wrong.push(it.w); body.querySelectorAll('.opt')[it.opts.indexOf(it.w)].classList.add('ok'); const s=vKnownSet(); s.delete(vKey(it.w)); vSaveKnown(s); }
    setTimeout(()=>{ Q.n++; vQuiz(body,pool); }, ok?600:1400);
  });
}

/* ===== Trò chơi tổng hợp: gộp 6 minigame trong một lượt chơi ===== */
const VG_N = 15, VG_LIVES = 3;
const VG_TYPES = {
  mean:    {name:'Chọn nghĩa',          icon:'letters', t:20},
  word:    {name:'Chọn từ tiếng Anh',   icon:'translate', t:20},
  listen:  {name:'Nghe & chọn nghĩa',   icon:'headphones', t:20},
  type:    {name:'Gõ từ tiếng Anh',     icon:'keyboard', t:35},
  scramble:{name:'Sắp xếp lại',         icon:'puzzle', t:40},
  match:   {name:'Ghép cặp',            icon:'link', t:45},
};
const vgMain  = en => en.replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
const vgNorm  = s  => s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const vgTypable = w => !/[…\/?]/.test(w.en) && /[a-z]/i.test(vgMain(w.en)) && vgMain(w.en).length<=28;
function vgTokens(w){
  if(/[…\/?]/.test(w.en)) return null;
  const main=vgMain(w.en), words=main.split(/\s+/).filter(Boolean);
  if(words.length>=2 && words.length<=5) return words;
  if(words.length===1 && /^[A-Za-z]{4,14}$/.test(main)) return main.split('');
  return null;
}
function vgAnswers(w){
  const set=new Set([vgNorm(w.en), vgNorm(vgMain(w.en))]);
  (w.en.match(/\(([^)]*)\)/g)||[]).forEach(m=>set.add(vgNorm(m.slice(1,-1))));
  set.delete(''); return set;
}
function vgDistract(w, field, n=3){
  const same = shuffle(VOCAB.filter(x=>x!==w && x.g===w.g && x[field]!==w[field]));
  const rest = shuffle(VOCAB.filter(x=>x!==w && x.g!==w.g && x[field]!==w[field]));
  const out=[]; for(const x of [...same,...rest]){ if(!out.some(o=>o[field]===x[field])) out.push(x); if(out.length>=n) break; }
  return out;
}
function vgBuild(pool){
  const words=shuffle(pool); let p=0;
  const take = pred => { for(let k=0;k<words.length;k++){ const w=words[(p+k)%words.length]; if(!pred||pred(w)){ p=(p+k+1)%words.length; return w; } } return null; };
  const order=[]; while(order.length<VG_N) order.push(...shuffle(Object.keys(VG_TYPES)));
  const list=[];
  for(const t of order.slice(0,VG_N)){
    if(t==='match'){ const ws=[]; for(let k=0;k<5;k++){ const w=take(x=>!ws.includes(x)); if(w&&!ws.includes(w)) ws.push(w); } if(ws.length>=4){ list.push({type:t,pairs:ws}); continue; } }
    else if(t==='type'){ const w=take(vgTypable); if(w){ list.push({type:t,w}); continue; } }
    else if(t==='scramble'){ const w=take(x=>!!vgTokens(x)); if(w){ const tk=vgTokens(w); let sh=shuffle(tk), tries=0; while(sh.join('|')===tk.join('|') && tries++<10) sh=shuffle(tk); list.push({type:t,w,tokens:sh}); continue; } }
    else { list.push({type:t,w:take()}); continue; }
    list.push({type:'mean',w:take()});
  }
  return list;
}

function vGame(body,pool){
  if(pool.length<5){ body.innerHTML='<p class="center muted" style="padding:30px">Cần ít nhất 5 từ trong bộ lọc để chơi trò chơi.</p>'; return; }
  const best = +(localStorage.getItem('tvo_vbest')||0);
  body.innerHTML = `<div class="vg-intro">
    <h2>${VG_N} thử thách từ ${pool.length} từ đang chọn</h2>
    <p>Mỗi lượt trộn ${Object.keys(VG_TYPES).length} trò chơi nhỏ. Bạn có <span class="hearts">${ic('heart',18).repeat(VG_LIVES)}</span>, sai hoặc hết giờ mất 1 mạng. Trả lời nhanh và đúng liên tiếp để nhận thêm điểm.</p>
    ${best?`<p class="muted">Điểm cao nhất của bạn: <b>${best}</b></p>`:''}
    <div class="vg-types">${Object.values(VG_TYPES).map(t=>`<span class="vg-type">${ic(t.icon,18)} ${t.name}</span>`).join('')}</div>
    <button class="btn gold lg" id="gstart">Bắt đầu chơi ${ic('right')}</button></div>`;
  $('#gstart').onclick = () => { vs.game={list:vgBuild(pool), i:0, lives:VG_LIVES, score:0, streak:0, bestStreak:0, stats:{}, wrong:[], timer:null, done:false}; vgShow(body,pool); };
}

function vgHud(G){
  $('#vgl').innerHTML = ic('heart').repeat(Math.max(0,G.lives)) + `<span class="lost">${ic('heart').repeat(Math.max(0,VG_LIVES-G.lives))}</span>`; $('#vgl').setAttribute('aria-label','Còn '+Math.max(0,G.lives)+' mạng');
  $('#vgs').innerHTML = ic('star',18)+' '+G.score; $('#vgk').innerHTML = ic('flame',18)+' '+G.streak;
  $('#vgn').textContent = Math.min(G.i+1,G.list.length)+'/'+G.list.length;
}

function vgShow(body,pool){
  const G=vs.game; clearInterval(G.timer);
  if(G.lives<=0 || G.i>=G.list.length) return vgEnd(body,pool);
  const ch=G.list[G.i], T=VG_TYPES[ch.type];
  body.innerHTML = `<div class="vg-hud"><span id="vgl" class="hearts" role="img"></span><span id="vgs"></span><span id="vgk"></span><span id="vgn"></span></div>
    <div class="vg-bar"><i id="vgb"></i></div>
    <div class="vg-badge">${ic(T.icon,18)} ${T.name}</div><div id="vgc"></div><div class="fb" id="vgfb"></div>`;
  vgHud(G);
  const area=$('#vgc'), fb=$('#vgfb'); let locked=false;
  const t0=Date.now(), total=T.t*1000;
  G.timer=setInterval(()=>{
    if(!document.body.contains(area) || curTab!=='vocab'){ clearInterval(G.timer); return; }
    const left=Math.max(0,total-(Date.now()-t0)), b=$('#vgb'); if(b){ b.style.width=(left/total*100)+'%'; b.classList.toggle('low', left<6000); }
    if(left<=0) resolve(false,'Hết giờ!');
  },150);
  const frac = () => Math.max(0, 1-(Date.now()-t0)/total);
  const stat = ok => { const s=G.stats[ch.type]||(G.stats[ch.type]={ok:0,n:0}); s.n++; if(ok) s.ok++; };
  function resolve(ok, msg, wrongWords){
    if(locked) return; locked=true; clearInterval(G.timer); stat(ok);
    if(ok){ G.streak++; G.bestStreak=Math.max(G.bestStreak,G.streak); const gain=10+Math.round(frac()*5)+Math.min(G.streak-1,5); G.score+=gain; sfxCorrect(G.streak); msg=(msg||'Chính xác!')+`  +${gain}`; }
    else { G.streak=0; G.lives--; sfxWrong(); (wrongWords||(ch.w?[ch.w]:[])).forEach(w=>{ if(!G.wrong.includes(w)) G.wrong.push(w); }); }
    fb.className='fb '+(ok?'ok':'bad'); fb.textContent=msg; vgHud(G);
    setTimeout(()=>{ if(!document.body.contains(area)) return; G.i++; vgShow(body,pool); }, ok?800:1700);
  }

  /* ----- trắc nghiệm: mean / word / listen ----- */
  if(ch.type==='mean'||ch.type==='word'||ch.type==='listen'){
    const w=ch.w, ansField = ch.type==='word' ? 'en' : 'vi';
    const opts=shuffle([w,...vgDistract(w,ansField)]);
    const prompt = ch.type==='word' ? `<b>${esc(w.vi)}</b>` : ch.type==='mean' ? `<b>${esc(w.en)}</b> <button class="spk" id="vsp" aria-label="Nghe phát âm">${ic('sound')}</button>` : `<button class="spk big-spk" id="vsp" aria-label="Nghe phát âm">${ic('sound')}</button><div class="muted" style="font-size:14px">Nghe và chọn nghĩa đúng</div>${('speechSynthesis' in window)?'':`<b>${esc(w.en)}</b>`}`;
    area.innerHTML=`<div class="q vq">${prompt}</div><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}"><b>${'ABCD'[i]}</b><span>${esc(o[ansField])}</span></button>`).join('')}</div>`;
    const sp=$('#vsp'); if(sp) sp.onclick=()=>speak(w.en);
    if(ch.type==='listen') setTimeout(()=>speak(w.en),250);
    area.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      if(locked) return; const ok=opts[+b.dataset.i]===w; b.classList.add(ok?'ok':'bad');
      if(!ok) area.querySelectorAll('.opt')[opts.indexOf(w)].classList.add('ok');
      resolve(ok, ok?'':'Đáp án đúng: '+w[ansField]);
    });
  }

  /* ----- gõ từ ----- */
  if(ch.type==='type'){
    const w=ch.w, main=vgMain(w.en), hint=main.split('').map((c,i)=>/[A-Za-z]/.test(c)?(i===0?c:'_'):c).join(' ');
    area.innerHTML=`<div class="q vq">Gõ từ tiếng Anh có nghĩa: <b>${esc(w.vi)}</b></div>
      <div class="vg-hint">${esc(hint)}</div>
      <div class="center"><input type="text" id="vgi" class="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án...">
      <div class="row" style="justify-content:center"><button class="btn" id="vgok">Trả lời</button></div></div>`;
    const inp=$('#vgi'); inp.focus();
    const submit=()=>{ if(locked||!inp.value.trim()) return; const ok=vgAnswers(w).has(vgNorm(inp.value)); inp.disabled=true; inp.style.background=ok?'#bbf7d0':'#fecaca'; resolve(ok, ok?'':'Đáp án đúng: '+main); };
    $('#vgok').onclick=submit; inp.onkeydown=e=>{ if(e.key==='Enter') submit(); };
  }

  /* ----- sắp xếp lại ----- */
  if(ch.type==='scramble'){
    const w=ch.w, isWords=ch.tokens.length<=5 && vgMain(w.en).includes(' '), target=vgNorm(vgMain(w.en)), picked=[];
    const draw=()=>{
      area.innerHTML=`<div class="q vq">Sắp xếp ${isWords?'các từ':'các chữ cái'} thành từ có nghĩa: <b>${esc(w.vi)}</b></div>
        <div class="vg-slots" id="vgsl">${picked.map((k,i)=>`<button class="tile on" data-s="${i}">${esc(ch.tokens[k])}</button>`).join('')||'<span class="muted">Bấm vào các ô bên dưới theo đúng thứ tự…</span>'}</div>
        <div class="vg-tiles">${ch.tokens.map((t,k)=>`<button class="tile" data-k="${k}" ${picked.includes(k)?'disabled':''}>${esc(t)}</button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn alt sm" id="vgclr">${ic('redo',16)} Làm lại</button></div>`;
      area.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ if(locked) return; picked.push(+b.dataset.k); draw(); if(picked.length===ch.tokens.length) check(); });
      area.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ if(locked) return; picked.splice(+b.dataset.s,1); draw(); });
      $('#vgclr').onclick=()=>{ if(!locked){ picked.length=0; draw(); } };
    };
    const check=()=>{ const got=vgNorm(picked.map(k=>ch.tokens[k]).join(isWords?' ':'')); const ok=got===target||vgAnswers(w).has(got); area.querySelectorAll('.vg-slots .tile').forEach(t=>t.classList.add(ok?'okt':'badt')); resolve(ok, ok?'':'Đáp án đúng: '+vgMain(w.en)); };
    draw();
  }

  /* ----- ghép cặp ----- */
  if(ch.type==='match'){
    const ws=ch.pairs, left=shuffle(ws), right=shuffle(ws); let selL=null, done=0, mistakes=0; const missed=[];
    area.innerHTML=`<div class="q vq sm">Ghép từ tiếng Anh với nghĩa tiếng Việt (sai tối đa 2 lần)</div>
      <div class="vg-match"><div>${left.map((w,i)=>`<button class="mcell" data-l="${i}">${esc(w.en)}</button>`).join('')}</div>
      <div>${right.map((w,i)=>`<button class="mcell vi" data-r="${i}">${esc(w.vi)}</button>`).join('')}</div></div>`;
    area.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ if(locked||b.classList.contains('okc')) return; area.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); selL=+b.dataset.l; speak(left[selL].en); });
    area.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{
      if(locked||selL===null||b.classList.contains('okc')) return; const lw=left[selL], rw=right[+b.dataset.r], lb=area.querySelector(`[data-l="${selL}"]`);
      if(lw===rw){ lb.classList.remove('sel'); lb.classList.add('okc'); b.classList.add('okc'); selL=null; if(++done===ws.length) resolve(true,'Ghép đúng hết!'); }
      else { mistakes++; if(!missed.includes(lw)) missed.push(lw); b.classList.add('shake'); lb.classList.add('shake'); setTimeout(()=>{ b.classList.remove('shake'); lb.classList.remove('shake'); },380); sfxWrong();
        if(mistakes>2) resolve(false,'Sai quá 2 lần', missed); }
    });
  }
}

function vgEnd(body,pool){
  const G=vs.game; G.done=true; clearInterval(G.timer);
  const won = G.lives>0, prevBest=+(localStorage.getItem('tvo_vbest')||0), isBest=G.score>prevBest;
  if(isBest){ try{ localStorage.setItem('tvo_vbest', String(G.score)); }catch(e){} }
  const s=vKnownSet(); G.wrong.forEach(w=>s.delete(vKey(w))); vSaveKnown(s);
  const totalN=Object.values(G.stats).reduce((a,x)=>a+x.n,0), okN=Object.values(G.stats).reduce((a,x)=>a+x.ok,0);
  body.innerHTML=`<div class="center"><div class="result-mark ${won?'gold':'plain'}">${ic(won?'trophy':'heart',44)}</div>
    <h2>${won?'Hoàn thành thử thách!':'Hết mạng rồi!'}</h2>
    <div class="big">${G.score}</div>
    ${isBest?'<p><b>Kỷ lục mới!</b></p>':`<p class="muted">Điểm cao nhất: ${Math.max(prevBest,G.score)}</p>`}
    <p class="muted">Đúng ${okN}/${totalN} thử thách · chuỗi đúng dài nhất ${G.bestStreak}</p>
    <div class="vg-types" style="justify-content:center">${Object.entries(VG_TYPES).filter(([k])=>G.stats[k]).map(([k,t])=>`<span class="vg-type">${ic(t.icon,18)} ${t.name}: <b>${G.stats[k].ok}/${G.stats[k].n}</b></span>`).join('')}</div>
    ${G.wrong.length?`<div style="text-align:left"><h2>Cần ôn lại</h2><ul class="wrong">${G.wrong.map(w=>`<li><b>${esc(w.en)}</b>: ${esc(w.vi)}</li>`).join('')}</ul></div>`:'<p>Không sai từ nào, quá xuất sắc!</p>'}
    <div class="row" style="justify-content:center"><button class="btn" id="gagain">${ic('redo')} Chơi lại</button>${G.wrong.length?`<button class="btn alt" id="greview">${ic('cards')} Ôn các từ sai</button>`:''}</div></div>`;
  if(won) confetti();
  $('#gagain').onclick=()=>{ vs.game=null; vGame(body,pool); };
  const r=$('#greview'); if(r) r.onclick=()=>{ vs.mode='cards'; vs.only=[...G.wrong]; vs.idx=0; vs.flipped=false; vs.deck=[]; showVocab(); };
}
