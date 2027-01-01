// Singh Caizen Trusts — Tata-system JS (2026-12-25). Calm motion, one system.
document.documentElement.classList.add('js');
// v88: new page opens clean at top — no scroll-restoration journey,
// no smooth-scroll on navigation (LILA 22:19: page scroll hote hue dikhta hai)
if('scrollRestoration' in history) history.scrollRestoration='manual';
if(!location.hash){ document.documentElement.style.scrollBehavior='auto';
  window.scrollTo(0,0); }
var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
// Header: transparent over hero, disappears on scroll down, returns on scroll up/top
(function(){
  var h=document.querySelector('.hdr'); if(!h) return;
  var lastY=window.scrollY||0, ticking=false;
  function locked(){ return document.body.classList.contains('menu-open')||document.body.classList.contains('search-open')||!!document.querySelector('.pref-overlay.show'); }
  function update(){ ticking=false; var y=Math.max(window.scrollY||0,0), dy=y-lastY;
    h.classList.toggle('scrolled', y>60);
    if(y<=40||locked()) h.classList.remove('hdr-hidden');
    else if(dy>5) h.classList.add('hdr-hidden');
    else if(dy<-5) h.classList.remove('hdr-hidden');
    if(Math.abs(dy)>5||y<=60) lastY=y; }
  addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(update);} },{passive:true});
  h.addEventListener('focusin',function(){h.classList.remove('hdr-hidden');}); update();
  addEventListener('pageshow',function(){ lastY=window.scrollY||0; h.classList.remove('hdr-hidden'); update(); });
})();
// Full-screen menu with hover panels (no auto-cycle)
(function(){
  var menu=document.getElementById('menu'), burger=document.querySelector('.burger'); if(!menu||!burger) return;
  var tops=[].slice.call(menu.querySelectorAll('.menu-top'));
  var panels=[].slice.call(menu.querySelectorAll('.menu-panel'));
  var rule=menu.querySelector('.menu-rule i');
  function show(key){
    tops.forEach(function(t){ var on=t.getAttribute('data-panel')===key; t.classList.toggle('act',on); t.setAttribute('aria-expanded',on?'true':'false');
      /* v110 hover par neeche wala text animation se aaye-jaaye (LILA) */
      var s=t.querySelector('.s');
      if(s&&s.animate){
        if(on){ if(s.dataset.shown!=='1'){ s.dataset.shown='1';
            s.getAnimations().forEach(function(a){a.cancel();});
            s.style.opacity='1'; s.style.visibility='visible';
            s.animate([{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'translateY(0)'}],{duration:550,easing:'cubic-bezier(.22,1,.36,1)'}); } }
        else if(s.dataset.shown==='1'){ s.dataset.shown='0';
          s.getAnimations().forEach(function(a){a.cancel();});
          var out=s.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],{duration:350,easing:'ease-in',fill:'forwards'});
          out.onfinish=function(){ if(s.dataset.shown!=='1'){ s.style.opacity='0'; } }; }
        else { s.style.opacity='0'; } }
      if(on&&rule){ var rr=rule.parentNode.getBoundingClientRect(), tr=t.getBoundingClientRect();
        var place=function(){ var rr2=rule.parentNode.getBoundingClientRect(), tr2=t.getBoundingClientRect();
          var w=Math.min(258,rr2.width), l=Math.max(0,Math.min(tr2.left-rr2.left,rr2.width-w));
          rule.style.transition='left .75s cubic-bezier(.22,1,.36,1),width .75s cubic-bezier(.22,1,.36,1)'; rule.style.width=w+'px'; rule.style.left=l+'px'; };
        place(); requestAnimationFrame(place); } });
    var idx=tops.map(function(t){return t.getAttribute('data-panel');}).indexOf(key);
    panels.forEach(function(p){ var on=p.getAttribute('data-panel')===key; p.hidden=!on;
      if(on){ var n=p.querySelectorAll('.menu-card').length;
        var pitch=tops[1].getBoundingClientRect().left-tops[0].getBoundingClientRect().left; var shift=Math.min(idx,Math.max(0,6-n))*pitch;
        var row=p.querySelector('.menu-cards'); if(row&&window.innerWidth>=1100) row.style.transform='translateX('+Math.round(shift)+'px)'; else if(row) row.style.transform=''; }
      if(on){ p.querySelectorAll('.menu-card').forEach(function(c){ c.style.animation='none'; void c.offsetWidth; c.style.animation=''; }); } });
  }
  tops.forEach(function(t){ var k=t.getAttribute('data-panel');
    t.addEventListener('mouseenter',function(){show(k);});
    t.addEventListener('focus',function(){show(k);});
    t.addEventListener('click',function(){show(k);}); });
  function set(open,toTop){
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
    if(open){ menu.classList.remove('closing'); document.body.classList.remove('menu-closing'); menu.hidden=false;
      document.body.classList.add('menu-open'); document.body.style.overflow='hidden';
      /* v109 menu text + kaali line animation JS se (LILA: Tata ki tarah chalegi) */
      try{
        document.querySelectorAll('.menu-top').forEach(function(el,i){
          el.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'translateY(0)'}],
            {duration:900,delay:80+i*140,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});});
        var rule=document.querySelector('.menu-rule');
        if(rule) rule.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
          {duration:1700,delay:300,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
        document.querySelectorAll('.menu-panel.act .menu-card').forEach(function(el,i){
          el.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'translateY(0)'}],
            {duration:900,delay:500+i*130,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});});
      }catch(e){}
      var act=menu.querySelector('.menu-top.act')||tops[0]; show(act.getAttribute('data-panel'));
      menu.focus({preventScroll:true}); }
    else { burger.blur();
      if(menu.hidden){ menu.hidden=true; document.body.classList.remove('menu-open'); document.body.style.overflow=''; return; }
      var hdr=document.querySelector('.hdr'), frozen=null;
      if(toTop&&hdr){ var cs=getComputedStyle(hdr);
        frozen={top:hdr.style.top,left:hdr.style.left,right:hdr.style.right,height:hdr.style.height,padding:hdr.style.padding};
        hdr.style.top=cs.top; hdr.style.left=cs.left; hdr.style.right=cs.right;
        hdr.style.height=cs.height; hdr.style.padding=cs.padding; }
      // v89: jump to top FIRST while panel still fully covers screen,
      // wait two frames so jump paints hidden, THEN fade panel out.
      // Zero visible page travel (Tata behaviour).
      if(toTop){ document.documentElement.style.scrollBehavior='auto';
        document.body.style.overflow='';
        try{ window.scrollTo({top:0,left:0,behavior:'instant'}); }
        catch(e){ window.scrollTo(0,0); }
        document.body.style.overflow='hidden'; }
      requestAnimationFrame(function(){ requestAnimationFrame(function(){
      menu.classList.add('closing'); document.body.classList.add('menu-closing');
      setTimeout(function(){ menu.hidden=true; menu.classList.remove('closing');
        document.body.classList.remove('menu-open'); document.body.classList.remove('menu-closing');
        document.body.classList.add('burger-settle');
        document.body.style.overflow='';
        if(hdr&&frozen){ hdr.style.top=frozen.top; hdr.style.left=frozen.left; hdr.style.right=frozen.right;
          hdr.style.height=frozen.height; hdr.style.padding=frozen.padding; } },680);
      }); }); } }
  burger.addEventListener('pointerleave',function(){document.body.classList.remove('burger-settle');});
  burger.addEventListener('click',function(){set(menu.hidden,true);});
  menu.querySelector('.menu-x').addEventListener('click',function(){set(false,true);});
  // v88: menu link tap must NOT show page scrolling. Keep the menu
  // covering the screen while the browser navigates; new page opens
  // at top. Same-page link: close instantly, jump instantly.
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(e){
    var href=a.getAttribute('href')||'';
    if(a.target==='_blank'||/^(https?:|mailto:|tel:)/.test(href)) return;
    var dest=href.split('#')[0], here=location.pathname.split('/').pop()||'index.html';
    if(dest&&dest!==here){ document.documentElement.style.scrollBehavior='auto';
      document.body.classList.add('menu-leaving'); return; }
    e.preventDefault(); menu.hidden=true;
    document.body.classList.remove('menu-open','menu-closing');
    document.body.style.overflow='';
    document.documentElement.style.scrollBehavior='auto';
    var hash=href.split('#')[1], el=hash&&document.getElementById(hash);
    if(el) el.scrollIntoView({behavior:'auto',block:'start'});
    else try{ window.scrollTo({top:0,left:0,behavior:'instant'}); }catch(err){ window.scrollTo(0,0); }
  });});
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!menu.hidden) set(false,true); });
})();
// Search sheet — real filter over site pages
(function(){
  var sheet=document.getElementById('search'); if(!sheet) return;
  var input=sheet.querySelector('.search-input'), list=sheet.querySelector('.search-results');
  var PAGES=[['Home','index.html','Singh Caizen Trusts'],['About','about.html','Purpose and governance'],['Overview','overview.html','Know Us'],['Trustees','trustees.html','Trust and Board of Trustees'],['Leadership','leadership.html','Executive Leadership'],['Legacy Makers','legacy-makers.html','Know Us'],['Foundations of Change','foundations-of-change.html','Know Us'],['Annual Reports','annual-reports.html','Reports and financial declaration'],['Know Us','know-us.html','The planned trust'],['Explore Our Work','explore-our-work.html','Five planned focus areas'],['Drivers of Transformation','drivers-of-transformation.html','Explore Our Work'],['Healthcare','healthcare.html','Focus area'],['Nutrition','nutrition.html','Focus area status'],['Education','education.html','Focus area'],['Sports','sports.html','Focus area status'],['Individual Grants','individual-grants.html','Explore Our Work'],['Rural Livelihoods','rural-livelihoods.html','Focus area'],['Urban Poverty Alleviation','urban-poverty-alleviation.html','Focus area status'],['Arts and Culture','arts-and-culture.html','Focus area status'],['Water, Sanitation and Hygiene','water-sanitation-hygiene.html','Focus area'],['Institutions','institutions.html','Explore Our Work'],['Safeguarding the Planet','safeguarding-planet.html','Environment'],['Focus Areas','focus-areas.html','Health, education, livelihoods, water, environment'],['See Change Unfold','see-change-unfold.html','Stories and campaigns'],['Impact Stories','impact-stories.html','When work begins'],['Campaigns','campaigns.html','None announced'],['Discover Insights','discover-insights.html','Magazine, publications, videos'],['Magazine','magazine.html','Discover Insights'],['Publications and Reports','publications.html','Archive'],['Videos','videos.html','Discover Insights'],['Follow Updates','follow-updates.html','Press, features, opinions, events'],['Press Releases','press-releases.html','Announcements'],['Features','features.html','Follow Updates'],['Opinions','opinions.html','Follow Updates'],['Events','events.html','Follow Updates'],['Updates','updates.html','Status, stories, reports'],['Join Us','join-us.html','Work and partner'],['Work With Us','work-with-us.html','Vacancies'],['Grantee Opportunities','grantee-opportunities.html','Partner with a planned trust'],['Our Approach','approach.html','Principles'],['Contact','contact.html','Write to us'],['FAQs','faqs.html','Questions answered'],['Partners','partners.html','Join Us'],['Legal Notice','legal.html','Legal'],['Caution Notice','caution.html','Disclaimer'],['Privacy Policy','privacy.html','Privacy'],['Terms','terms.html','Terms'],['Site Map','sitemap.html','Every page']];
  function render(q){ q=(q||'').trim().toLowerCase();
    if(!q){ list.innerHTML=''; return; }
    var hits=PAGES.filter(function(p){ return (p[0]+' '+p[2]).toLowerCase().indexOf(q)>-1; });
    list.innerHTML=hits.length?hits.map(function(p){return '<li><a href="'+p[1]+'"><span>'+p[0]+'</span><small>'+p[2]+'</small></a></li>';}).join('')
      :'<li><a href="contact.html"><span>Nothing found — write to us</span><small>Contact</small></a></li>'; }
  function set(open){ sheet.hidden=!open; document.body.classList.toggle('search-open',open);
    if(open){ render(''); setTimeout(function(){input.focus();},60); }
    else { document.querySelectorAll('.search-open').forEach(function(b){b.blur();}); } }
  document.addEventListener('click',function(e){ if(!sheet.hidden&&!sheet.contains(e.target)&&!e.target.closest('.search-open')) set(false); });
  document.querySelectorAll('.search-open').forEach(function(b){b.addEventListener('click',function(){
    var menu=document.getElementById('menu');
    if(menu&&!menu.hidden){ menu.hidden=true; document.body.classList.remove('menu-open'); document.body.style.overflow=''; }
    set(true); });});
  sheet.querySelector('.search-x').addEventListener('click',function(){set(false);});
  input.addEventListener('input',function(){render(input.value);});
  sheet.querySelector('.search-form').addEventListener('submit',function(e){ e.preventDefault();
    var first=list.querySelector('a'); if(first) location.href=first.getAttribute('href'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!sheet.hidden) set(false); });
})();
// Share (native share sheet, else fallback menu)
(function(){
  var btns=document.querySelectorAll('.share-btn'); if(!btns.length) return;
  var toast=document.createElement('div'); toast.className='share-toast'; toast.setAttribute('role','status');
  toast.textContent='Link copied'; document.body.appendChild(toast);
  var menu=document.createElement('div'); menu.className='share-menu'; menu.hidden=true;
  menu.setAttribute('role','menu'); document.body.appendChild(menu);
  var timer=null;
  function copied(){ toast.classList.add('show'); clearTimeout(timer);
    timer=setTimeout(function(){toast.classList.remove('show');},2200); }
  function copy(){ if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(location.href).then(copied).catch(function(){});
    } else { var ta=document.createElement('textarea'); ta.value=location.href;
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); copied(); }catch(e){} ta.remove(); } }
  function closeMenu(){ menu.hidden=true; }
  document.addEventListener('click',function(e){ if(!menu.hidden&&!menu.contains(e.target)&&!e.target.closest('.share-btn')) closeMenu(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeMenu(); });
  btns.forEach(function(b){ b.addEventListener('click',function(){
    var data={title:document.title,url:location.href};
    if(navigator.share){ navigator.share(data).catch(function(){}); return; }
    var u=encodeURIComponent(location.href), t=encodeURIComponent(document.title);
    menu.innerHTML='<a role="menuitem" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+t+'%20'+u+'">WhatsApp</a>'
      +'<a role="menuitem" target="_blank" rel="noopener noreferrer" href="https://x.com/intent/post?text='+t+'&url='+u+'">X</a>'
      +'<a role="menuitem" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url='+u+'">LinkedIn</a>'
      +'<button type="button" role="menuitem" class="share-copy">Copy link</button>';
    menu.querySelector('.share-copy').addEventListener('click',function(){ copy(); closeMenu(); });
    menu.hidden=false;
    var r=b.getBoundingClientRect();
    menu.style.top=(r.bottom+10)+'px';
    menu.style.left=Math.max(12,Math.min(r.left,innerWidth-212))+'px';
  }); });
})();
// Hero slider: 6s autoplay, crossfade 600ms, dots with progress, pause states
(function(){
  var slides=[].slice.call(document.querySelectorAll('.slide')); if(slides.length<2) return;
  var hero=document.querySelector('.hero-home');
  var dotsBox=hero?hero.querySelector('.hero-dots'):null;
  var dots=[];
  if(dotsBox){ slides.forEach(function(_,k){ var d=document.createElement('button'); d.type='button';
    d.setAttribute('aria-label','Slide '+(k+1)); d.innerHTML='<i></i>';
    d.addEventListener('click',function(){ go(k); restart(); }); dotsBox.appendChild(d); dots.push(d); }); }
  var i=0, timer=null, paused=false;
  function paint(){ slides.forEach(function(s,k){ s.classList.toggle('act',k===i); s.setAttribute('aria-hidden',k===i?'false':'true'); });
    dots.forEach(function(d,k){ d.classList.toggle('act',k===i);
      var bar=d.querySelector('i'); if(bar){ bar.style.animation='none'; void bar.offsetWidth;
        if(k===i&&!paused&&!REDUCED) bar.style.animation=''; } }); }
  function go(n){ i=(n+slides.length)%slides.length; paint(); }
  function overlayOpen(){ return document.body.classList.contains('menu-open')||document.body.classList.contains('search-open')||!!document.querySelector('.pref-overlay.show'); }
  function tick(){ if(paused||document.hidden||overlayOpen()) return; go(i+1); }
  function restart(){ if(REDUCED) return; if(timer)clearInterval(timer); timer=setInterval(tick,6000); paint(); }
  function setPaused(p){ paused=p; paint(); }
  var prev=document.querySelector('.notch-prev'), next=document.querySelector('.notch-next');
  if(prev) prev.addEventListener('click',function(){ go(i-1); restart(); });
  if(next) next.addEventListener('click',function(){ go(i+1); restart(); });
  document.addEventListener('keydown',function(e){
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight') return;
    var t=e.target; if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable)) return;
    if(overlayOpen()) return;
    go(i+(e.key==='ArrowRight'?1:-1)); restart();
  });
  if(hero){ var touchX=null,touchY=null;
    hero.addEventListener('touchstart',function(e){ var t=e.changedTouches[0]; touchX=t.clientX; touchY=t.clientY; },{passive:true});
    hero.addEventListener('touchend',function(e){ if(touchX===null) return; var t=e.changedTouches[0],dx=t.clientX-touchX,dy=t.clientY-touchY; touchX=touchY=null;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){ go(i+(dx<0?1:-1)); restart(); } },{passive:true});
  }
  if(hero){ hero.addEventListener('mouseenter',function(){setPaused(true);});
    hero.addEventListener('mouseleave',function(){setPaused(false); restart();});
    hero.addEventListener('focusin',function(){setPaused(true);});
    hero.addEventListener('focusout',function(){ if(!hero.contains(document.activeElement)){setPaused(false); restart();} }); }
  document.addEventListener('visibilitychange',function(){ if(!document.hidden) restart(); });
  window.__heroReset=function(){ go(0); restart(); };
  addEventListener('pageshow',function(){ go(0); restart(); });
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  go(0); restart();
})();
// Voices: Principles / Community groups, 7s autoplay, prev/next, pause on interaction
(function(){
  var voices=[].slice.call(document.querySelectorAll('.voice')); if(!voices.length) return;
  var dots=[].slice.call(document.querySelectorAll('.voice-dots button'));
  var tabs=[].slice.call(document.querySelectorAll('.voice-tabs button'));
  var group='principles', idx=0, timer=null, paused=false;
  function inGroup(){ return voices.filter(function(v){ return (v.getAttribute('data-group')||'principles')===group; }); }
  function paint(){ var list=inGroup();
    voices.forEach(function(v){ v.classList.remove('act','prev','next'); });
    list.forEach(function(v,k){ if(k===idx)v.classList.add('act');
      else if(k===(idx-1+list.length)%list.length)v.classList.add('prev');
      else if(k===(idx+1)%list.length)v.classList.add('next'); });
    dots.forEach(function(d,k){ d.classList.toggle('act',k===idx); d.hidden=k>=list.length; });
    tabs.forEach(function(t){ var on=t.getAttribute('data-group')===group;
      t.classList.toggle('act',on); t.setAttribute('aria-selected',on?'true':'false'); }); }
  function go(n){ var list=inGroup(); idx=((n%list.length)+list.length)%list.length; paint(); }
  function play(){ if(REDUCED) return; stop(); timer=setInterval(function(){ if(!paused&&!document.hidden) go(idx+1); },7000); }
  function stop(){ if(timer)clearInterval(timer); timer=null; }
  dots.forEach(function(d,k){ d.addEventListener('click',function(){ go(k); play(); }); });
  tabs.forEach(function(t){ t.addEventListener('click',function(){
    group=t.getAttribute('data-group')||'principles'; idx=0; paint(); play(); }); });
  var prev=document.querySelector('.voice-prev'), next=document.querySelector('.voice-next');
  if(prev) prev.addEventListener('click',function(){ go(idx-1); play(); });
  if(next) next.addEventListener('click',function(){ go(idx+1); play(); });
  var stage=document.querySelector('.voices');
  if(stage){ stage.addEventListener('mouseenter',function(){paused=true;});
    stage.addEventListener('mouseleave',function(){paused=false; play();});
    stage.addEventListener('focusin',function(){paused=true;});
    stage.addEventListener('focusout',function(){ if(!stage.contains(document.activeElement)){paused=false; play();} }); }
  paint(); play();
})();
// Reveal on scroll — Tata measured: fade+rise 60px, 0.8s ease-out,
// stagger 120ms left-to-right per row, once only. Core motion: runs
// also when prefers-reduced-motion (user PC Windows animation OFF).
(function(){
  var SEL='main h1,main h2,main h3,main .feat,main .story,main .report,main .pg-card,'
    +'main .prin,main .cat-tile,main .prio-card,main .quick-card,main .gov-card,main .slot,'
    +'main .pill-btn,main .read-all,main .stat,main .ss-row,main .sc-row,main .fam-rows>*,'
    +'main .body-lg,main .lead,main .pullquote,main .callout,main .filter-pills,main .voice-tabs,'
    +'main .sm-col,main .empty-state,main .sec-head,main .tba-q,footer .foot-tile,footer .foot-col';
  document.querySelectorAll(SEL).forEach(function(el){
    if(el.closest('.hero')||el.classList.contains('rv')) return;
    if(el.closest('.rv')) return; // no nested double reveal (banner/ghost-wrap/cards)
    if(el.classList.contains('slot')&&el.closest('.feat,.story,.report,.pg-card,.prio-card,.foot-tile')) return;
    el.classList.add('rv');
  });
  var els=[].slice.call(document.querySelectorAll('.rv'));
  // stagger 120ms left-to-right within each row (same top), restart per row
  var parents=[];
  els.forEach(function(el){ if(el.parentNode&&parents.indexOf(el.parentNode)<0) parents.push(el.parentNode); });
  parents.forEach(function(p){
    var sibs=[].slice.call(p.children).filter(function(x){return x.classList&&x.classList.contains('rv');});
    if(sibs.length<2) return;
    var rows={};
    sibs.forEach(function(el){
      var top=Math.round((el.getBoundingClientRect().top+(window.scrollY||0))/10)*10;
      (rows[top]=rows[top]||[]).push(el);
    });
    Object.keys(rows).forEach(function(top){
      rows[top].sort(function(a,b){return a.getBoundingClientRect().left-b.getBoundingClientRect().left;});
      rows[top].forEach(function(el,k){
        if(k>0) el.style.setProperty('--rvd',Math.min(k*150,600)+'ms');
      });
    });
  });
  function show(el){
    if(el.classList.contains('on')) return;
    el.classList.add('on');
    var d=parseInt(el.style.getPropertyValue('--rvd'),10)||0;
    setTimeout(function(){ el.style.removeProperty('--rvd'); },820+d);
  }
  if(!('IntersectionObserver' in window)){ els.forEach(show); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){
    if(e.isIntersecting||e.boundingClientRect.top<0){ show(e.target); io.unobserve(e.target); } }); },
    {threshold:.12,rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.bottom<0){ el.style.transition='none'; show(el); el.style.transition=''; }
    else io.observe(el);
  });
  // fast scroll / reload mid-page safety: nothing stays ghosted, but do
  // not reveal below-the-fold items early (animation must be seen)
  var sweep=setInterval(function(){
    var left=0;
    els.forEach(function(el){ if(el.classList.contains('on'))return;
      var r=el.getBoundingClientRect();
      if(r.top<innerHeight*.92) show(el); else left++; });
    if(!left) clearInterval(sweep);
  },500);
  setTimeout(function(){ clearInterval(sweep); },30000);
})();
// Counters (true numbers only)
(function(){
  var els=document.querySelectorAll('[data-count]'); if(!els.length) return;
  function fmt(el,n){ var pad=parseInt(el.getAttribute('data-pad')||'0',10),t=String(n); while(t.length<pad)t='0'+t; return t; }
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){el.textContent=fmt(el,parseInt(el.getAttribute('data-count'),10));}); return; }
  els.forEach(function(el){el.textContent=fmt(el,0);});
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting)return; io.unobserve(e.target);
    var el=e.target,n=parseInt(el.getAttribute('data-count'),10),t0=null;
    function step(t){ if(!t0)t0=t; var pr=Math.min((t-t0)/1500,1);
      el.textContent=fmt(el,Math.round(n*(pr===1?1:1-Math.pow(1-pr,3)))); if(pr<1)requestAnimationFrame(step); }
    requestAnimationFrame(step); }); },{threshold:.15});
  els.forEach(function(el){io.observe(el);}); setTimeout(function(){els.forEach(function(el){if(el.textContent==='0')el.textContent=fmt(el,parseInt(el.getAttribute('data-count'),10));});},6000);
})();
// Year + back-to-top progress ring
(function(){ var y=document.getElementById('yr'); if(y)y.textContent=new Date().getFullYear(); })();
(function(){
  var top=document.querySelector('.backtop'); if(!top) return;
  var ring=top.querySelector('.ring'), C=2*Math.PI*21, ticking=false;
  function on(){ ticking=false; var y=window.scrollY||0;
    var max=document.documentElement.scrollHeight-window.innerHeight;
    var frac=max>0?Math.min(Math.max(y/max,0),1):0;
    top.classList.toggle('show',y>500);
    if(ring) ring.style.strokeDashoffset=String(C*(1-frac)); }
  function queue(){ if(!ticking){ ticking=true; requestAnimationFrame(on); } }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue); on();
  top.addEventListener('click',function(){ if(REDUCED){window.scrollTo(0,0);return;}
    var y0=window.scrollY||0,t0=null;
    function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/700,1),e=1-Math.pow(1-p,4);
      window.scrollTo(0,Math.round(y0*(1-e))); if(p<1)requestAnimationFrame(step); }
    requestAnimationFrame(step); });
})();

