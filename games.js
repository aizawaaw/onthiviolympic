/* Trò chơi bổ sung (mỗi vòng thi sẽ chọn ngẫu nhiên 1 trong 6 trò chơi, không lặp trong một bài).
 * Mỗi trò: { name, short, intro, blurb, cls, ico, make(total) -> { html, update(k, ok), summary(k) } }.
 * File này nạp TRƯỚC script chính; các hàm $, spawnSparks, spawnEmote được gọi lúc chạy nên dùng được.
 */
const gxIco = e => `<svg viewBox="0 0 32 32" width="32" height="32"><text x="16" y="25" text-anchor="middle" font-size="24">${e}</text></svg>`;
function gxAnim(el, c, d){
  if(!el) return;
  el.classList.remove('gx-hop','gx-hurt'); void el.offsetWidth; el.classList.add(c);
  clearTimeout(el._gxT); el._gxT = setTimeout(()=>el.classList.remove(c), d||720);
}
const EXTRA_GAMES = [
  { name:'Du hành Mặt Trăng', short:'Vũ trụ', cls:'r3', ico:gxIco('🚀'),
    blurb:'Phóng tên lửa bay tới Mặt Trăng',
    intro:'Mỗi câu trả lời đúng, tên lửa bật động cơ bay thêm một chặng trong vũ trụ. Hãy đáp xuống Mặt Trăng thật an toàn nhé!',
    make(total){
      const pt = f => ({x:16+f*64, y:74-f*48});
      const stars = Array.from({length:30},(_,k)=>`<span class="gx-star" style="left:${(k*37+11)%100}%;top:${(k*53+7)%92}%;animation-delay:${-(k%7)*0.45}s"></span>`).join('');
      return {
        html:`<div class="scene gx gx-space" id="scRoot">
          <div class="scene-badge" id="scBadge">🚀 Quãng đường: 0 / ${total*40} nghìn km</div>
          ${stars}
          <div class="gx-deco" style="left:7%;top:78%;font-size:54px">🌍</div>
          <div class="gx-deco" id="moon" style="left:86%;top:20%;font-size:58px">🌕</div>
          <div class="gx-actor" id="spr" style="left:${pt(0).x}%;top:${pt(0).y}%"><span class="gx-body">🚀</span></div>
        </div>`,
        update(k, ok){
          const sc=$('#scRoot'), s=$('#spr'), p=pt(Math.min(k,total)/total);
          s.style.left=p.x+'%'; s.style.top=p.y+'%';
          gxAnim(s.firstElementChild, ok?'gx-hop':'gx-hurt');
          $('#scBadge').textContent = `🚀 Quãng đường: ${k*40} / ${total*40} nghìn km`;
          if(ok){ spawnSparks(sc, p.x+'%', p.y+'%', 8); if(k>=total){ $('#moon').classList.add('gx-win'); spawnEmote(sc,'🏆','86%','8%'); } }
          else spawnEmote(sc,'☄️',p.x+'%',Math.max(8,p.y-14)+'%');
        },
        summary(k){ return k>=total ? 'Đáp xuống Mặt Trăng thành công! Phi hành gia thật xuất sắc!' : `Tên lửa đã bay được ${Math.round(k/total*100)}% quãng đường tới Mặt Trăng.`; }
      };
    } },
  { name:'Lặn tìm kho báu', short:'Kho báu', cls:'r4', ico:gxIco('🤿'),
    blurb:'Lặn xuống đáy biển mở rương châu báu',
    intro:'Mỗi câu trả lời đúng, thợ lặn bơi sâu thêm một đoạn dưới đáy đại dương. Hãy tìm ra rương kho báu trước khi hết giờ!',
    make(total){
      const pt = f => ({x:14+f*66, y:22+f*56});
      const bubbles = Array.from({length:14},(_,k)=>`<span class="gx-bubble" style="left:${6+k*7}%;animation-delay:${-(k%6)*1.1}s;--bs:${5+k%4*3}px"></span>`).join('');
      return {
        html:`<div class="scene gx gx-sea" id="scRoot">
          <div class="scene-badge" id="scBadge">🤿 Độ sâu: 0m / ${total*10}m</div>
          ${bubbles}
          <div class="gx-deco" style="left:30%;top:30%;font-size:26px">🐠</div>
          <div class="gx-deco" style="left:64%;top:46%;font-size:30px">🐙</div>
          <div class="gx-deco" style="left:8%;top:86%;font-size:30px">🪸</div>
          <div class="gx-deco" id="chest" style="left:84%;top:80%;font-size:50px">🧰</div>
          <div class="gx-actor" id="spr" style="left:${pt(0).x}%;top:${pt(0).y}%"><span class="gx-body">🤿</span></div>
        </div>`,
        update(k, ok){
          const sc=$('#scRoot'), s=$('#spr'), p=pt(Math.min(k,total)/total);
          s.style.left=p.x+'%'; s.style.top=p.y+'%';
          gxAnim(s.firstElementChild, ok?'gx-hop':'gx-hurt');
          $('#scBadge').textContent = `🤿 Độ sâu: ${k*10}m / ${total*10}m`;
          if(ok){ spawnSparks(sc, p.x+'%', p.y+'%', 7); if(k>=total){ $('#chest').textContent='💰'; $('#chest').classList.add('gx-win'); spawnEmote(sc,'🏆','84%','60%'); } }
          else spawnEmote(sc,'🦈',p.x+'%',Math.max(8,p.y-14)+'%');
        },
        summary(k){ return k>=total ? 'Mở được rương kho báu! Thợ lặn trở thành triệu phú đại dương!' : `Thợ lặn đã xuống ${k*10}m, còn ${(total-k)*10}m nữa là tới kho báu.`; }
      };
    } },
  { name:'Xây tòa tháp', short:'Xây tháp', cls:'r5', ico:gxIco('🏗️'),
    blurb:'Xếp từng tầng, dựng tháp cao chạm trời',
    intro:'Mỗi câu trả lời đúng, bạn xây thêm một tầng cho tòa tháp. Trả lời sai thì tháp rung lên, nhưng vẫn đứng vững. Hoàn thành tháp và cắm cờ trên đỉnh nhé!',
    make(total){
      const h = Math.max(10, Math.floor(168/total));
      return {
        html:`<div class="scene gx gx-tower" id="scRoot">
          <div class="scene-badge" id="scBadge">🏗️ Tầng: 0 / ${total}</div>
          <div class="gx-deco" style="left:14%;top:22%;font-size:40px;opacity:.9">☁️</div>
          <div class="gx-deco" style="left:82%;top:34%;font-size:34px;opacity:.9">☁️</div>
          <div class="gx-ground"></div>
          <div class="gx-stack" id="stack" style="--bh:${h}px"></div>
        </div>`,
        update(k, ok){
          const sc=$('#scRoot'), st=$('#stack');
          if(ok){
            const b=document.createElement('div'); b.className='gx-block';
            b.style.background=`hsl(${(k*37)%360} 75% 58%)`; b.style.width=`${150-Math.min(k,total)*3}px`;
            st.appendChild(b);
            spawnSparks(sc, '50%', `${Math.max(14, 82 - k*(168/total)/2.4)}%`, 6);
            if(k>=total){ const f=document.createElement('div'); f.className='gx-flag'; f.textContent='🚩'; st.appendChild(f); spawnEmote(sc,'🏆','50%','12%'); }
          } else {
            gxAnim(st,'gx-hurt',560); spawnEmote(sc,'💥','50%','50%');
          }
          $('#scBadge').textContent = `🏗️ Tầng: ${k} / ${total}`;
        },
        summary(k){ return k>=total ? 'Tòa tháp hoàn thành và cắm cờ trên đỉnh! Kiến trúc sư xuất sắc!' : `Tòa tháp đã xây được ${k}/${total} tầng.`; }
      };
    } },
];
