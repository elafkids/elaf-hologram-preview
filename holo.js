/* Elaf hologram welcome. 3D-styled, once per session, skippable. ES5. */
(function(){
  var q=location.search, force=/[?&]holo=1/.test(q);
  try{ if(!force && sessionStorage.getItem('ek-holo')) return; }catch(e){}
  var ua=navigator.userAgent||'';
  if(/Web0S|WebOS|SMART-TV|SmartTV|Tizen|AFT[A-Z]|HbbTV/i.test(ua)) return;
  var base=(document.currentScript&&document.currentScript.src||'').replace(/holo\.js.*$/,'');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var en=false; try{en=localStorage.getItem('ek-lang')==='en';}catch(e){}
  var T1=en?'Welcome, hero! I am Elaf.':'أهلاً بيك يا بطل! أنا إيلاف.';
  var T2=en?'Come play and learn with me!':'تعالى نلعب ونتعلم مع بعض!';
  var css=document.createElement('style');
  css.textContent=
  '#ekholo{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483100;background:radial-gradient(ellipse at 50% 70%,#0b2a4a 0%,#06122a 55%,#030a18 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;font-family:Cairo,system-ui,sans-serif;color:#dff8ff;overflow:hidden;transition:opacity .6s ease,visibility .6s;-webkit-tap-highlight-color:transparent}'+
  '#ekholo.out{opacity:0;visibility:hidden}'+
  '#ekholo .grid{position:absolute;left:-50%;right:-50%;bottom:-8%;height:46%;background-image:linear-gradient(rgba(80,220,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(80,220,255,.35) 1px,transparent 1px);background-size:48px 48px;-webkit-transform:perspective(380px) rotateX(62deg);transform:perspective(380px) rotateX(62deg);-webkit-mask-image:linear-gradient(to top,#000 10%,transparent 85%);mask-image:linear-gradient(to top,#000 10%,transparent 85%);animation:ekhg 3s linear infinite}'+
  '@keyframes ekhg{to{background-position:0 48px}}'+
  '#ekholo .stars{position:absolute;left:0;top:0;width:100%;height:100%}'+
  '#ekholo .skip{position:absolute;top:14px;left:14px;background:rgba(255,255,255,.12);border:1px solid rgba(120,230,255,.5);color:#dff8ff;border-radius:22px;padding:8px 16px;font:700 15px Cairo,system-ui,sans-serif;cursor:pointer;z-index:5}'+
  '#ekholo .skip:focus{outline:2px solid #ff8aa0}'+
  '#ekholo .scene{position:relative;width:min(70vw,300px);height:min(70vw,300px);margin-top:-6vh;-webkit-perspective:700px;perspective:700px}'+
  '#ekholo .rig{position:absolute;left:0;top:0;width:100%;height:100%;-webkit-transform-style:preserve-3d;transform-style:preserve-3d;will-change:transform}'+
  '#ekholo .lay{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;background-size:cover;background-position:center;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 58%,transparent 72%);mask-image:radial-gradient(circle at 50% 50%,#000 58%,transparent 72%)}'+
  '#ekholo .l0{-webkit-transform:translateZ(-30px) scale(1.08);transform:translateZ(-30px) scale(1.08);filter:blur(9px) hue-rotate(150deg) saturate(2) brightness(1.3);opacity:.7}'+
  '#ekholo .l1{filter:hue-rotate(-12deg) saturate(.9) brightness(1.08) contrast(1.05)}'+
  '#ekholo .l2{-webkit-transform:translateZ(34px) scale(1.04);transform:translateZ(34px) scale(1.04);-webkit-mask-image:radial-gradient(circle at 50% 48%,#000 30%,transparent 46%);mask-image:radial-gradient(circle at 50% 48%,#000 30%,transparent 46%)}'+
  '#ekholo .ghr,#ekholo .ghc{mix-blend-mode:screen;opacity:.45}'+
  '#ekholo .ghr{-webkit-transform:translateZ(8px) translateX(-4px);transform:translateZ(8px) translateX(-4px);filter:grayscale(1) sepia(1) hue-rotate(300deg) saturate(6)}'+
  '#ekholo .ghc{-webkit-transform:translateZ(8px) translateX(4px);transform:translateZ(8px) translateX(4px);filter:grayscale(1) sepia(1) hue-rotate(150deg) saturate(6)}'+
  '#ekholo .scan{position:absolute;left:-6%;top:-6%;width:112%;height:112%;border-radius:50%;background:repeating-linear-gradient(to bottom,rgba(120,240,255,.0) 0,rgba(120,240,255,.0) 2px,rgba(120,240,255,.22) 3px,rgba(120,240,255,.0) 4px);-webkit-transform:translateZ(46px);transform:translateZ(46px);pointer-events:none;animation:ekhs 1.2s linear infinite}'+
  '@keyframes ekhs{to{background-position:0 8px}}'+
  '#ekholo .beam{position:absolute;left:-8%;width:116%;height:6px;background:linear-gradient(90deg,transparent,#8ff0ff,transparent);box-shadow:0 0 18px 6px rgba(120,240,255,.7);-webkit-transform:translateZ(50px);transform:translateZ(50px);animation:ekhb 2.4s ease-in-out 1}'+
  '@keyframes ekhb{0%{top:100%;opacity:1}85%{top:0;opacity:1}100%{top:0;opacity:0}}'+
  '#ekholo .rig.boot{animation:ekhboot 1.5s ease-out both}'+
  '@keyframes ekhboot{0%{opacity:0;-webkit-clip-path:inset(100% 0 0 0);clip-path:inset(100% 0 0 0);filter:brightness(2.2)}60%{opacity:.9;-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0);filter:brightness(1.6)}70%{opacity:.5}80%{opacity:1}100%{opacity:1;-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0);filter:none}}'+
  '#ekholo .base{position:absolute;left:50%;bottom:-26px;width:78%;height:34px;margin-left:-39%;border-radius:50%;background:radial-gradient(ellipse,rgba(120,240,255,.9) 0,rgba(120,240,255,.25) 45%,transparent 70%);box-shadow:0 0 40px 10px rgba(80,220,255,.45);animation:ekhp 2s ease-in-out infinite alternate}'+
  '#ekholo .base:before{content:"";position:absolute;left:12%;top:-22px;width:76%;height:44px;border-radius:50%;border:2px solid rgba(160,245,255,.8)}'+
  '@keyframes ekhp{from{opacity:.7}to{opacity:1}}'+
  '#ekholo .cone{position:absolute;left:50%;bottom:-8px;width:78%;height:90%;margin-left:-39%;background:linear-gradient(to top,rgba(120,240,255,.22),transparent 80%);-webkit-clip-path:polygon(18% 100%,82% 100%,100% 0,0 0);clip-path:polygon(18% 100%,82% 100%,100% 0,0 0);-webkit-transform:translateZ(-60px);transform:translateZ(-60px)}'+
  '#ekholo .txt{margin-top:50px;min-height:92px;text-align:center;padding:0 18px;max-width:520px}'+
  '#ekholo .t1{font-weight:800;font-size:clamp(22px,6vw,32px);color:#fff;text-shadow:0 0 14px rgba(120,240,255,.9),0 0 30px rgba(255,93,115,.5)}'+
  '#ekholo .t2{font-weight:600;font-size:clamp(16px,4.4vw,21px);color:#bfeeff;margin-top:6px;opacity:0;transition:opacity .6s}'+
  '#ekholo .t2.on{opacity:1}'+
  '#ekholo .go{margin-top:16px;background:linear-gradient(90deg,#ff5d73,#ff8aa0);color:#fff;border:0;border-radius:28px;padding:12px 30px;font:800 18px Cairo,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(255,93,115,.5);opacity:0;transition:opacity .5s}'+
  '#ekholo .go.on{opacity:1}'+
  '#ekholo .snd{position:absolute;bottom:14px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);font:600 14px Cairo,system-ui,sans-serif;color:#9fe9ff;background:rgba(255,255,255,.08);border-radius:18px;padding:6px 14px;border:0;cursor:pointer}'+
  '@media (prefers-reduced-motion:reduce){#ekholo .grid,#ekholo .scan,#ekholo .base{animation:none}#ekholo .rig.boot{animation:none}#ekholo .beam{display:none}}';
  document.head.appendChild(css);
  var d=document.createElement('div'); d.id='ekholo'; d.setAttribute('role','dialog'); d.setAttribute('aria-label',en?'Elaf welcome':'ترحيب إيلاف');
  var img="url('"+base+"elaf-avatar.jpg')";
  d.innerHTML='<canvas class="stars"></canvas><div class="grid"></div>'+
   '<button class="skip" type="button">'+(en?'Skip':'تخطّي')+'</button>'+
   '<div class="scene"><div class="cone"></div><div class="rig boot" id="ekhrig">'+
   '<div class="lay l0" style="background-image:'+img+'"></div>'+
   '<div class="lay l1" style="background-image:'+img+'"></div>'+
   '<div class="lay ghr" style="background-image:'+img+'"></div><div class="lay ghc" style="background-image:'+img+'"></div>'+
   '<div class="lay l2" style="background-image:'+img+'"></div>'+
   '<div class="scan"></div><div class="beam"></div></div><div class="base"></div></div>'+
   '<div class="txt"><div class="t1"></div><div class="t2"></div><button class="go" type="button">'+(en?'Enter the island':'ادخل الجزيرة')+'</button></div>'+
   '<button class="snd" type="button">'+(en?'Tap to hear Elaf':'اضغط عشان تسمع إيلاف')+'</button>';
  document.body.appendChild(d);
  var prevOv=document.documentElement.style.overflow; document.documentElement.style.overflow='hidden';
  var rig=d.querySelector('#ekhrig'), t1=d.querySelector('.t1'), t2=d.querySelector('.t2'), go=d.querySelector('.go'), snd=d.querySelector('.snd'), skip=d.querySelector('.skip');
  var closed=false, raf=0, tx=0, ty=0, cx=0, cy=0, level=0, t0=Date.now(), audio=null, an=null, buf=null;
  function close(){ if(closed) return; closed=true; try{sessionStorage.setItem('ek-holo','1');}catch(e){}
    try{ if(audio) audio.pause(); }catch(e){}
    cancelAnimationFrame(raf); d.classList.add('out'); document.documentElement.style.overflow=prevOv;
    window.removeEventListener('deviceorientation',onOri);
    setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); },700); }
  skip.onclick=close; go.onclick=close;
  document.addEventListener('keydown',function k(e){ if(e.key==='Escape'||e.keyCode===27){ document.removeEventListener('keydown',k); close(); } });
  setTimeout(function(){ rig.className='rig'; },reduce?0:1700);
  // typed text
  function type(el,txt,done){ var i=0; (function n(){ if(closed) return; el.textContent=txt.slice(0,++i); if(i<txt.length) setTimeout(n,55); else if(done) done(); })(); }
  setTimeout(function(){ type(t1,T1,function(){ setTimeout(function(){ t2.textContent=T2; t2.className='t2 on'; go.className='go on'; },250); }); },reduce?0:1100);
  // stars canvas
  var cv=d.querySelector('.stars'), cc=cv.getContext&&cv.getContext('2d'), stars=[];
  function size(){ cv.width=window.innerWidth; cv.height=window.innerHeight; }
  size(); window.addEventListener('resize',size);
  for(var i=0;i<46;i++) stars.push({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,s:Math.random()*.4+.1,p:Math.random()*6});
  // pointer / gyro tilt
  d.addEventListener('mousemove',function(e){ tx=(e.clientX/window.innerWidth-.5)*2; ty=(e.clientY/window.innerHeight-.5)*2; });
  d.addEventListener('touchmove',function(e){ var t=e.touches[0]; if(!t) return; tx=(t.clientX/window.innerWidth-.5)*2; ty=(t.clientY/window.innerHeight-.5)*2; },{passive:true});
  function onOri(e){ if(e.gamma==null) return; tx=Math.max(-1,Math.min(1,e.gamma/30)); ty=Math.max(-1,Math.min(1,(e.beta-45)/30)); }
  window.addEventListener('deviceorientation',onOri);
  // sound: tap to hear (autoplay is blocked by browsers)
  function startSound(){
    snd.style.display='none';
    try{
      audio=new Audio(base+'welcome.mp3'); audio.crossOrigin='anonymous';
      var AC=window.AudioContext||window.webkitAudioContext;
      if(AC){ var ctx=new AC(); var src=ctx.createMediaElementSource(audio); an=ctx.createAnalyser(); an.fftSize=256; src.connect(an); an.connect(ctx.destination); buf=new Uint8Array(an.frequencyBinCount); }
      audio.onended=function(){ level=0; };
      var p=audio.play(); if(p&&p.catch) p.catch(function(){});
    }catch(e){}
  }
  snd.onclick=function(e){ e.stopPropagation(); startSound(); };
  d.addEventListener('click',function(e){ if(!audio&&e.target===d) startSound(); });
  // loop
  function frame(){
    if(closed) return; var t=(Date.now()-t0)/1000;
    if(an){ an.getByteFrequencyData(buf); var s=0; for(var i=0;i<buf.length;i++) s+=buf[i]; level=level*.7+(s/buf.length/255)*.3*3; }
    if(!reduce){
      cx+=(tx-cx)*.08; cy+=(ty-cy)*.08;
      var sway=Math.sin(t*.8)*9, bob=Math.sin(t*1.6)*6, br=1+Math.sin(t*2)*.01+Math.min(level,1)*.035;
      rig.style.webkitTransform=rig.style.transform='translateY('+bob+'px) rotateY('+(cx*22+sway)+'deg) rotateX('+(-cy*14)+'deg) scale('+br+')';
    }
    var glow=.55+Math.min(level,1)*.9+Math.sin(t*3)*.05; rig.style.filter='drop-shadow(0 0 '+Math.round(14+glow*22)+'px rgba(100,235,255,'+Math.min(glow,1)+'))';
    if(cc){ cc.clearRect(0,0,cv.width,cv.height); for(var j=0;j<stars.length;j++){ var st=stars[j]; var a=.35+.5*Math.sin(t*st.s*3+st.p); cc.fillStyle='rgba(160,240,255,'+a+')'; cc.beginPath(); cc.arc(st.x*cv.width,((st.y*cv.height)-t*st.s*14%cv.height+cv.height)%cv.height,st.r,0,6.3); cc.fill(); } }
    raf=requestAnimationFrame(frame);
  }
  frame();
  setTimeout(close,reduce?7000:14000);
})();