// Contact form (Web3Forms — same inbox as the group website)
// NOTE (security): the Web3Forms access_key below is a PUBLIC form identifier, not a
// secret — Web3Forms is designed for static sites and the key only routes submissions
// to the owner's inbox. Real protection is dashboard-side and cannot be set from code:
// in the Web3Forms dashboard for this key, enable (1) Domain Restriction limited to
// singhcaizen.github.io and (2) hCaptcha spam protection, then add the hCaptcha widget
// markup before the submit button if that protection is switched on.
(function(){
  var f=document.getElementById('cform'); if(!f) return;
  var st=document.getElementById('fstatus');
  var btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var name=f.querySelector('[name=name]').value.trim(),
        email=f.querySelector('[name=email]').value.trim(),
        subject=f.querySelector('[name=subject]').value,
        msg=f.querySelector('[name=message]').value.trim();
    if(!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !msg){ st.className='fstatus err shake'; st.style.display='block'; st.textContent='Please fill your name, a valid email and your message.'; return; }
    if(window.__scFormsAllowed && !window.__scFormsAllowed()){ st.className='fstatus err'; st.style.display='block'; st.textContent='Forms are off in your cookie settings. Turn on Forms in Cookie Preferences (footer link), or write to us directly by email.'; if(window.__openPrefs)window.__openPrefs(); return; }
    if(f.querySelector('[name=website]').value){ f.reset(); st.className='fstatus ok'; st.style.display='block'; st.textContent='Thank you — your message has been sent. We will reply as soon as we can.'; return; }
    st.className='fstatus'; st.style.display='block'; st.textContent='Sending…';
    if(btn){ btn.disabled=true; btn.style.opacity='.6'; btn.style.pointerEvents='none'; }
    function done(){ if(btn){ btn.disabled=false; btn.style.opacity=''; btn.style.pointerEvents=''; } }
    fetch('https://api.web3forms.com/submit', {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'},
      body: JSON.stringify({access_key:'94e01d94-8fae-4cdc-b9b9-716cf169d7dc', subject:'Singh Caizen Trusts — '+subject+': '+name, from_name:'Singh Caizen Trusts Website', name:name, email:email, phone:f.querySelector('[name=phone]').value.trim(), message:msg})
    }).then(function(r){ return r.json(); }).then(function(d){
      done();
      if(d && d.success){ f.reset(); st.className='fstatus ok'; st.style.display='block'; st.textContent='Thank you — your message has been sent. We will reply as soon as we can.'; }
      else { st.className='fstatus err'; st.style.display='block'; st.textContent='Could not send right now. Please try again, or write to singhcaizen@outlook.in.'; }
    }).catch(function(){ done(); st.className='fstatus err'; st.style.display='block'; st.textContent='Could not send right now. Please try again, or write to singhcaizen@outlook.in.'; });
  });
})();

