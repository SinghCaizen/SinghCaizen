// Singh Caizen Trusts — new design JS (2026-12-24). Calm motion only.
// Smart header: slides up out of view on scroll down, returns on
// scroll up, always visible at top. Never hides while the phone menu
// or cookie preferences are open.
(function(){
  var h=document.querySelector('header'); if(!h) return;
  var lastY=window.scrollY||0, ticking=false;
  function locked(){
    return document.body.classList.contains('menu-open') ||
      !!document.querySelector('.pref-overlay.show');
  }
  function update(){
    ticking=false;
    var y=Math.max(window.scrollY||0,0), dy=y-lastY;
    h.classList.toggle('scrolled', y>10);
    if(y<=120 || locked()) h.classList.remove('hdr-hidden');
    else if(dy>6) h.classList.add('hdr-hidden');
    else if(dy<-6) h.classList.remove('hdr-hidden');
    if(Math.abs(dy)>6 || y<=120) lastY=y;
  }
  addEventListener('scroll', function(){
    if(!ticking){ ticking=true; requestAnimationFrame(update); }
  }, {passive:true});
  h.addEventListener('focusin', function(){ h.classList.remove('hdr-hidden'); });
  update();
})();
// Mobile menu
(function(){
  var b=document.querySelector('.burger'); if(!b) return;
  var nav=document.querySelector('.mnav');
  function set(open){
    document.body.classList.toggle('menu-open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if(nav && 'inert' in nav) nav.inert = !open;
  }
  if(nav && 'inert' in nav) nav.inert = true;
  b.addEventListener('click', function(){ set(!document.body.classList.contains('menu-open')); });
  document.querySelectorAll('.mnav a').forEach(function(a){ a.addEventListener('click', function(){ set(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape' && document.body.classList.contains('menu-open')){ set(false); b.focus(); } });
  addEventListener('resize', function(){ if(innerWidth>1020 && document.body.classList.contains('menu-open')) set(false); });
})();
// Reveal on scroll — short fade-up
(function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){ el.classList.add('on'); }); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }); }, {threshold:0, rootMargin:'0px 0px 12% 0px'});
  els.forEach(function(el){ io.observe(el); });
  // Safety: anything already in/near view is shown even if IO is slow.
  setTimeout(function(){ els.forEach(function(el){ var r=el.getBoundingClientRect(); if(r.top<innerHeight*1.15) el.classList.add('on'); }); }, 900);
})();
// Image fallback: failed remote photo becomes a branded placeholder
(function(){
  var PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#4d0f14"/><rect x="26" y="26" width="1148" height="748" fill="none" stroke="#b98c22" stroke-width="2"/><text x="600" y="386" font-family="Georgia,serif" font-size="46" fill="#f3ecd9" text-anchor="middle" letter-spacing="5">SINGH CAIZEN TRUSTS</text><text x="600" y="442" font-family="Georgia,serif" font-size="24" fill="#b98c22" text-anchor="middle" letter-spacing="9">IMAGE TO BE ANNOUNCED</text></svg>');
  function swap(im){ if(im.getAttribute('data-ph')) return; im.setAttribute('data-ph','1'); im.classList.add('on'); im.src=PH; }
  function scan(){ document.querySelectorAll('img').forEach(function(im){ var s=im.getAttribute('src')||''; if(s.indexOf('http')!==0) return; if(im.complete && im.naturalWidth===0) swap(im); else im.addEventListener('error', function(){ swap(im); }); }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  addEventListener('load', scan);
})();
// Hero films — slow crossfade, dots to switch, pauses when tab hidden
(function(){
  var vids=Array.prototype.slice.call(document.querySelectorAll('.hero .bg video.hv'));
  var img=document.querySelector('.hero .bg img');
  if(!vids.length){ if(img) img.classList.add('on'); return; }
  var dots=Array.prototype.slice.call(document.querySelectorAll('.hdot'));
  var reduced=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dead=[], cur=-1, timer=null;
  if(img) img.classList.add('on');
  vids.forEach(function(v,i){ v.playbackRate=0.55; v.addEventListener('error', function(){ if(dead.indexOf(i)<0) dead.push(i); if(i===cur) next(); }); });
  function alive(i){ return dead.indexOf(i)<0; }
  function tryPlay(v){ v.muted=true; v.playbackRate=0.55; var p=v.play(); if(p && p.catch) p.catch(function(){}); }
  function show(i){
    if(!alive(i)) return;
    var v=vids[i];
    if(!v.getAttribute('src') && v.dataset.src){ v.src=v.dataset.src; v.load(); }
    tryPlay(v);
    vids.forEach(function(o,j){ o.classList.toggle('on', j===i); if(j!==i && !o.paused) o.pause(); });
    if(img) img.classList.remove('on');
    dots.forEach(function(d,j){ d.classList.toggle('on', j===i); if(j===i) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); });
    cur=i; clearTimeout(timer); timer=setTimeout(next, 9000);
    var n=(i+1)%vids.length, nv=vids[n];
    if(alive(n) && !nv.getAttribute('src') && nv.dataset.src){ nv.src=nv.dataset.src; nv.load(); }
  }
  function next(){ if(dead.length>=vids.length) return; var n=cur; do{ n=(n+1)%vids.length; }while(!alive(n) && n!==cur); if(alive(n)) show(n); }
  dots.forEach(function(d,i){ d.addEventListener('click', function(){ if(alive(i)){ clearTimeout(timer); show(i); } }); });
  var prev=document.querySelector('.hero-chev.prev'), nxt=document.querySelector('.hero-chev.next');
  if(prev) prev.addEventListener('click', function(){ if(dead.length>=vids.length) return; var n=cur; do{ n=(n-1+vids.length)%vids.length; }while(!alive(n) && n!==cur); if(alive(n)){ clearTimeout(timer); show(n); } });
  if(nxt) nxt.addEventListener('click', function(){ clearTimeout(timer); next(); });
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ vids.forEach(function(v){ if(!v.paused) v.pause(); }); clearTimeout(timer); }
    else if(cur>=0 && !reduced){ show(cur); }
  });
  if(reduced){ if(img) img.classList.add('on'); return; }
  show(0);
})();
// Year + back to top
(function(){ var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear(); })();
(function(){
  var top=document.querySelector('.backtop'); if(!top) return;
  function on(){ top.classList.toggle('show', (window.scrollY||0)>600); }
  addEventListener('scroll', on, {passive:true}); on();
  top.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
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
    if(!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !msg){ st.className='fstatus err'; st.style.display='block'; st.textContent='Please fill your name, a valid email and your message.'; return; }
    if(window.__scFormsAllowed && !window.__scFormsAllowed()){ st.className='fstatus err'; st.style.display='block'; st.textContent='Forms are off in your cookie settings. Turn on Forms in Cookie Preferences (cookie icon at the bottom), or write to us directly by email.'; if(window.__openPrefs)window.__openPrefs(); return; }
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
    if(window.__scFormsAllowed && !window.__scFormsAllowed()){ st.textContent='Forms are off in your cookie settings — turn on Forms in Cookie Preferences (cookie icon at the bottom) to subscribe.'; if(window.__openPrefs)window.__openPrefs(); return; }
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
  pov.innerHTML='<div class="pref-modal" role="dialog" aria-modal="true"><div class="pref-head"><h2>Your Cookie Preferences</h2><button type="button" class="pref-x" aria-label="Close">×</button></div><p class="pref-intro">This website stores only what it needs: your theme and the choices you save here. There are no advertising or tracking cookies. The one choice below controls the services behind our forms, and it takes effect immediately. Details are in our <a href="../privacy.html#cookies" style="color:#7e1a20;font-weight:600">Privacy Policy</a>.</p><div class="pref-grid"><div class="pref-cats"></div><div class="pref-pane"></div></div><p class="pref-status" aria-live="polite"></p><div class="pref-foot"><button type="button" class="cookie-pref-reset pref-reset">Reset my choice</button><span class="pref-foot-btns"><button type="button" class="cookie-no pref-reject">Reject All</button><button type="button" class="cookie-no pref-save">Save My Preferences</button><button type="button" class="cookie-ok-btn pref-all">Accept All</button></span></div></div>';
  document.body.appendChild(pov);
  var catsEl=pov.querySelector('.pref-cats'), paneEl=pov.querySelector('.pref-pane'), curCat='essential';
  function renderCats(){ catsEl.innerHTML=''; CATS.forEach(function(ct){ var b=document.createElement('button'); b.type='button'; b.className='pref-cat'+(ct.id===curCat?' sel':'')+(prefs[ct.id]?' on':''); b.innerHTML='<span class="tick">✓</span>'+ct.name; b.addEventListener('click',function(){ curCat=ct.id; renderCats(); renderPane(); }); catsEl.appendChild(b); }); }
  function renderPane(){ var ct=null; CATS.forEach(function(x){ if(x.id===curCat)ct=x; }); if(!ct)return;
    var prov=ct.providers.map(function(p){ return '<details class="pref-prov"><summary>'+p.n+'</summary><p>'+p.d+'</p>'+(p.l?'<a href="'+p.l+'" target="_blank" rel="noopener">'+p.l+'</a>':'')+'</details>'; }).join('');
    paneEl.innerHTML='<div class="pref-pane-top"><h3>'+ct.name+'</h3><span class="pref-always">'+(ct.always?'Always active':'')+'<label class="switch"><input type="checkbox" '+(prefs[ct.id]?'checked':'')+(ct.always?' disabled':'')+'><span class="track"></span></label></span></div><p>'+ct.desc+'</p>'+(ct.providers.length?'<p style="font-weight:700;letter-spacing:.03em">SERVICES</p>'+prov:'');
    var tog=paneEl.querySelector('.switch input'); if(tog&&!ct.always){ tog.addEventListener('change',function(){ prefs[ct.id]=tog.checked; renderCats(); }); } }
  function openPrefs(){ renderCats(); renderPane(); pov.classList.add('show'); document.body.style.overflow='hidden'; }
  window.__openPrefs=openPrefs;
  window.__scFormsAllowed=function(){ try{ var p=JSON.parse(localStorage.getItem('sc-cookie-prefs')||'null'); return !!(p&&p.performance===true); }catch(e){ return false; } };
  function closePrefs(){ pov.classList.remove('show'); document.body.style.overflow=''; if(bar)bar.classList.remove('bar-hide'); }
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
  var COOKIE_SVG='<svg viewBox="0 0 48 48" aria-hidden="true"><defs><mask id="ck-bite-t"><rect width="48" height="48" fill="#fff"/><circle cx="40" cy="9" r="9" fill="#000"/><circle cx="33" cy="5" r="6" fill="#000"/></mask></defs><g mask="url(#ck-bite-t)"><circle cx="23" cy="25" r="18" fill="#7e1a20"/><circle cx="16" cy="19" r="2.6" fill="#f3ecd9"/><circle cx="27" cy="15" r="2.2" fill="#f3ecd9"/><circle cx="31" cy="27" r="2.8" fill="#f3ecd9"/><circle cx="19" cy="31" r="2.4" fill="#f3ecd9"/><circle cx="24" cy="23" r="1.9" fill="#f3ecd9"/><circle cx="13" cy="27" r="1.7" fill="#f3ecd9"/></g></svg>';
  var ckIcon=document.createElement('button');
  ckIcon.type='button'; ckIcon.className='cookie-fab'; ckIcon.title='Cookie Preferences';
  ckIcon.setAttribute('aria-label','Cookie Preferences'); ckIcon.innerHTML=COOKIE_SVG;
  ckIcon.addEventListener('click',function(){ openPrefs(); if(bar)bar.classList.add('bar-hide'); });
  document.body.appendChild(ckIcon);
  var ckForce=location.search.indexOf('ckbar')>-1;
  try{ if(ckForce||!localStorage.getItem('sc-cookie-choice')){
    bar=document.createElement('div'); bar.className='cookie-bar'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-label','Cookie notice');
    bar.innerHTML='<div class="cookie-art" aria-hidden="true"><svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="38" r="19"/><circle cx="23" cy="32" r="1.7" fill="currentColor" stroke="none"/><circle cx="35" cy="29" r="1.7" fill="currentColor" stroke="none"/><circle cx="38" cy="43" r="1.7" fill="currentColor" stroke="none"/><circle cx="25" cy="47" r="1.7" fill="currentColor" stroke="none"/><path d="M24 38h.01M33 38h.01"/><path d="M25 43c2 2 6 2 8 0"/><circle cx="63" cy="26" r="15"/><circle cx="57" cy="21" r="1.5" fill="currentColor" stroke="none"/><circle cx="68" cy="19" r="1.5" fill="currentColor" stroke="none"/><circle cx="70" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="59" cy="33" r="1.5" fill="currentColor" stroke="none"/><circle cx="80" cy="46" r="11"/><circle cx="76" cy="42" r="1.3" fill="currentColor" stroke="none"/><circle cx="84" cy="45" r="1.3" fill="currentColor" stroke="none"/><circle cx="78" cy="51" r="1.3" fill="currentColor" stroke="none"/></svg></div><div class="cookie-txt"><p><b>We use cookies</b>to give you a better experience. We store only your theme and the cookie choice you make here — no advertising or tracking cookies. By using our website you agree to <a class="cookie-pol" href="../privacy.html#cookies">our policies</a>.</p><button type="button" class="cookie-pref-btn cookie-pref"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><circle cx="5" cy="12" r="2.2" fill="#fff"/><circle cx="12" cy="9" r="2.2" fill="#fff"/><circle cx="19" cy="15" r="2.2" fill="#fff"/></svg>Cookie settings</button></div><div class="cookie-btns"><button type="button" class="cookie-ok-btn cookie-ok">Accept all</button><button type="button" class="cookie-no cookie-rej">Reject</button></div>';
    document.body.appendChild(bar);
    setTimeout(function(){ if(bar)bar.classList.add('show'); },900);
    bar.querySelector('.cookie-ok').addEventListener('click',function(){ CATS.forEach(function(ct){ prefs[ct.id]=true; }); savePrefs('accepted'); hideBar(); });
    bar.querySelector('.cookie-rej').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); hideBar(); });
    bar.querySelector('.cookie-pref').addEventListener('click',function(){ openPrefs(); if(bar)bar.classList.add('bar-hide'); });
  } }catch(e){}
})();

// Fact numbers count up once when seen (calm, 1.1s ease-out)
(function(){
  var els=document.querySelectorAll('.fact b');
  if(!els.length || !('IntersectionObserver' in window)) return;
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){
    if(!e.isIntersecting) return; io.unobserve(e.target);
    var el=e.target, n=parseInt(el.textContent,10);
    if(isNaN(n) || String(n)!==el.textContent.trim()) return;
    var t0=null;
    function step(t){ if(!t0) t0=t; var p=Math.min((t-t0)/1100,1); el.textContent=Math.round(n*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }); }, {threshold:.4});
  els.forEach(function(el){ io.observe(el); });
})();
