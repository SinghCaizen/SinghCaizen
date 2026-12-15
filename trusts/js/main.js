// Singh Caizen Trusts — main.js
// Preloader
(function(){
  var t0=Date.now();
  function hide(){ var p=document.getElementById('preloader'); if(p) p.classList.add('hide'); setTimeout(function(){ document.documentElement.classList.add('hdr-ready'); }, 350); }
  addEventListener('load',function(){ setTimeout(hide, Math.max(0, 950-(Date.now()-t0))); });
  setTimeout(hide, 3800);
})();
// Header state
(function(){
  var h=document.querySelector('header'); if(!h) return;
  function on(){ h.classList.toggle('scrolled', scrollY>30); }
  addEventListener('scroll', on, {passive:true}); on();
})();
// Mobile menu (accessible: aria-expanded state, Escape to close, scroll lock via CSS,
// closed menu is inert so its links cannot take keyboard focus)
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
// Reveal on scroll
(function(){
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }); }, {threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
})();
// Image fallback: any remote photo that fails becomes a branded placeholder
(function(){
  var PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#7e1a20"/><rect x="26" y="26" width="1148" height="748" fill="none" stroke="#c9a227" stroke-width="2"/><text x="600" y="376" font-family="Georgia,serif" font-size="50" fill="#f3eedd" text-anchor="middle" letter-spacing="5">SINGH CAIZEN TRUSTS</text><text x="600" y="438" font-family="Georgia,serif" font-size="26" fill="#c9a227" text-anchor="middle" letter-spacing="9">IMAGE TO BE ANNOUNCED</text></svg>');
  function swap(im){ if(im.getAttribute('data-ph')) return; im.setAttribute('data-ph','1'); im.src=PH; }
  function scan(){ document.querySelectorAll('img').forEach(function(im){ var s=im.getAttribute('src')||''; if(s.indexOf('http')!==0) return; if(im.complete && im.naturalWidth===0) swap(im); else im.addEventListener('error', function(){ swap(im); }); }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  addEventListener('load', scan);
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
// Year
(function(){ var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear(); })();

// Back-to-top
(function(){
  var top=document.querySelector('.backtop');
  function on(){
    var y=window.scrollY||0;
    if(top) top.classList.toggle('show', y>600);
  }
  addEventListener('scroll', on, {passive:true}); on();
  if(top) top.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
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

// Hero film slider: slow-motion crossfade between films, photo stays as fallback
(function(){
  var vids=Array.prototype.slice.call(document.querySelectorAll('.hero .bg video.hv'));
  if(!vids.length) return;
  var dots=Array.prototype.slice.call(document.querySelectorAll('.hdot'));
  var reduced=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dead=[], cur=-1, timer=null;
  vids.forEach(function(v,i){
    v.playbackRate=0.55;
    v.addEventListener('error', function(){ if(dead.indexOf(i)<0) dead.push(i); if(i===cur) next(); });
  });
  function alive(i){ return dead.indexOf(i)<0; }
  function tryPlay(v){
    v.muted=true; v.playbackRate=0.55;
    var p=v.play(); if(p && p.catch) p.catch(function(){ armRetry(); });
  }
  var retryArmed=false;
  function armRetry(){
    if(retryArmed) return; retryArmed=true;
    document.addEventListener('pointerdown', function(){ retryArmed=false; if(cur>=0) tryPlay(vids[cur]); }, {once:true});
    document.addEventListener('keydown', function(){ retryArmed=false; if(cur>=0) tryPlay(vids[cur]); }, {once:true});
  }
  function show(i){
    if(!alive(i)) return;
    var v=vids[i];
    if(!v.getAttribute('src') && v.dataset.src){ v.src=v.dataset.src; v.load(); }
    tryPlay(v);
    vids.forEach(function(o,j){ o.classList.toggle('on', j===i); if(j!==i && !o.paused) o.pause(); });
    dots.forEach(function(d,j){ d.classList.toggle('on', j===i); if(j===i) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); });
    cur=i;
    clearTimeout(timer);
    timer=setTimeout(next, 9000);
    // preload the following film quietly
    var n=(i+1)%vids.length, nv=vids[n];
    if(alive(n) && !nv.getAttribute('src') && nv.dataset.src){ nv.src=nv.dataset.src; nv.load(); }
  }
  function next(){
    if(dead.length>=vids.length) return;
    var n=cur;
    do{ n=(n+1)%vids.length; }while(!alive(n) && n!==cur);
    if(alive(n)) show(n);
  }
  dots.forEach(function(d,i){ d.addEventListener('click', function(){ if(alive(i)){ clearTimeout(timer); show(i); } }); });
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ vids.forEach(function(v){ if(!v.paused) v.pause(); }); clearTimeout(timer); }
    else if(cur>=0 && !reduced){ show(cur); }
  });
  show(0);
})();
