/* 축제 팝업 — 제천 겨울왕국 페스티벌 시즌2 · 제3회 제천빨간오뎅축제 (2026.12.23~2027.1.30, 제천예술의전당 일대)
   · 4개 언어 첫 화면(index.html, en/ zh/ ja/)에 <script src="…festival-popup.js" defer> 한 줄로 붙어 있음
   · 2027년 1월 31일 0시(한국 시간)부터는 저절로 뜨지 않음 → 그 뒤에 이 파일과 각 페이지의 script 한 줄을 지우면 됨
   · '오늘 하루 보지 않기'에 체크하고 닫으면 그날은 안 뜸. 그 밖에는 첫 화면에 들어올 때마다 뜸
   · 주소 끝에 ?nopop 을 붙이면 안 뜸(점검용)
   · 사진: images/festival/winter-night.jpg = 홈페이지 예술의전당 사진(arts-1-plaza)을 겨울밤·눈 내리는 장면으로 바꾼 연출 이미지
   · 폰 호환: inset·aspect-ratio·svh 를 쓰지 않거나 대체값을 둠(옛 아이폰 사파리), 저장소 접근은 전부 try 안에서(쿠키 차단·인앱 브라우저) */
(function(){
  var END=Date.UTC(2027,0,30,15,0,0); /* 2027-01-31 00:00 KST */
  if(Date.now()>=END || /[?&]nopop\b/.test(location.search) || document.getElementById('fpop')) return;
  function store(k,v){ try{ var s=window.localStorage; if(v===undefined) return s.getItem(k); s.setItem(k,v); }catch(e){ return null; } }
  function kstDay(){ return new Date(Date.now()+9*3600e3).toISOString().slice(0,10); }
  if(store('jcFestPopHide')===kstDay()) return;

  var me=document.currentScript, base=(me&&me.src)||location.href;
  function u(p){ try{ return new URL(p,base).href; }catch(e){ return p; } }
  var lang=(document.documentElement.getAttribute('lang')||'ko').slice(0,2).toLowerCase();
  var BOOK='https://booking.naver.com/booking/3/bizes/1224681';
  var T={
    ko:{when:'2026.12.23(수) ~ 2027.1.30(토) · 제천예술의전당 일대', tag:'연출 이미지', alt:'눈 내리는 겨울밤의 제천 예술의전당 (연출 이미지)',
      eye:'제천 겨울왕국 페스티벌 시즌2 · 제3회 제천빨간오뎅축제', title:'축제장까지 걸어서 1분,<br>JC호텔에서 즐기세요',
      li:[['🚗','주차 걱정 없이','빨간오뎅축제가 예술의전당 주차장에서 열려 주변이 붐빕니다. 숙박 손님은 호텔 주차장 무료, 차는 두고 걸어서 1분.'],
          ['❄️',"매일 내리는 '약속된 눈'",'매일 오후 4~7시 매 정각, 예술의전당 일대에 눈이 내립니다. 실컷 보고, 추우면 1분 만에 따뜻한 객실로.'],
          ['🌃','예술의전당이 보이는 밤','예술의전당 쪽 고층 객실에서 축제의 밤 풍경이 바로 보입니다. 예약 때 말씀해 주세요(객실 상황에 따라 배정).']],
      more:['posts/9.html','축제 기간 객실 요금·조식·주차 자세히 보기 →'],
      note:"빨간오뎅축제는 매주 월요일 쉽니다. '약속된 눈' 등 축제 프로그램은 날씨와 제천시 사정에 따라 바뀔 수 있습니다.",
      book:'네이버 예약', tel:'043-651-8000', today:'오늘 하루 보지 않기', close:'닫기'},
    en:{when:'Dec 23, 2026 – Jan 30, 2027 · around Jecheon Arts Center', tag:'Illustrative image', alt:'Jecheon Arts Center on a snowy winter night (illustrative image)',
      eye:'Jecheon Winter Kingdom Festival Season 2 · 3rd Jecheon Red Fishcake Festival', title:'One minute on foot to the festival.<br>Stay at JC Hotel.',
      li:[['🚗','No parking worries','The Red Fishcake Festival takes over the Arts Center car park, so parking nearby will be busy. Hotel guests park free in our own lot and walk over in a minute.'],
          ['❄️','“Promised Snow” every evening','Every day from 4 to 7 PM, snow falls on the hour around the Arts Center. Watch as long as you like, then warm up in your room a minute away.'],
          ['🌃','The Arts Center by night','Upper-floor rooms facing the Arts Center look straight onto the festival at night. Just ask when you book (subject to availability).']],
      more:null,
      note:'The Red Fishcake Festival is closed on Mondays. “Promised Snow” and other programs may change with the weather or city plans.',
      book:'Book on Naver', tel:'+82-43-651-8000', today:'Don’t show again today', close:'Close'},
    zh:{when:'2026.12.23（周三）～ 2027.1.30（周六）· 堤川艺术殿堂一带', tag:'效果图', alt:'雪夜中的堤川艺术殿堂（效果图）',
      eye:'堤川冬季王国节 第二季 · 第三届堤川红鱼饼节', title:'步行1分钟即到节庆现场，<br>入住JC酒店尽情畅玩',
      li:[['🚗','停车无忧','红鱼饼节在艺术殿堂停车场举办，周边停车会很拥挤。住店客人可免费使用酒店专用停车场，车停酒店，步行1分钟即到。'],
          ['❄️','每天如约而至的“约定之雪”','每天下午4点至7点，每逢整点，艺术殿堂一带都会飘雪。尽情观赏，冷了1分钟就能回到温暖的客房。'],
          ['🌃','看得见艺术殿堂的夜晚','面向艺术殿堂的高层客房可直接欣赏节庆夜景。预订时请告知（视客房情况安排）。']],
      more:null,
      note:'红鱼饼节每周一休息。“约定之雪”等节目可能因天气及堤川市安排而调整。',
      book:'在Naver预订', tel:'+82-43-651-8000', today:'今天不再显示', close:'关闭'},
    ja:{when:'2026.12.23（水）～ 2027.1.30（土）・堤川芸術の殿堂一帯', tag:'イメージ画像', alt:'雪の降る冬の夜の堤川芸術の殿堂（イメージ画像）',
      eye:'堤川冬の王国フェスティバル シーズン2・第3回堤川赤いおでん祭り', title:'会場まで歩いて1分、<br>JCホテルで楽しもう',
      li:[['🚗','駐車の心配なし','赤いおでん祭りは芸術の殿堂の駐車場で開かれるため、周辺は混み合います。ご宿泊のお客様はホテル専用駐車場が無料。車はホテルに置いて歩いて1分。'],
          ['❄️','毎日降る「約束の雪」','毎日午後4時〜7時、毎正時に芸術の殿堂一帯に雪が降ります。思う存分楽しんで、寒くなったら1分で暖かい客室へ。'],
          ['🌃','芸術の殿堂が見える夜','芸術の殿堂側の高層客室から、祭りの夜景がすぐ目の前に。ご予約時にお申し付けください（客室状況により配室）。']],
      more:null,
      note:'赤いおでん祭りは毎週月曜日休みです。「約束の雪」などのプログラムは天候や堤川市の事情により変更になる場合があります。',
      book:'Naverで予約', tel:'+82-43-651-8000', today:'今日は表示しない', close:'閉じる'}
  };
  var t=T[lang]||T.ko;

  var css=''+
'.fpop{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;display:-webkit-box;display:flex;align-items:center;justify-content:center;padding:16px;-webkit-text-size-adjust:100%}'+
'.fpop[hidden]{display:none}'+
'.fpop *{box-sizing:border-box}'+
'.fpop-dim{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(6,12,24,.74);opacity:0;transition:opacity .35s}'+
'.fpop-box{position:relative;width:440px;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);display:flex;flex-direction:column;outline:none;'+
  'background:#0E1C1B;color:#DDE4E1;border:1px solid rgba(192,160,98,.28);box-shadow:0 24px 70px rgba(0,0,0,.55);'+
  'font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;text-align:left;'+
  'opacity:0;transform:translateY(18px) scale(.98);transition:opacity .35s,transform .45s cubic-bezier(.2,.7,.3,1)}'+
'.fpop.on .fpop-dim,.fpop.on .fpop-box{opacity:1}'+
'.fpop.on .fpop-box{transform:none}'+
'.fpop-x{position:absolute;top:8px;right:8px;z-index:3;width:40px;height:40px;margin:0;padding:0;border:0;border-radius:50%;background:rgba(6,12,24,.6);color:#fff;font-size:24px;line-height:40px;text-align:center;cursor:pointer}'+
'.fpop-scroll{flex:1 1 auto;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'+
'.fpop-pic{position:relative;height:0;padding-top:50%;overflow:hidden;background:#0a1530}'+
'.fpop-pic img{position:absolute;top:0;left:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;margin:0}'+
'.fpop-snow{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none}'+
'.fpop-snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;animation:fpop-fall linear infinite}'+
'@keyframes fpop-fall{to{transform:translate3d(var(--dx,12px),260px,0)}}'+
'.fpop-tag{position:absolute;top:10px;left:10px;font-size:10.5px;letter-spacing:.04em;color:rgba(255,255,255,.78);background:rgba(6,12,24,.45);padding:2px 7px;line-height:1.5}'+
'.fpop-when{position:absolute;left:0;right:0;bottom:0;margin:0;padding:22px 16px 9px;font-size:12.5px;font-weight:600;line-height:1.4;color:#fff;letter-spacing:.01em;background:linear-gradient(180deg,rgba(6,12,24,0),rgba(6,12,24,.85))}'+
'.fpop-body{padding:18px 20px 4px}'+
'.fpop-eye{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.01em;color:#FF6B6B;line-height:1.5}'+
'.fpop-body h2{margin:0 0 14px;font-family:var(--disp,"Gowun Batang",serif);font-weight:700;font-size:22px;line-height:1.4;color:#fff;letter-spacing:0}'+
'.fpop-list{list-style:none;margin:0 0 16px;padding:0}'+
'.fpop-list li{position:relative;margin:0;padding:0 0 10px 30px;font-size:14px;line-height:1.6;color:rgba(221,228,225,.84)}'+
'.fpop-list li span{position:absolute;left:0;top:0;font-size:17px;line-height:1.35}'+
'.fpop-list b{display:block;color:#fff;font-size:15px}'+
'.fpop-more{display:block;margin:2px 0 0;font-size:13.5px;color:#C0A062;text-decoration:underline;text-underline-offset:3px}'+
'.fpop-note{margin:10px 0 12px;font-size:11.5px;line-height:1.6;color:rgba(221,228,225,.58)}'+
'.fpop-bottom{flex:0 0 auto;background:#0A1514;border-top:1px solid rgba(255,255,255,.08)}'+
'.fpop-btns{display:flex;padding:12px 20px 4px}'+
'.fpop-btns a{flex:1 1 0;min-width:0;white-space:nowrap;display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px 8px;font-size:15px;font-weight:700;text-align:center;text-decoration:none;line-height:1.3}'+
'.fpop-btns a+a{margin-left:8px}'+
'.fpop-book{background:#D7263D;color:#fff}'+
'.fpop-call{flex-grow:1.3!important;border:1px solid #C0A062;color:#C0A062;font-size:14px!important;letter-spacing:-.01em}'+
'.fpop-foot{display:flex;justify-content:space-between;align-items:center;padding:0 12px 0 20px;font-size:13px}'+
'.fpop-foot label{display:flex;align-items:center;min-height:44px;margin:0;color:rgba(221,228,225,.78);cursor:pointer;font-size:13px;letter-spacing:0;text-transform:none}'+
'.fpop-foot input{width:18px;height:18px;margin:0 7px 0 0;accent-color:#C0A062}'+
'.fpop-foot button{min-height:44px;margin:0;padding:0 12px;border:0;background:none;color:#fff;font-size:14px;font-weight:600;cursor:pointer}'+
'html.fpop-lock,html.fpop-lock body{overflow:hidden}'+
'@media (max-width:380px){.fpop-btns{padding-left:16px;padding-right:16px}.fpop-btns a{font-size:14px;padding:10px 4px}.fpop-call{font-size:13px!important}}'+
'@media (max-width:480px){.fpop-pic{padding-top:41.7%}.fpop-body h2{font-size:20px}.fpop-list li{font-size:13.5px;padding-bottom:8px}.fpop-list b{font-size:14.5px}}'+
'@media (prefers-reduced-motion:reduce){.fpop-snow{display:none}.fpop-box,.fpop-dim{transition:none}}';

  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var li=''; for(var i=0;i<t.li.length;i++){ li+='<li><span aria-hidden="true">'+t.li[i][0]+'</span><b>'+esc(t.li[i][1])+'</b>'+esc(t.li[i][2])+'</li>'; }
  var html=''+
  '<div class="fpop-dim" data-close></div>'+
  '<div class="fpop-box" role="dialog" aria-modal="true" aria-labelledby="fpop-t" tabindex="-1">'+
    '<button type="button" class="fpop-x" data-close aria-label="'+esc(t.close)+'">×</button>'+
    '<div class="fpop-scroll">'+
      '<div class="fpop-pic"><img alt="'+esc(t.alt)+'" width="1200" height="600"><div class="fpop-snow" aria-hidden="true"></div>'+
        '<span class="fpop-tag">'+esc(t.tag)+'</span><p class="fpop-when">'+esc(t.when)+'</p></div>'+
      '<div class="fpop-body"><p class="fpop-eye">'+esc(t.eye)+'</p><h2 id="fpop-t">'+t.title+'</h2>'+
        '<ul class="fpop-list">'+li+'</ul>'+
        (t.more?'<a class="fpop-more" data-ev="more" href="'+esc(u(t.more[0]))+'">'+esc(t.more[1])+'</a>':'')+
        '<p class="fpop-note">'+esc(t.note)+'</p></div>'+
    '</div>'+
    '<div class="fpop-bottom"><div class="fpop-btns">'+
      '<a class="fpop-book" data-ev="book" href="'+BOOK+'" target="_blank" rel="noopener">'+esc(t.book)+'</a>'+
      '<a class="fpop-call" data-ev="call" href="tel:043-651-8000">☎ '+esc(t.tel)+'</a></div>'+
      '<div class="fpop-foot"><label><input type="checkbox" class="fpop-today"> '+esc(t.today)+'</label>'+
      '<button type="button" data-close>'+esc(t.close)+'</button></div></div>'+
  '</div>';

  var pop, box, last=null, timer=null;
  function ev(name){ try{ if(window.gtag) window.gtag('event','festival_popup_'+name,{lang:lang}); }catch(e){} }
  function build(){
    var st=document.createElement('style'); st.id='fpop-css'; st.appendChild(document.createTextNode(css)); (document.head||document.documentElement).appendChild(st);
    pop=document.createElement('div'); pop.className='fpop'; pop.id='fpop'; pop.hidden=true; pop.innerHTML=html;
    document.body.appendChild(pop); box=pop.querySelector('.fpop-box');
    pop.addEventListener('click',function(e){
      var el=e.target; while(el && el!==pop && !(el.hasAttribute && (el.hasAttribute('data-close')||el.hasAttribute('data-ev')))) el=el.parentNode;
      if(!el || el===pop) return;
      if(el.hasAttribute('data-close')) close(); else ev(el.getAttribute('data-ev'));
    });
    document.addEventListener('keydown',function(e){
      if(pop.hidden) return;
      if(e.key==='Escape'||e.key==='Esc') close();
      if(e.key==='Tab'){ /* 팝업 안에서만 Tab 이동 */
        var f=box.querySelectorAll('a[href],button,input'); if(!f.length) return;
        var a=f[0], z=f[f.length-1];
        if(e.shiftKey && (document.activeElement===a||document.activeElement===box)){ e.preventDefault(); z.focus(); }
        else if(!e.shiftKey && document.activeElement===z){ e.preventDefault(); a.focus(); }
      }
    });
  }
  function open(){
    build();
    pop.querySelector('.fpop-pic img').src=u('images/festival/winter-night.jpg');
    var reduce=false; try{ reduce=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
    if(!reduce){ var sn=pop.querySelector('.fpop-snow');
      for(var i=0;i<26;i++){ var f=document.createElement('i'), s=2+Math.random()*4;
        f.style.cssText='left:'+(Math.random()*100)+'%;width:'+s+'px;height:'+s+'px;opacity:'+(.45+Math.random()*.5)+
          ';animation-duration:'+(5+Math.random()*6)+'s;animation-delay:-'+(Math.random()*10)+'s;--dx:'+(Math.random()*40-20)+'px';
        sn.appendChild(f); } }
    last=document.activeElement; pop.hidden=false; document.documentElement.className+=' fpop-lock';
    setTimeout(function(){ pop.className+=' on'; },30);
    try{ box.focus({preventScroll:true}); }catch(e){}
    ev('view');
  }
  function close(){
    if(!pop || pop.hidden) return;
    if(pop.querySelector('.fpop-today').checked) store('jcFestPopHide',kstDay());
    pop.className=pop.className.replace(/\s*\bon\b/g,'');
    document.documentElement.className=document.documentElement.className.replace(/\s*\bfpop-lock\b/g,'');
    setTimeout(function(){ pop.hidden=true; },350);
    if(last && last.focus) try{ last.focus({preventScroll:true}); }catch(e){}
  }
  function start(){ if(timer) return; timer=setTimeout(open,600); } /* 첫 화면이 먼저 보이고 잠깐 뒤에 뜬다 */
  if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
})();