// Footer newsletter (Brevo — same Website Subscribers list as the group site)
(function(){
  var f=document.querySelector('.fnews-form'); if(!f) return;
  var input=f.querySelector('input'), st=f.querySelector('.fn-status');
  var U='https://00357f29.sibforms.com/serve/MUIFACuWuttvtkJY-Vo4EceLGDDTrsadnnIOchj3cRyghep51k02r1MpHmPAeK27cPoUIG4WIu3uaxLNmMLbSRN2RducMtujyygnCp26XOE5MgSrKh65YQwBSyrK78YmbWmGu0716ixdF_gYUGV125y6hV6F3K2rmARka4eqSe6wkThzaYsk2Fa_TuSu3utYgxwIabtg5K_jKRn1zQ==';
  function reg(){ try{ return JSON.parse(localStorage.getItem('sc-reg-emails')||'[]'); }catch(e){ return []; } }
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var em=(input.value||'').trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){ st.textContent='Please enter a valid email address.'; return; }
    if(reg().indexOf(em)>-1){ st.textContent='This email is already on the list — you are already registered.'; return; }
    if(window.__scFormsAllowed && !window.__scFormsAllowed()){ st.textContent='Forms are off in your cookie settings — turn on Forms in Cookie Preferences (footer link) to subscribe.'; if(window.__openPrefs)window.__openPrefs(); return; }
    st.textContent='Joining…';
    var fd=new FormData(); fd.append('EMAIL', em); fd.append('locale','en'); fd.append('email_address_check','');
    // Brevo is called with mode:'no-cors', so the actual response can never be read back.
    // Therefore no success is claimed and the email is NOT stored as registered here —
    // registration is only complete when the visitor confirms from Brevo's email.
    fetch(U, {method:'POST', body:fd, mode:'no-cors'}).then(function(){
      input.value=''; st.textContent='Your subscription request has been submitted.';
    }).catch(function(){ st.textContent='Could not join right now — please try again.'; });
  });
})();


