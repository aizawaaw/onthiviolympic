/* Phân mức độ cho Đề 1, 2, 3 (mỗi đề: 9 Nhận biết + 9 Thông hiểu + 9 Vận dụng + 3 Vận dụng cao).
 * Mức: 1 = Nhận biết (6đ), 2 = Thông hiểu (9đ), 3 = Vận dụng (12đ), 4 = Vận dụng cao (19đ).
 * Mỗi vòng lấy 3 + 3 + 3 + 1 câu  =>  đúng 100 điểm / vòng. Phải nạp sau questions*.js. */
(function(){
  const L = {
    1:[ [2,3,4,5,7,10,11,14,23], [1,6,8,9,12,13,15,19,22], [16,17,18,20,21,24,25,26,30], [27,28,29] ],
    2:[ [1,4,6,8,10,13,15,20,23], [2,3,7,11,12,17,21,27,30], [9,14,16,18,19,22,24,28,29], [5,25,26] ],
    3:[ [4,6,8,10,13,15,17,20,23], [1,2,3,7,11,12,21,27,30], [9,14,16,18,19,22,24,28,29], [5,25,26] ],
  };
  const banks = {1:QUESTIONS, 2:QUESTIONS_2, 3:QUESTIONS_3};
  Object.keys(L).forEach(e => L[e].forEach((ids, k) => ids.forEach(id => {
    const q = banks[e].find(x => x.id === id); if(q) q.lv = k+1;
  })));
})();