// ===== Cookie popup (Tata-style card) + floating cookie icon + preferences =====
// Same choices as the main Singh Caizen website (same domain, same storage):
// Accept all / Reject. The Forms setting really gates the
// Contact form (Web3Forms) and newsletter (Brevo) above.
(function(){
  var CATS=[
   {id:'essential',name:'Essential',always:true,desc:'Stored on your device by this website itself, so the site works the way you left it: <b>sc-theme</b> (dark/light choice on the main website), <b>sc-cookie-choice</b> and <b>sc-cookie-prefs</b> (the choices you save here), and <b>sc-reg-emails</b> (your email, only if you subscribed, so we do not ask again). These stay until you clear your browser storage. This website sets no advertising or tracking cookies.',providers:[
     {n:'Singh Caizen (this website)',d:'First-party settings listed above, stored on your device by this website itself.',l:''},
     {n:'GitHub Pages',d:'This website is hosted on GitHub Pages. GitHub may process technical data such as your IP address to serve and secure the site. Read the GitHub Privacy Statement:',l:'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-policy'}]},
   {id:'performance',name:'Forms',always:false,desc:'Only used when you submit a form. If this is off, the Contact form and newsletter signup will not send — you can still write to us directly by email. Nothing is loaded from these services before you submit.',providers:[
     {n:'Web3Forms',d:'Delivers your Contact form message to our mailbox.',l:'https://web3forms.com/privacy'},
     {n:'Brevo',d:'Manages the newsletter subscription list and confirmation emails for subscribers.',l:'https://www.brevo.com/legal/privacypolicy/'}]}
  ];
  var prefs={essential:true,performance:false};
  try{ var saved=localStorage.getItem('sc-cookie-prefs'); if(saved){ var sp=JSON.parse(saved); for(var k in prefs){ if(typeof sp[k]==='boolean')prefs[k]=sp[k]; } prefs.essential=true; } }catch(e){}
  var pov=document.createElement('div'); pov.className='pref-overlay';
  pov.innerHTML='<div class="pref-modal" role="dialog" aria-modal="true"><div class="pref-head"><h2>Your Cookie Preferences</h2><button type="button" class="pref-x" aria-label="Close">×</button></div><p class="pref-intro">This website stores only what it needs: your theme and the choices you save here. There are no advertising or tracking cookies. The one choice below controls the services behind our forms, and it takes effect immediately. Details are in our <a href="contact.html" style="color:#c8102e;font-weight:600">Privacy Policy</a>.</p><div class="pref-grid"><div class="pref-cats"></div><div class="pref-pane"></div></div><p class="pref-status" aria-live="polite"></p><div class="pref-foot"><button type="button" class="cookie-pref-reset pref-reset">Reset my choice</button><span class="pref-foot-btns"><button type="button" class="cookie-no pref-reject">Reject All</button><button type="button" class="cookie-no pref-save">Save My Preferences</button><button type="button" class="cookie-ok-btn pref-all">Accept All</button></span></div></div>';
  document.body.appendChild(pov);
  var catsEl=pov.querySelector('.pref-cats'), paneEl=pov.querySelector('.pref-pane'), curCat='essential';
  function renderCats(){ catsEl.innerHTML=''; CATS.forEach(function(ct){ var b=document.createElement('button'); b.type='button'; b.className='pref-cat'+(ct.id===curCat?' sel':'')+(prefs[ct.id]?' on':''); b.innerHTML='<span class="tick">✓</span>'+ct.name; b.addEventListener('click',function(){ curCat=ct.id; renderCats(); renderPane(); }); catsEl.appendChild(b); }); }
  function renderPane(){ var ct=null; CATS.forEach(function(x){ if(x.id===curCat)ct=x; }); if(!ct)return;
    var prov=ct.providers.map(function(p){ return '<details class="pref-prov"><summary>'+p.n+'</summary><p>'+p.d+'</p>'+(p.l?'<a href="'+p.l+'" target="_blank" rel="noopener">'+p.l+'</a>':'')+'</details>'; }).join('');
    paneEl.innerHTML='<div class="pref-pane-top"><h3>'+ct.name+'</h3><span class="pref-always">'+(ct.always?'Always active':'')+'<label class="switch"><input type="checkbox" '+(prefs[ct.id]?'checked':'')+(ct.always?' disabled':'')+'><span class="track"></span></label></span></div><p>'+ct.desc+'</p>'+(ct.providers.length?'<p style="font-weight:700;letter-spacing:.03em">SERVICES</p>'+prov:'');
    var tog=paneEl.querySelector('.switch input'); if(tog&&!ct.always){ tog.addEventListener('change',function(){ prefs[ct.id]=tog.checked; renderCats(); }); } }
  var savedY=0;
  function openPrefs(){ renderCats(); renderPane(); savedY=window.scrollY||0;
    var sw=innerWidth-document.documentElement.clientWidth;
    pov.classList.add('show'); document.body.style.overflow='hidden';
    if(sw>0)document.body.style.paddingRight=sw+'px'; }
  window.__openPrefs=openPrefs;
  window.__scFormsAllowed=function(){ try{ var p=JSON.parse(localStorage.getItem('sc-cookie-prefs')||'null'); return !!(p&&p.performance===true); }catch(e){ return false; } };
  function closePrefs(){ if(!pov.classList.contains('show'))return; pov.classList.remove('show');
    document.body.style.overflow=''; document.body.style.paddingRight='';
    window.scrollTo(0,savedY); if(bar)bar.classList.remove('bar-hide');
 }
  pov.addEventListener('click',function(e){ if(e.target===pov)closePrefs(); });
  pov.querySelector('.pref-x').addEventListener('click',closePrefs);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape')closePrefs(); });
  function savePrefs(choice){ try{ localStorage.setItem('sc-cookie-prefs',JSON.stringify(prefs)); localStorage.setItem('sc-cookie-choice',choice); }catch(e){} }
  function prefStatus(){ var el=pov.querySelector('.pref-status'); if(!el)return; var ch=null; try{ ch=localStorage.getItem('sc-cookie-choice'); }catch(e){} el.textContent=ch?('Your saved choice: '+(ch==='accepted'?'Accept all (Forms on)':ch==='rejected'?'Reject all (Forms off)':'Custom settings')+'. You can change it below — it takes effect immediately.'):'You have not saved a choice yet. Forms stay off until you accept.'; }
  var _openPrefs=openPrefs; openPrefs=function(){ _openPrefs(); prefStatus(); }; window.__openPrefs=openPrefs;
  pov.querySelector('.pref-reject').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); closePrefs(); hideBar(); renderCats(); renderPane(); });
  pov.querySelector('.pref-reset').addEventListener('click',function(){ try{ localStorage.removeItem('sc-cookie-choice'); localStorage.removeItem('sc-cookie-prefs'); }catch(e){} prefs={essential:true,performance:false}; closePrefs(); location.reload(); });
  pov.querySelector('.pref-save').addEventListener('click',function(){ savePrefs('custom'); closePrefs(); hideBar(); });
  pov.querySelector('.pref-all').addEventListener('click',function(){ CATS.forEach(function(ct){ prefs[ct.id]=true; }); savePrefs('accepted'); closePrefs(); hideBar(); renderPane(); });

  var bar=null;
  function hideBar(){ if(bar){ bar.classList.remove('show'); var b=bar; setTimeout(function(){ b.remove(); },650); bar=null; } }
  (function(){ var pl=document.querySelector('footer a[href="privacy.html"], footer a[href$="/privacy.html"]');
    if(pl&&pl.parentNode){ var sep=document.createTextNode(' · '); var cl=document.createElement('a');
      cl.href='#'; cl.textContent='Cookie Preferences'; cl.className='foot-cookie-link';
      cl.addEventListener('click',function(e){ e.preventDefault(); openPrefs(); });
      pl.parentNode.insertBefore(cl,pl.nextSibling); pl.parentNode.insertBefore(sep,cl); } })();
  var ckForce=location.search.indexOf('ckbar')>-1;
  try{ if(ckForce||!localStorage.getItem('sc-cookie-choice')){
    bar=document.createElement('div'); bar.className='cookie-bar'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-label','Cookie notice');
    bar.innerHTML='<button type="button" class="cookie-x" aria-label="Close cookie notice">×</button><div class="cookie-art" aria-hidden="true"><svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="38" r="19"/><circle cx="23" cy="32" r="1.7" fill="currentColor" stroke="none"/><circle cx="35" cy="29" r="1.7" fill="currentColor" stroke="none"/><circle cx="38" cy="43" r="1.7" fill="currentColor" stroke="none"/><circle cx="25" cy="47" r="1.7" fill="currentColor" stroke="none"/><path d="M24 38h.01M33 38h.01"/><path d="M25 43c2 2 6 2 8 0"/><circle cx="63" cy="26" r="15"/><circle cx="57" cy="21" r="1.5" fill="currentColor" stroke="none"/><circle cx="68" cy="19" r="1.5" fill="currentColor" stroke="none"/><circle cx="70" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="59" cy="33" r="1.5" fill="currentColor" stroke="none"/><circle cx="80" cy="46" r="11"/><circle cx="76" cy="42" r="1.3" fill="currentColor" stroke="none"/><circle cx="84" cy="45" r="1.3" fill="currentColor" stroke="none"/><circle cx="78" cy="51" r="1.3" fill="currentColor" stroke="none"/></svg></div><div class="cookie-txt"><p><b>This website uses cookies</b>We use cookies to improve your browsing experience. We store only your theme and the cookie choice you make here — no advertising or tracking cookies. For more information, please refer to our <a class="cookie-pol" href="privacy.html">Privacy Policy</a>.</p><button type="button" class="cookie-pref-btn cookie-pref"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><circle cx="5" cy="12" r="2.2" fill="#fff"/><circle cx="12" cy="9" r="2.2" fill="#fff"/><circle cx="19" cy="15" r="2.2" fill="#fff"/></svg>Cookie settings</button></div><div class="cookie-btns"><button type="button" class="cookie-no cookie-rej">Decline</button><button type="button" class="cookie-ok-btn cookie-ok">Accept</button></div>';
    document.body.appendChild(bar);
    setTimeout(function(){ if(bar)bar.classList.add('show'); },900);
    bar.querySelector('.cookie-ok').addEventListener('click',function(){ CATS.forEach(function(ct){ prefs[ct.id]=true; }); savePrefs('accepted'); hideBar(); });
    bar.querySelector('.cookie-rej').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); hideBar(); });
    bar.querySelector('.cookie-pref').addEventListener('click',function(){ openPrefs(); if(bar)bar.classList.add('bar-hide'); });
    bar.querySelector('.cookie-x').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); hideBar(); });
  } }catch(e){}
})();


// Quick Links dots
(function(){
  var track=document.querySelector('.quick-track'), dots=document.querySelector('.quick-dots');
  if(!track||!dots) return;
  var cards=track.querySelectorAll('.quick-card');
  cards.forEach(function(_,k){ var d=document.createElement('i'); if(k===0)d.className='act'; dots.appendChild(d); });
  track.addEventListener('scroll',function(){
    var idx=Math.round(track.scrollLeft/(cards[0].offsetWidth+24));
    dots.querySelectorAll('i').forEach(function(d,k){ d.classList.toggle('act',k===Math.min(idx,cards.length-1)); });
  },{passive:true});
})();
// Updates filter pills
(function(){
  var pills=document.querySelectorAll('.filter-pills button'), cards=document.querySelectorAll('.pub-card[data-cat]');
  if(!pills.length||!cards.length) return;
  pills.forEach(function(b){ b.addEventListener('click',function(){
    pills.forEach(function(x){x.classList.remove('act');}); b.classList.add('act');
    var f=(b.textContent||'').trim().toLowerCase();
    cards.forEach(function(c){ var show=(f==='all'||c.getAttribute('data-cat')===f);
      c.classList.toggle('hide',!show);
      if(show){ c.style.opacity='0'; c.style.transform='translateY(20px)';
        requestAnimationFrame(function(){ requestAnimationFrame(function(){ c.style.opacity='1'; c.style.transform='none'; }); }); }
    });
  }); });
})();

// ===== v49 deep animation: parallax, section .on, gov tabs, quick dots =====
// Ghost title parallax drift + fade; inner hero / banner gentle parallax
(function(){
  if(REDUCED) return;
  var ghosts=[].slice.call(document.querySelectorAll('.ghost'));
  var heroBg=document.querySelector('.hero-inner .slot-hero');
  var banner=document.querySelector('.slot-banner');
  if(!ghosts.length&&!heroBg&&!banner) return;
  var ticking=false;
  function update(){ ticking=false; var vh=innerHeight;
    if(heroBg){ var y=Math.min(window.scrollY||0,600);
      heroBg.style.setProperty('--py',Math.round(y*.12)+'px'); }
    ghosts.forEach(function(g){ var gr=g.getBoundingClientRect();
      if(gr.bottom>-120&&gr.top<vh+120){ var gp=(vh-gr.top)/(vh+gr.height);
        g.style.transform='translateX('+Math.round((gp-.5)*90)+'px)'; } });
    if(banner){ var br=banner.getBoundingClientRect();
      if(br.bottom>-80&&br.top<vh+80){ var bp=(vh-br.top)/(vh+br.height);
        banner.style.transform='translateY('+Math.round((bp-.5)*-22)+'px) scale(1.04)'; } }
  }
  addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(update);} },{passive:true});
  addEventListener('resize',update); update();
})();
// .on for banner text stagger, footer rule/columns, stats icons, heading rules
(function(){
  var els=document.querySelectorAll('.banner-in,.footer,.stats-panel,.sec-head,.ghost-wrap');
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){el.classList.add('on');}); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){
    if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }); },{threshold:.18});
  els.forEach(function(el){io.observe(el);});
})();
// Governance / Trustees tabs: curved underline slide + panel crossfade
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.gov-tabs button'));
  var grid=document.querySelector('.gov-grid'); if(tabs.length<2||!grid) return;
  tabs.forEach(function(t){ t.addEventListener('click',function(){
    if(t.classList.contains('act')) return;
    tabs.forEach(function(x){x.classList.remove('act');}); t.classList.add('act');
    if(REDUCED) return;
    grid.classList.add('switching');
    setTimeout(function(){ grid.classList.remove('switching'); },420);
  }); });
})();
// Quick Links dots are clickable (smooth scroll to card)
(function(){
  var track=document.querySelector('.quick-track'), dots=document.querySelector('.quick-dots');
  if(!track||!dots) return;
  var cards=track.querySelectorAll('.quick-card');
  dots.querySelectorAll('i').forEach(function(d,k){
    d.setAttribute('role','button'); d.setAttribute('aria-label','Quick link '+(k+1));
    d.addEventListener('click',function(){
      if(cards[k]) track.scrollTo({left:cards[k].offsetLeft-track.offsetLeft,behavior:REDUCED?'auto':'smooth'}); });
  });
})();
// Smooth in-page anchors with header offset (trustees/focus sections)
(function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(id.length<2) return;
      var el=document.getElementById(id.slice(1)); if(!el) return;
      e.preventDefault();
      var y=el.getBoundingClientRect().top+(window.scrollY||0)-96;
      if(REDUCED){ window.scrollTo(0,y); return; }
      var y0=window.scrollY||0,t0=null;
      function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/700,1),e2=1-Math.pow(1-p,4);
        window.scrollTo(0,Math.round(y0+(y-y0)*e2)); if(p<1)requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  });
})();

// Scroll cue: smooth-scroll to next section and focus it
(function(){
  var cue=document.querySelector('.scroll-cue'); if(!cue) return;
  cue.addEventListener('click',function(){
    var hero=cue.closest('.hero'); var next=hero?hero.nextElementSibling:null;
    if(!next) return;
    next.setAttribute('tabindex','-1');
    next.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});
    setTimeout(function(){ next.focus({preventScroll:true}); },REDUCED?0:650);
  });
})();



// Bubble origin: pointerenter / pointerleave only (exit point on leave), focus = centre
(function(){
  var SEL='.feat,.story,.report,.pub-card,.pg-card,.prin,.cat-tile,.prio-card,.quick-card,.gov-card,.foot-tile,.voice,.callout,.pullquote';
  document.querySelectorAll(SEL).forEach(function(card){
    function set(e){ var r=card.getBoundingClientRect();
      var x=e.clientX-r.left, y=e.clientY-r.top;
      card.style.setProperty('--bx',Math.round(x)+'px');
      card.style.setProperty('--by',Math.round(y)+'px');
      /* balanced bubble: radius = px to farthest corner, equal x/y */
      var dx=Math.max(x,r.width-x), dy=Math.max(y,r.height-y);
      card.style.setProperty('--br',Math.ceil(Math.hypot(dx,dy))+'px'); }
    card.addEventListener('pointerenter',set);
    card.addEventListener('pointerleave',set);
    card.addEventListener('focusin',function(){ var r=card.getBoundingClientRect();
      card.style.setProperty('--bx','50%'); card.style.setProperty('--by','50%');
      card.style.setProperty('--br',Math.ceil(Math.hypot(r.width/2,r.height/2))+'px'); });
  });
})();

// v80 phone menu: Tata-style accordion built from the existing menu DOM.
// Desktop menu untouched; CSS shows .m-acc only at phone width.
(function(){
  var menu=document.getElementById('menu'); if(!menu||menu.querySelector('.m-acc')) return;
  var tops=[].slice.call(menu.querySelectorAll('.menu-top'));
  var panels=[].slice.call(menu.querySelectorAll('.menu-panel'));
  if(!tops.length) return;
  var acc=document.createElement('div'); acc.className='m-acc';
  var CHEV='<svg class="m-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
  tops.forEach(function(t){
    var key=t.getAttribute('data-panel');
    var name=t.querySelector('.t').innerHTML.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
    var sec=document.createElement('div'); sec.className='m-sec';
    var btn=document.createElement('button'); btn.type='button'; btn.className='m-sec-btn';
    btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<span></span>'+CHEV; btn.querySelector('span').textContent=name;
    var subs=document.createElement('div'); subs.className='m-subs';
    var panel=panels.filter(function(p){return p.getAttribute('data-panel')===key;})[0];
    var seen={};
    if(panel) panel.querySelectorAll('.menu-card').forEach(function(card){
      var main=card.querySelector('.menu-card-t');
      var subLinks=[].slice.call(card.querySelectorAll('.menu-sub'));
      if(main&&!seen[main.getAttribute('href')+main.textContent]){
        seen[main.getAttribute('href')+main.textContent]=1;
        var a=document.createElement('a'); a.className='m-sub'; a.href=main.getAttribute('href');
        a.innerHTML='<span></span>'+(subLinks.length?'<span class="m-plus" aria-hidden="true">+</span>':'');
        a.querySelector('span').textContent=main.textContent.trim();
        subs.appendChild(a);
      }
      subLinks.forEach(function(sl){
        if(sl.tagName!=='A') return;
        var txt=sl.textContent.replace(/^-\s*/,'').trim();
        if(seen[sl.getAttribute('href')+txt]) return;
        seen[sl.getAttribute('href')+txt]=1;
        var a2=document.createElement('a'); a2.className='m-sub'; a2.href=sl.getAttribute('href');
        a2.innerHTML='<span></span>'; a2.querySelector('span').textContent=txt;
        subs.appendChild(a2);
      });
    });
    // v82: wrap sub-items so accordion height can animate smoothly
    var subsIn=document.createElement('div'); subsIn.className='m-subs-in';
    while(subs.firstChild) subsIn.appendChild(subs.firstChild);
    subs.appendChild(subsIn);
    function accSet(o,on){
      var box=o.querySelector('.m-subs');
      o.classList.toggle('open',on);
      o.querySelector('.m-sec-btn').setAttribute('aria-expanded',on?'true':'false');
      if(on){ box.style.height='auto'; var h=box.scrollHeight;
        box.style.height='0px'; void box.offsetHeight; box.style.height=h+'px';
        setTimeout(function(){ if(o.classList.contains('open')) box.style.height='auto'; },470); }
      else { box.style.height=box.scrollHeight+'px'; void box.offsetHeight;
        box.style.height='0px'; }
    }
    btn.addEventListener('click',function(){
      var open=sec.classList.contains('open');
      acc.querySelectorAll('.m-sec.open').forEach(function(o){ if(o!==sec) accSet(o,false); });
      accSet(sec,!open);
    });
    sec.appendChild(btn); sec.appendChild(subs); acc.appendChild(sec);
  });
  var socials=document.createElement('div'); socials.className='m-socials';
  var share=document.querySelector('.menu-cluster .share-btn');
  if(share){ var sb=share.cloneNode(true); sb.classList.remove('share-btn'); sb.classList.remove('hdr-icon');
    sb.setAttribute('aria-label','Share this page');
    sb.addEventListener('click',function(){ share.click(); sb.blur(); });
    socials.appendChild(sb); }
  menu.querySelectorAll('.menu-cluster .hdr-socials a').forEach(function(a){
    socials.appendChild(a.cloneNode(true)); });
  acc.appendChild(socials);
  menu.appendChild(acc);
  // v88: do NOT x.click() here — that scrolled the page to top visibly
  // (smooth) before navigating. Menu stays covering; browser navigates;
  // new page opens at top. Same-page: instant close + instant jump.
  acc.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(e){
      var href=a.getAttribute('href')||'';
      if(a.target==='_blank'||/^(https?:|mailto:|tel:)/.test(href)) return;
      var dest=href.split('#')[0], here=location.pathname.split('/').pop()||'index.html';
      if(dest&&dest!==here){ document.documentElement.style.scrollBehavior='auto';
        document.body.classList.add('menu-leaving'); return; }
      e.preventDefault(); menu.hidden=true;
      document.body.classList.remove('menu-open','menu-closing');
      document.body.style.overflow='';
      document.documentElement.style.scrollBehavior='auto';
      try{ window.scrollTo({top:0,left:0,behavior:'instant'}); }catch(err){ window.scrollTo(0,0); }
    }); });
})();

// v95 Tata jaisa aaram se rukne wala scroll (LILA 2026-12-28)
// Mouse wheel ka ek cut page ko turant jhatke se rok deta tha.
// Ab wheel ka nishana (target) banta hai aur page naram gati se
// wahan tak fisal kar rukta hai — Tata wala feel. Sirf desktop
// mouse wheel; phone touch, keyboard, scrollbar apne asal tareeke
// se chalte hain. Menu/search/cookie khula ho to band rehta hai.
(function(){
  if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var target=null, raf=null;
  function maxY(){ return Math.max(0,document.documentElement.scrollHeight-window.innerHeight); }
  function locked(){ return document.body.classList.contains('menu-open')||
    document.body.classList.contains('search-open')||
    !!document.querySelector('.pref-overlay.show')||
    document.body.style.overflow==='hidden'; }
  function step(){
    var cur=window.scrollY, diff=target-cur;
    if(Math.abs(diff)<0.6){ window.scrollTo(0,target); target=null; raf=null; return; }
    window.scrollTo(0,cur+diff*0.085);
    raf=requestAnimationFrame(step);
  }
  window.addEventListener('wheel',function(e){
    if(e.ctrlKey||locked()) return;
    if(e.target.closest&&e.target.closest('.menu,.search-sheet,.pref-overlay,textarea,select')) return;
    var d=e.deltaY;
    if(e.deltaMode===1) d*=33; else if(e.deltaMode===2) d*=window.innerHeight;
    if(!d) return;
    e.preventDefault();
    if(target===null) target=window.scrollY;
    target=Math.max(0,Math.min(maxY(),target+d*1.05));
    if(!raf) raf=requestAnimationFrame(step);
  },{passive:false});
  // keyboard / scrollbar / anchor se scroll ho to nishana bhool jao
  window.addEventListener('keydown',function(){ target=null; if(raf){cancelAnimationFrame(raf);raf=null;} });
  window.addEventListener('mousedown',function(e){
    if(e.clientX>=document.documentElement.clientWidth-18){ target=null; if(raf){cancelAnimationFrame(raf);raf=null;} }
  });
})();

// v115: page-type classes for thematic/text/FAQ styling + FAQ accordion.
// No text, links or structure changed; classes only.
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  var themes={'healthcare.html':'pg-theme-healthcare','rural-livelihoods.html':'pg-theme-rural','education.html':'pg-theme-education','water-sanitation-hygiene.html':'pg-theme-water','safeguarding-planet.html':'pg-theme-planet'};
  if(themes[page]) document.body.classList.add(themes[page]);
  if(['privacy.html','terms.html','legal.html','caution.html'].indexOf(page)>-1) document.body.classList.add('pg-text');
  if(page==='faqs.html'){
    document.body.classList.add('pg-faq');
    document.querySelectorAll('.pg-stack>.rv').forEach(function(item){
      item.setAttribute('tabindex','0'); item.setAttribute('role','button');
      item.setAttribute('aria-expanded','false');
      function toggle(){
        var open=item.classList.toggle('faq-open');
        item.setAttribute('aria-expanded',open?'true':'false');
      }
      item.addEventListener('click',toggle);
      item.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toggle(); }
      });
    });
  }
})();
