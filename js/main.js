// SINGH CAIZEN — main.js (V4)
// SINGH CAIZEN — main.js
const header=document.querySelector('header');
addEventListener('scroll',()=>{header.classList.toggle('scrolled',scrollY>40);},{passive:true});
// Theme toggle (dark / light, remembered)
const tBtn=document.querySelector('.theme-toggle');
if(tBtn)tBtn.addEventListener('click',()=>{const root=document.documentElement;const cur=root.getAttribute('data-theme')==='light'?'dark':'light';root.classList.add('theme-anim');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.setAttribute('data-theme',cur);try{localStorage.setItem('sc-theme',cur)}catch(e){}setTimeout(()=>root.classList.remove('theme-anim'),1150);}));});
// Mobile menu
const btn=document.querySelector('.menu-btn'),nav=document.querySelector('nav.main');
if(btn&&nav){
 const ov=document.createElement('div');ov.className='nav-overlay';document.body.appendChild(ov);
 const setMenu=open=>{nav.classList.toggle('open',open);ov.classList.toggle('show',open);btn.innerHTML=open?'&times;':'&#9776;';document.body.style.overflow=open?'hidden':'';if(open){nav.scrollTop=0;nav.querySelectorAll('.has-drop.expanded').forEach(d=>d.classList.remove('expanded'))}};
 btn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
 ov.addEventListener('click',()=>setMenu(false));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
   const drop=a.parentElement;
   if(innerWidth<=1020&&drop.classList.contains('has-drop')){e.preventDefault();const was=drop.classList.contains('expanded');nav.querySelectorAll('.has-drop.expanded').forEach(d=>d.classList.remove('expanded'));if(!was)drop.classList.add('expanded');}
   else if(innerWidth<=1020){setMenu(false)}
 }));
}
// Preloader
const hidePre=()=>{const p=document.getElementById('preloader');if(p)p.classList.add('hide')};addEventListener('DOMContentLoaded',()=>setTimeout(hidePre,350));addEventListener('load',hidePre);setTimeout(hidePre,1600);
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-zoom,.img-reveal,.timeline').forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll('.reveal:not(.visible),.reveal-left:not(.visible),.reveal-right:not(.visible),.reveal-zoom:not(.visible)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('visible')}),1400);
// Counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const end=+e.target.dataset.count,t0=performance.now();
 (function tick(t){const p=Math.min((t-t0)/1600,1);e.target.textContent=Math.floor(end*(1-Math.pow(1-p,3))).toLocaleString('en-IN');if(p<1)requestAnimationFrame(tick)})(t0)}),{threshold:.35});
document.querySelectorAll('[data-count]').forEach(el=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)el.textContent='0';cio.observe(el)});
// Hero slider: 3 slides, ~6s auto-advance, crossfade + Ken Burns, staggered panel text,
// numbered list with thumbnails, progress bar on the active slide, Pause/Play.
(function(){
 const hero=document.querySelector('.hero:not(.old-hero)'),slides=hero?hero.querySelectorAll('.hero-slide'):[];
 if(!hero||!slides.length)return;
 const panels=hero.querySelectorAll('.hero-panel'),items=hero.querySelectorAll('.hero-item'),
       pauseBtn=hero.querySelector('.hero-pause'),
       reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,
       DUR=6000;
 let cur=0,timer=null,remaining=DUR,startedAt=0,userPaused=false,inView=true;
 function progressRun(){
   items.forEach(function(it,i){
     const bar=it.querySelector('.hi-progress i'); if(!bar)return;
     bar.classList.remove('run'); bar.style.animationDuration='';
     if(i===cur&&!reduced){ void bar.offsetWidth; bar.style.animationDuration=DUR+'ms'; bar.classList.add('run'); }
   });
 }
 function show(i){
   slides[cur].classList.remove('active');
   if(panels[cur])panels[cur].classList.remove('active');
   if(items[cur])items[cur].classList.remove('active');
   cur=(i+slides.length)%slides.length;
   slides[cur].classList.add('active');
   if(panels[cur])panels[cur].classList.add('active');
   if(items[cur])items[cur].classList.add('active');
   remaining=DUR; progressRun(); schedule();
 }
 function schedule(){
   clearTimeout(timer); timer=null;
   if(reduced||userPaused||!inView||document.hidden)return;
   startedAt=Date.now();
   timer=setTimeout(function(){show(cur+1);},remaining);
 }
 function setPaused(p){
   userPaused=p;
   hero.classList.toggle('paused',p);
   if(pauseBtn){pauseBtn.setAttribute('aria-pressed',p?'true':'false');pauseBtn.setAttribute('aria-label',p?'Play slider':'Pause slider');}
   if(p){ if(timer){remaining=Math.max(0,remaining-(Date.now()-startedAt));} clearTimeout(timer); timer=null; }
   else schedule();
 }
 items.forEach(function(it,i){it.addEventListener('click',function(){show(i);});});
 if(pauseBtn)pauseBtn.addEventListener('click',function(){setPaused(!userPaused);});
 document.addEventListener('visibilitychange',function(){
   if(document.hidden){ if(timer){remaining=Math.max(0,remaining-(Date.now()-startedAt));} clearTimeout(timer); timer=null; }
   else schedule();
 });
 if('IntersectionObserver' in window){
   new IntersectionObserver(function(es){es.forEach(function(e){inView=e.isIntersecting;if(inView)schedule();else{clearTimeout(timer);timer=null;}});},{threshold:.25}).observe(hero);
 }
 progressRun(); schedule();
})();
// Search overlay
const SITES=[['Home','index.html','Singh Caizen — early stage, based in India'],['About Singh Caizen','about.html','Our story, vision, mission & values'],['Businesses','businesses.html','Four divisions are planned. Coming soon'],['Leadership','leadership.html','Founder & leadership'],['Newsroom','news.html','News, stories & updates'],['Careers','careers.html','No open positions right now'],['Worldwide','worldwide.html','Based in India'],['Privacy Policy','privacy.html','How Singh Caizen handles your information','privacy policy data protection cookies information rights'],
['Contact Us','contact.html','Enquiries and email']];
// Full-site content index: everything on the website can be found from search
const INDEX=[
['Home','index.html','Singh Caizen — early stage, based in India','home main start singh caizen website'],
['About Singh Caizen','about.html','Our story, vision, mission & values','about story vision mission values journey beginning profile'],
['Businesses','businesses.html','Four divisions are planned. Coming soon','business businesses companies divisions verticals sectors work'],
['Divisions 01–04 — To be announced','businesses.html#divisions','Four divisions are planned. Coming soon','division 01 02 03 04 to be announced planned divisions'],
['Early stage','index.html#road-ahead','Singh Caizen is at an early stage and based in India','early stage plans'],
['Leadership','leadership.html','Saurabh Singh, Founder and Owner. Shivam Singh, Co-Founder','leadership founder co-founder people'],
['Saurabh Singh — Founder & Owner','saurabh-singh.html','Profile of the Founder and Owner','saurabh singh founder owner malik chairman profile biography who'],
['Shivam Singh — Co-Founder','leadership.html','Co-Founder of Singh Caizen','shivam singh co-founder co founder'],
['Newsroom','news.html','News and updates','news press media stories updates khabar samachar'],
['Careers','careers.html','No open positions right now','careers jobs news'],
['Businesses','news.html#story-quality','To be announced','businesses planned divisions news'],
['Press Release','news.html#story-press-release','To be announced. No press release has been issued yet','press release announcement news'],
['Based in India','news.html#story-india','Singh Caizen is based in India','india based home news'],
['Careers','careers.html','No open positions right now','careers jobs naukri vacancy open positions faq'],
['Worldwide','worldwide.html','Based in India','worldwide india location'],
['Contact Us','contact.html','Enquiries, email & the contact form','contact email enquiry form mail info'],
['Newsletter','index.html','Subscribe in the footer for updates','newsletter subscribe updates email list follow'],
['Terms of Use','terms.html','Terms of use of this website','terms use legal conditions'],
['Our Story','our-story.html','Early stage, built in stages','our story approach early stage kahani'],
['Values & Purpose','values-and-purpose.html','Discipline, trust, quality, ownership','values purpose discipline trust quality respect'],
['Who We Are','who-we-are.html','Early stage, based in India','who we are founder owned india profile'],
['Vision & Mission','vision-and-mission.html','Vision and mission in one plain line each','vision mission purpose aim'],
['Our Journey','our-journey.html','Foundation, website launched 2026','journey foundation history timeline 2026'],
['Division 01','division-01.html','To be announced','division 01 planned business'],
['Division 02','division-02.html','To be announced','division 02 planned business'],
['Division 03','division-03.html','To be announced','division 03 planned business'],
['Division 04','division-04.html','To be announced','division 04 planned business'],
['Business Enquiries','business-enquiries.html','Write to info@singhcaizen.com','business enquiry enquiries partnership contact'],
['Sitemap','sitemap.html','All pages of this website','sitemap pages list']
];
const ov=document.querySelector('.search-overlay'),sIn=document.querySelector('.search-overlay input'),sRes=document.querySelector('.search-results');
function sNorm(s){return (s||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
function sScore(e,q,toks){var t=sNorm(e[0]),k=sNorm(e[3]),b=sNorm(e[2]),sc=0;
 toks.forEach(function(w){if(!w)return;if(t.split(' ').indexOf(w)>-1)sc+=6;else if(t.indexOf(w)>-1)sc+=3;if(k.split(' ').indexOf(w)>-1)sc+=4;else if(k.indexOf(w)>-1)sc+=2;if(b.indexOf(w)>-1)sc+=1;});
 if(q.length>3&&(t.indexOf(q)>-1||k.indexOf(q)>-1))sc+=6;return sc}
function renderSearch(q){if(!sRes)return;q=(q||'').trim();
 if(!q){sRes.innerHTML=SITES.map(s=>`<a href="${s[1]}"><span>${s[0]}</span><small>${s[2]}</small></a>`).join('');return}
 var nq=sNorm(q),toks=nq.split(' ').filter(Boolean);
 var hits=INDEX.map((e,i)=>[sScore(e,nq,toks),i,e]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,8);
 if(hits.length){sRes.innerHTML=hits.map(x=>`<a href="${x[2][1]}"><span>${x[2][0]}</span><small>${x[2][2]}</small></a>`).join('');return}
 sRes.innerHTML='<div class="search-none"><p class="sn-title">No match for &ldquo;'+q.replace(/</g,'&lt;')+'&rdquo; yet</p>'
 +'<p class="sn-sub">It may not be on the website yet. These pages may help:</p>'
 +'<div class="sn-links"><a href="businesses.html">Our Businesses</a><a href="careers.html">Careers</a><a href="news.html">Newsroom</a><a href="contact.html">Contact Us</a></div>'
+'</div>'}
if(ov){document.querySelectorAll('[data-open-search]').forEach(b=>b.addEventListener('click',()=>{ov.classList.add('open');renderSearch('');setTimeout(()=>sIn&&sIn.focus(),80)}));
if(sIn){sIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const first=sRes?sRes.querySelector('a:not([hidden])'):null;if(first)location.href=first.getAttribute('href');}});}
const sc=document.querySelector('.search-close');if(sc)sc.addEventListener('click',()=>ov.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('open')});
if(sIn)sIn.addEventListener('input',()=>renderSearch(sIn.value));
}
// Story rail arrows
document.querySelectorAll('.rail-nav button').forEach(b=>b.addEventListener('click',()=>{
 const sec=b.closest('section'),rail=sec?sec.querySelector('.rail'):document.querySelector('.rail');
 const btns=b.parentElement?[].slice.call(b.parentElement.querySelectorAll('button')):[];
 if(rail)rail.scrollBy({left:(btns.indexOf(b)?1:-1)*400,behavior:'smooth'})}));
// Smart header: desktop header stays visible on normal scroll (LILA 2026-12-31);
// mobile keeps hide-on-scroll-down. adapt() colours it to the section behind.
(function(){
 const hdr=document.querySelector('header'); if(!hdr)return;
 let lastY=scrollY, ticking=false;
 function adapt(){
   let dark=null;
   try{
     const els=document.elementsFromPoint(Math.min(innerWidth*0.5,600), 30);
     for(const el of els){
       if(hdr.contains(el)||el===hdr) continue;
       const sec=el.closest('section,footer'); if(!sec) continue;
       if(sec.matches('.hero,.big-hero,.chero,.lead-hero,.world-hero,.parallax-band,footer')){dark=true;break}
       const bg=getComputedStyle(sec).backgroundColor;
       const m=bg.match(/[\d.]+/g);
       if(!m) continue;
       if(m.length>3 && +m[3]===0) continue;
       const r=+m[0],g=+m[1],b=+m[2];
       dark=(0.2126*r+0.7152*g+0.0722*b)<140; break;
     }
   }catch(e){}
   if(dark===null) dark=document.documentElement.getAttribute('data-theme')!=='light';
   hdr.classList.toggle('hdr-dark',dark);
   hdr.classList.toggle('hdr-light',!dark);
 }
 function onScroll(){
   const y=scrollY;
   if(innerWidth>1020){
     /* Desktop: normal scroll never hides the header. Only the
        full-screen glide (glideTo/go) fades it via .hdr-hide. */
   }else{
     if(y>340 && y>lastY+4 && !document.querySelector('nav.main.open')) hdr.classList.add('hdr-hide');
     else if(y<lastY-4 || y<=340) hdr.classList.remove('hdr-hide');
   }
   lastY=y;
   if(!ticking){ticking=true;requestAnimationFrame(()=>{adapt();ticking=false})}
 }
 addEventListener('scroll',onScroll,{passive:true});
 addEventListener('resize',adapt);
 const mb=document.querySelector('.menu-btn'); if(mb)mb.addEventListener('click',()=>hdr.classList.remove('hdr-hide'));
 const tt=document.querySelector('.theme-toggle'); if(tt)tt.addEventListener('click',()=>setTimeout(adapt,60));
 adapt();
})();

// Contact form — every field except the mobile number is required (*). Messages are delivered to the owner's
// inbox via Web3Forms (free). Paste the access key between the quotes to go live;
// until then the form politely reports that the service is being connected.
// Accordions (board committees, careers FAQ)
document.querySelectorAll('.faq-body,.comm-body').forEach(function(body){ if(!body.querySelector(':scope > .acc-in')){ var w=document.createElement('div'); w.className='acc-in'; while(body.firstChild)w.appendChild(body.firstChild); body.appendChild(w); } });
document.querySelectorAll('.comm-head,.faq-head').forEach(function(b){ b.addEventListener('click',function(){
  var item=b.parentElement, opening=!item.classList.contains('open');
  if(opening&&item.parentElement){ item.parentElement.querySelectorAll(':scope > .open').forEach(function(o){ if(o!==item)o.classList.remove('open'); }); }
  item.classList.toggle('open',opening);
}); });

const WEB3FORMS_KEY = '94e01d94-8fae-4cdc-b9b9-716cf169d7dc';
(function(){
 const form=document.getElementById('contactForm'); if(!form) return;
 const status=document.getElementById('cfStatus'), btn=document.getElementById('cfSubmit');
 function setStatus(m,k){ status.textContent=m; status.className='otp-status '+(k||''); }
 form.addEventListener('submit', async e=>{ e.preventDefault();
   const name=document.getElementById('cfName').value.trim();
   const email=document.getElementById('cfEmail').value.trim();
   const phone=document.getElementById('cfPhone').value.trim();
   const subject=document.getElementById('cfSubject').value.trim();
   const message=document.getElementById('cfMessage').value.trim();
   if(!name||!email||!subject||!message){ setStatus('Please fill all the required fields (marked *).','err'); return; }
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ setStatus('Please enter a valid email address.','err'); document.getElementById('cfEmail').focus(); return; }
   const digits=phone.replace(/\D/g,''); const cc=(window.__scCountry?window.__scCountry():{name:'India',dial:'91',len:10});
   if(phone && (digits.length<5||digits.length>15)){ setStatus('Please enter a valid mobile number (up to 15 digits).','err'); document.getElementById('cfPhone').focus(); return; }
   if(window.__scFormsAllowed&&!window.__scFormsAllowed()){ setStatus('Forms are off in your cookie settings. Turn on Forms in Cookie Preferences (cookie icon at the bottom, or footer), or email us directly.','err'); if(window.__openPrefs)window.__openPrefs(); return; }
   if(!WEB3FORMS_KEY){ setStatus('The message service is being connected. Please try again shortly.','err'); return; }
   var hp=document.getElementById('cfWebsite'); if(hp&&hp.value){ setStatus('\u2713 Thank you, '+name.split(' ')[0]+'. Your message has been sent \u2014 we will get back to you shortly.','ok'); form.reset(); return; }
   btn.disabled=true; btn.textContent='Sending...';
   try{
     const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:WEB3FORMS_KEY, subject:'New enquiry from the Singh Caizen website: '+subject, from_name:'Singh Caizen Website', name:name, email:email, phone:digits?('+'+cc.dial+' '+digits):'', phone_country:cc.name, message:message})});
     const data=await r.json();
     if(data && data.success){ setStatus('\u2713 Thank you, '+name.split(' ')[0]+'. Your message has been sent — we will get back to you shortly.','ok'); form.reset(); if(window.__scResetCountry)window.__scResetCountry(); }
     else setStatus('Could not send your message. Please try again.','err');
   }catch(err){ setStatus('Could not send your message. Please check your connection and try again.','err'); }
   btn.disabled=false; btn.textContent='Send Message';
 });
})();


// ===== Contact form: country-code selector =====
const CC_DATA=("India|91|10;United States|1|10;Canada|1|10;United Kingdom|44|10;United Arab Emirates|971|9;Australia|61|9;Singapore|65|8;Saudi Arabia|966|9;Qatar|974|8;Kuwait|965|8;Oman|968|8;Bahrain|973|8;Germany|49|;France|33|9;Netherlands|31|9;Switzerland|41|9;Spain|34|9;Italy|39|;Portugal|351|9;Ireland|353|;Belgium|32|9;Austria|43|;Sweden|46|9;Norway|47|8;Denmark|45|8;Finland|358|;Poland|48|9;Greece|30|10;Turkey|90|10;Russia|7|10;Ukraine|380|9;Israel|972|9;Egypt|20|10;South Africa|27|9;Nigeria|234|10;Kenya|254|9;Ghana|233|9;Ethiopia|251|9;Morocco|212|9;Algeria|213|9;China|86|11;Japan|81|10;South Korea|82|10;Hong Kong|852|8;Taiwan|886|9;Malaysia|60|;Indonesia|62|;Thailand|66|;Vietnam|84|;Philippines|63|10;Bangladesh|880|10;Pakistan|92|10;Sri Lanka|94|9;Nepal|977|10;Bhutan|975|8;Maldives|960|7;Myanmar|95|;Cambodia|855|;Laos|856|;Brunei|673|7;Afghanistan|93|9;Iraq|964|10;Iran|98|10;Jordan|962|9;Lebanon|961|;Yemen|967|9;Uzbekistan|998|9;Kazakhstan|7|10;Kyrgyzstan|996|9;Tajikistan|992|9;Azerbaijan|994|9;Georgia|995|9;Armenia|374|8;New Zealand|64|;Fiji|679|;Brazil|55|11;Mexico|52|10;Argentina|54|;Chile|56|9;Colombia|57|10;Peru|51|9;Venezuela|58|;Ecuador|593|9;Bolivia|591|8;Paraguay|595|9;Uruguay|598|8;Czech Republic|420|9;Slovakia|421|9;Hungary|36|;Romania|40|9;Bulgaria|359|;Croatia|385|;Serbia|381|;Slovenia|386|8;Lithuania|370|8;Latvia|371|8;Estonia|372|;Iceland|354|7;Luxembourg|352|;Malta|356|8;Cyprus|357|8;Montenegro|382|;Bosnia and Herzegovina|387|;North Macedonia|389|;Albania|355|;Moldova|373|;Belarus|375|9;Mauritius|230|8;Mozambique|258|9;Zambia|260|9;Zimbabwe|263|9;Uganda|256|9;Tanzania|255|9;Angola|244|9;Sudan|249|9;Libya|218|9;Tunisia|216|8").split(';').map(function(s){var p=s.split('|');return{name:p[0],dial:p[1],len:p[2]?parseInt(p[2],10):0};});
(function(){
  var sel=document.getElementById('ccSelect'); if(!sel)return;
  var btn=document.getElementById('ccBtn'), label=document.getElementById('ccLabel'),
      panel=document.getElementById('ccPanel'), search=document.getElementById('ccSearch'),
      list=document.getElementById('ccList'), phoneIn=document.getElementById('cfPhone');
  var current=CC_DATA[0];
  function render(f){ f=(f||'').toLowerCase(); list.innerHTML='';
    CC_DATA.filter(function(c){return !f||c.name.toLowerCase().indexOf(f)>-1||('+'+c.dial).indexOf(f)>-1||c.dial.indexOf(f)>-1;})
    .forEach(function(c){ var li=document.createElement('li'); li.className='cc-item'+(c===current?' sel':''); li.setAttribute('role','option');
      li.innerHTML='<span></span><span class="cc-code">+'+c.dial+'</span>'; li.firstChild.textContent=c.name;
      li.addEventListener('click',function(){ pick(c,true); }); list.appendChild(li); });
    if(!list.children.length){ list.innerHTML='<li class="cc-empty">No country found</li>'; } }
  function apply(){ label.textContent='+'+current.dial; phoneIn.maxLength=15; }
  function pick(c,focus){ current=c; apply(); close(); if(focus)phoneIn.focus(); }
  function open(){ render(''); search.value=''; panel.hidden=false; btn.setAttribute('aria-expanded','true'); setTimeout(function(){search.focus();},40); }
  function close(){ panel.hidden=true; btn.setAttribute('aria-expanded','false'); }
  btn.addEventListener('click',function(e){ e.stopPropagation(); panel.hidden?open():close(); });
  panel.addEventListener('click',function(e){ e.stopPropagation(); });
  document.addEventListener('click',function(){ if(!panel.hidden)close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!panel.hidden)close(); });
  search.addEventListener('input',function(){ render(search.value); });
  apply();
  window.__scCountry=function(){ return current; };
  window.__scResetCountry=function(){ current=CC_DATA[0]; apply(); close(); };
})();

// Newsletter subscribe (footer, all pages) — posts to the newsletter service's public
// form endpoint (Brevo). Paste the form action URL between the quotes to go live.
const NEWSLETTER_FORM_URL = 'https://00357f29.sibforms.com/serve/MUIFACuWuttvtkJY-Vo4EceLGDDTrsadnnIOchj3cRyghep51k02r1MpHmPAeK27cPoUIG4WIu3uaxLNmMLbSRN2RducMtujyygnCp26XOE5MgSrKh65YQwBSyrK78YmbWmGu0716ixdF_gYUGV125y6hV6F3K2rmARka4eqSe6wkThzaYsk2Fa_TuSu3utYgxwIabtg5K_jKRn1zQ==';
document.querySelectorAll('form.subscribe[data-newsletter]').forEach(f=>{
 f.addEventListener('submit', async e=>{ e.preventDefault();
   const input=f.querySelector('input[type=email]'); const email=input.value.trim();
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ input.focus(); input.reportValidity(); return; }
   let note=f.parentElement.querySelector('.sub-note');
   if(!note){ note=document.createElement('p'); note.className='sub-note'; note.style.cssText='font-size:13px;margin-top:10px;opacity:.85'; f.after(note); }
   if(window.__scRegHas&&window.__scRegHas(email)){ note.textContent='This email is already registered \u2014 you are already on the list.'; return; }
   if(window.__scFormsAllowed&&!window.__scFormsAllowed()){ note.textContent='Forms are off in your cookie settings \u2014 turn on Forms in Cookie Preferences (cookie icon at the bottom, or footer) to subscribe.'; if(window.__openPrefs)window.__openPrefs(); return; }
   if(!NEWSLETTER_FORM_URL){ note.textContent='Newsletter is being connected — please check back shortly.'; return; }
   const fd=new FormData(); fd.append('EMAIL', email); fd.append('locale','en'); fd.append('email_address_check','');
   try{ await fetch(NEWSLETTER_FORM_URL,{method:'POST',body:fd,mode:'no-cors'});
     f.reset(); note.textContent='Your subscription request has been submitted. Please check your email to confirm.';
   }catch(err){ note.textContent='Could not subscribe right now. Please try again.'; }
 });
});

// Mobile footer subscribe — posts to the same Brevo endpoint as the desktop form.
document.querySelectorAll('form.t-subscribe').forEach(f=>{
 f.addEventListener('submit', async e=>{ e.preventDefault();
   const input=f.querySelector('input[type=email]'); const email=input.value.trim();
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ input.focus(); input.reportValidity(); return; }
   const note=(f.nextElementSibling && f.nextElementSibling.classList.contains('sub-done')) ? f.nextElementSibling : null;
   if(window.__scRegHas&&window.__scRegHas(email)){ if(note){ note.textContent='This email is already registered \u2014 you are already on the list.'; note.hidden=false; } return; }
   if(window.__scFormsAllowed&&!window.__scFormsAllowed()){ if(note){ note.textContent='Forms are off in your cookie settings \u2014 turn on Forms in Cookie Preferences (cookie icon at the bottom, or footer) to subscribe.'; note.hidden=false; } if(window.__openPrefs)window.__openPrefs(); return; }
   const fd=new FormData(); fd.append('EMAIL', email); fd.append('locale','en'); fd.append('email_address_check','');
   try{ await fetch(NEWSLETTER_FORM_URL,{method:'POST',body:fd,mode:'no-cors'});
     f.reset(); if(note){ note.textContent='Your subscription request has been submitted. Please check your email to confirm.'; note.hidden=false; }
   }catch(err){ if(note){ note.textContent='Could not subscribe right now. Please try again.'; note.hidden=false; } }
 });
});

// ===== Homepage fullpage ENGINE (Tata-style): one scroll gesture glides slowly to the next stop =====
(function(){
  var root=document.documentElement;
  if(!root.classList.contains('snap-home'))return;
  if(!window.matchMedia('(min-width:1021px) and (pointer:fine)').matches)return;
  /* Section-by-section scroll runs even if Windows animations are OFF (owner order 2026-12-18, Tata-style). Other large animations still respect prefers-reduced-motion. */
  var secs=[].slice.call(document.querySelectorAll('.snap-sec'));
  if(!secs.length)return;
  var OFF=0, DUR=1000, stops=[], animating=false, acc=0, accTimer=null, lockUntil=0;
  root.classList.add('fp-on'); /* engine owns the movement; CSS snap steps aside */
  function build(){
    var vh=window.innerHeight, maxY=Math.max(0,document.documentElement.scrollHeight-vh), raw=[];
    secs.forEach(function(s){ var r=s.getBoundingClientRect(), top=r.top+window.scrollY;
      raw.push(Math.max(0,Math.round(top-OFF)));
      if(r.height>vh-OFF+60)raw.push(Math.round(Math.min(maxY, top+r.height-vh))); /* tall section: a stop at its bottom too */
    });
    raw.push(Math.round(maxY));
    raw.sort(function(a,b){return a-b;});
    stops=raw.filter(function(v,i){return i===0||v-raw[i-1]>4;});
  }
  function nextIdx(){ var y=window.scrollY; for(var i=0;i<stops.length;i++){ if(stops[i]>y+6)return i; } return -1; }
  function prevIdx(){ var y=window.scrollY; for(var i=stops.length-1;i>=0;i--){ if(stops[i]<y-6)return i; } return -1; }
  function go(i){ if(i<0||i>=stops.length||animating)return; var from=window.scrollY, to=stops[i];
    if(Math.abs(to-from)<4)return; animating=true; var t0=null;
    var hdr=document.querySelector('header');
    if(hdr)hdr.classList.add('hdr-hide'); /* fade out .25s (CSS) */
    function step(ts){ if(!t0)t0=ts; var p=Math.min(1,(ts-t0)/DUR), e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      window.scrollTo({top:from+(to-from)*e,behavior:'instant'});
      if(p<1)requestAnimationFrame(step);
      else{ animating=false; lockUntil=Date.now()+320;
        if(hdr){ hdr.classList.remove('hdr-hide');
          if(window.scrollY===0){ hdr.classList.remove('hdr-return'); void hdr.offsetWidth; hdr.classList.add('hdr-return'); } } } }
    setTimeout(function(){ requestAnimationFrame(step); },200); /* glide starts 200ms after fade starts */ }
  function overlayOpen(){ return !!document.querySelector('.search-overlay.open,.menu-overlay.open'); }
  window.addEventListener('wheel',function(e){
    if(e.ctrlKey||overlayOpen())return;
    if(animating||Date.now()<lockUntil){ e.preventDefault(); return; }
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    if(e.target&&e.target.closest&&e.target.closest('.rail'))return;
    if(Math.abs(e.deltaY)<2)return;
    e.preventDefault(); acc+=e.deltaY;
    clearTimeout(accTimer); accTimer=setTimeout(function(){acc=0;},180);
    if(Math.abs(acc)<36)return;
    var d=acc>0?1:-1; acc=0; go(d>0?nextIdx():prevIdx());
  },{passive:false});
  window.addEventListener('keydown',function(e){
    if(overlayOpen())return;
    var tag=(e.target&&e.target.tagName)||''; if(tag==='INPUT'||tag==='TEXTAREA')return;
    if(e.key==='PageDown'||e.key==='ArrowDown'||e.key===' '){ e.preventDefault(); if(!animating)go(nextIdx()); }
    else if(e.key==='PageUp'||e.key==='ArrowUp'){ e.preventDefault(); if(!animating)go(prevIdx()); }
  });
  var rz; window.addEventListener('resize',function(){ clearTimeout(rz); rz=setTimeout(build,250); });
  build(); window.addEventListener('load',function(){ build(); setTimeout(build,900); });
})();

// ===== Legal popup (Privacy / Terms) + cookie consent + preferences =====
(function(){
  var LEGAL={
   privacy:{t:'Privacy Policy',h:'<p class="legal-updated">Last updated: 21 December 2026</p><h3>1. Who we are</h3><p>This website is run by Saurabh Singh. Singh Caizen is not yet a registered company. We respect your privacy and handle the information you share with us carefully and only for the purposes described here.</p><h3>2. Information we collect</h3><ul><li><b>Contact enquiries</b> \u2014 your name, email address, mobile number and message, when you use the Contact form.</li><li><b>Newsletter</b> \u2014 your email address, when you subscribe from the footer.</li><li><b>Careers</b> \u2014 any profile or resume details you choose to send us while expressing interest in a role.</li></ul><h3>3. How we use it</h3><p>We use your information only to respond to your enquiry, send the newsletter to subscribers, and consider profiles for present or future roles. We do not sell, rent or trade your personal information to anyone.</p><h3>4. Who processes it for us</h3><p>Contact-form messages are delivered to our mailbox through Web3Forms, newsletter subscriptions are managed through Brevo, and this website is hosted on GitHub Pages. These providers process the data only to provide their service to us.</p><h3>5. Cookies and local storage</h3><p>Essential settings stored on your device: sc-theme (dark/light choice), sc-cookie-choice and sc-cookie-prefs (your cookie choices), and sc-reg-emails (your email, only if you subscribed). These stay until you clear your browser storage. We use no advertising or tracking cookies. The Contact form (Web3Forms) and newsletter (Brevo) load only when you submit them, and only if Forms is allowed in Cookie Preferences in the footer.</p><h3>6. Your choices and rights</h3><p>You may ask us what information we hold about you, and request its correction or deletion, at any time by writing to info@singhcaizen.com. Every newsletter email carries an unsubscribe option.</p><h3>7. Retention and security</h3><p>We keep enquiry and subscription information only as long as it is needed for the purpose it was shared, and we take reasonable care to protect it. No method of transmission over the internet is completely secure, so please share sensitive documents only when we specifically ask for them.</p><h3>8. Changes to this policy</h3><p>If this policy changes, the updated version will be published on this page with a new date. Questions about privacy: info@singhcaizen.com.</p>'},
   terms:{t:'Terms of Use',h:'<p class="legal-updated">Last updated: 25 October 2026</p><h3>1. Acceptance</h3><p>By using this website, you accept these Terms of Use. If you do not agree with them, please do not use the website.</p><h3>2. About this website</h3><p>This website is run by Saurabh Singh. Singh Caizen is not yet a registered company. Details marked \u201cto be announced\u201d are not final and may change. Nothing on this website is an offer, invitation or promise of investment, employment or business unless expressly stated in writing by Saurabh Singh.</p><h3>3. Intellectual property</h3><p>The Singh Caizen name, logo, text, design and other content on this website belong to Singh Caizen. You may view and share links to pages for personal, non-commercial purposes. Any other use \u2014 including copying the name or logo for another business \u2014 requires our prior written permission.</p><h3>4. Recruitment fraud warning</h3><p>Singh Caizen never charges any fee or security deposit from job seekers at any stage of recruitment, and we do not appoint agents to collect money. If anyone demands payment in our name, it is a fraud \u2014 please report it through the Contact page.</p><h3>5. Third-party links</h3><p>This website links to third-party platforms (such as social media). We are not responsible for the content or practices of those websites.</p><h3>6. Accuracy and liability</h3><p>We work to keep this website accurate and current, but we do not warrant that it is complete or error-free at all times. To the extent permitted by law, Singh Caizen is not liable for any loss arising from reliance on this website.</p><h3>7. Governing law</h3><p>These terms are governed by the laws of India. Courts in India shall have jurisdiction over any dispute arising from the use of this website.</p><h3>8. Changes and contact</h3><p>We may update these terms from time to time; the current version will always be available on this page. Questions: info@singhcaizen.com.</p>'},
   sitemap:{t:'Sitemap',h:'<p class="legal-updated">Every page of this website</p><ul><li><a href="index.html" style="color:var(--blue-bright);font-weight:600">Home</a></li><li><a href="about.html" style="color:var(--blue-bright);font-weight:600">About Us</a></li><li><a href="businesses.html" style="color:var(--blue-bright);font-weight:600">Our Businesses</a></li><li><a href="leadership.html" style="color:var(--blue-bright);font-weight:600">Leadership</a></li><li><a href="saurabh-singh.html" style="color:var(--blue-bright);font-weight:600">Saurabh Singh \u2014 Founder &amp; Owner</a></li><li><a href="news.html" style="color:var(--blue-bright);font-weight:600">Newsroom</a></li><li><a href="careers.html" style="color:var(--blue-bright);font-weight:600">Careers</a></li><li><a href="worldwide.html" style="color:var(--blue-bright);font-weight:600">Worldwide</a></li><li><a href="contact.html" style="color:var(--blue-bright);font-weight:600">Contact</a></li><li><a href="privacy.html" style="color:var(--blue-bright);font-weight:600">Privacy Policy</a></li><li><a href="terms.html" style="color:var(--blue-bright);font-weight:600">Terms of Use</a></li><li><a href="sitemap.html" style="color:var(--blue-bright);font-weight:600">Sitemap</a></li><li><a href="trusts/" style="color:var(--blue-bright);font-weight:600">Singh Caizen Trusts</a></li></ul>'}
  };
  var ov=document.createElement('div'); ov.className='legal-overlay';
  ov.innerHTML='<div class="legal-modal" role="dialog" aria-modal="true"><div class="legal-head"><img class="modal-logo" src="images/logo-white.svg" alt="Singh Caizen"><h2></h2><button type="button" class="legal-x" aria-label="Close">\u00d7</button></div><div class="legal-body"></div></div>';
  document.body.appendChild(ov);
  var title=ov.querySelector('.legal-head h2'), lbody=ov.querySelector('.legal-body');
  function openLegal(key){ var d=LEGAL[key]; if(!d)return; title.textContent=d.t; lbody.innerHTML=d.h; lbody.scrollTop=0; ov.classList.add('show'); document.body.style.overflow='hidden'; }
  function closeLegal(){ ov.classList.remove('show'); if(!pov.classList.contains('show'))document.body.style.overflow=''; }
  ov.addEventListener('click',function(e){ if(e.target===ov)closeLegal(); });
  ov.querySelector('.legal-x').addEventListener('click',closeLegal);
  var MAP={};
  document.querySelectorAll('footer a').forEach(function(a){ var tx=(a.textContent||'').trim(); var k=MAP[tx];
    if(k){ a.addEventListener('click',function(e){ e.preventDefault(); openLegal(k); }); }
    else if(tx==='Cookie Preferences'||a.hasAttribute('data-cookie-prefs')){ a.addEventListener('click',function(e){ e.preventDefault(); if(window.__openPrefs)window.__openPrefs(); }); } });
  window.__openLegal=openLegal;

  /* ---------- Cookie preferences ---------- */
  var CATS=[
   {id:'essential',name:'Essential',always:true,desc:'Stored on your device by this website itself, so the site works the way you left it: <b>sc-theme</b> (dark/light choice), <b>sc-cookie-choice</b> and <b>sc-cookie-prefs</b> (the choices you save here), and <b>sc-reg-emails</b> (your email, only if you subscribed, so we do not ask again). These stay until you clear your browser storage. This website sets no advertising or tracking cookies.',providers:[
     {n:'Singh Caizen (this website)',d:'First-party settings listed above, stored on your device by this website itself.',l:''},
     {n:'GitHub Pages',d:'This website is hosted on GitHub Pages. GitHub may process technical data such as your IP address to serve and secure the site. Read the GitHub Privacy Statement:',l:'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'}]},
   {id:'performance',name:'Forms',always:false,desc:'Only used when you submit a form. If this is off, the Contact form and newsletter signup will not send \u2014 you can still write to us directly by email. Nothing is loaded from these services before you submit.',providers:[
     {n:'Web3Forms',d:'Delivers your Contact form message to our mailbox.',l:'https://web3forms.com/privacy'},
     {n:'Brevo',d:'Manages the newsletter subscription list and confirmation emails for subscribers.',l:'https://www.brevo.com/legal/privacypolicy/'}]}
  ];
  var prefs={essential:true,performance:false};
  try{ var saved=localStorage.getItem('sc-cookie-prefs'); if(saved){ var sp=JSON.parse(saved); for(var k in prefs){ if(typeof sp[k]==='boolean')prefs[k]=sp[k]; } prefs.essential=true; } }catch(e){}
  var pov=document.createElement('div'); pov.className='pref-overlay';
  pov.innerHTML='<div class="pref-modal" role="dialog" aria-modal="true"><div class="pref-head"><img class="modal-logo" src="images/logo-white.svg" alt="Singh Caizen"><h2>Your Cookie Preferences</h2><button type="button" class="legal-x pref-x" aria-label="Close">\u00d7</button></div><p class="pref-intro">This website stores only what it needs: your theme and the choices you save here. There are no advertising or tracking cookies. The one choice below controls the services behind our forms, and it takes effect immediately. Details are in our <a href="privacy.html" class="pref-pol" style="color:#e31837">Privacy Policy</a>.</p><div class="pref-grid"><div class="pref-cats"></div><div class="pref-pane"></div></div><p class="pref-status" aria-live="polite"></p><div class="pref-foot"><button type="button" class="cookie-pref-reset pref-reset">Reset my choice</button><span class="pref-foot-btns"><button type="button" class="cookie-no pref-reject">Reject All</button><button type="button" class="cookie-no pref-save">Save My Preferences</button><button type="button" class="cookie-ok-btn pref-all">Accept All</button></span></div></div>';
  document.body.appendChild(pov);
  var catsEl=pov.querySelector('.pref-cats'), paneEl=pov.querySelector('.pref-pane'), curCat='essential';
  function renderCats(){ catsEl.innerHTML=''; CATS.forEach(function(ct){ var b=document.createElement('button'); b.type='button'; b.className='pref-cat'+(ct.id===curCat?' sel':'')+(prefs[ct.id]?' on':''); b.innerHTML='<span class="tick">\u2713</span>'+ct.name; b.addEventListener('click',function(){ curCat=ct.id; renderCats(); renderPane(); }); catsEl.appendChild(b); }); }
  function renderPane(){ var ct=null; CATS.forEach(function(x){ if(x.id===curCat)ct=x; }); if(!ct)return;
    var prov=ct.providers.map(function(p){ return '<details class="pref-prov"><summary>'+p.n+'</summary><p>'+p.d+'</p>'+(p.l?'<a href="'+p.l+'" target="_blank" rel="noopener">'+p.l+'</a>':'')+'</details>'; }).join('');
    paneEl.innerHTML='<div class="pref-pane-top"><h3>'+ct.name+'</h3><span class="pref-always">'+(ct.always?'Always active':'')+'<label class="switch"><input type="checkbox" '+(prefs[ct.id]?'checked':'')+(ct.always?' disabled':'')+'><span class="track"></span></label></span></div><p>'+ct.desc+'</p>'+(ct.providers.length?'<p style="font-weight:700;color:var(--text);letter-spacing:.03em">SERVICES</p>'+prov:'');
    var tog=paneEl.querySelector('.switch input'); if(tog&&!ct.always){ tog.addEventListener('change',function(){ prefs[ct.id]=tog.checked; renderCats(); }); } }
  function openPrefs(){ renderCats(); renderPane(); pov.classList.add('show'); document.body.style.overflow='hidden'; }
  window.__openPrefs=openPrefs;
  window.__scFormsAllowed=function(){ try{ var p=JSON.parse(localStorage.getItem('sc-cookie-prefs')||'null'); return !!(p&&p.performance===true); }catch(e){ return false; } };
  function closePrefs(){ pov.classList.remove('show'); if(!ov.classList.contains('show'))document.body.style.overflow=''; if(typeof bar!=='undefined'&&bar)bar.classList.remove('bar-hide'); }
  pov.addEventListener('click',function(e){ if(e.target===pov)closePrefs(); });
  pov.querySelector('.pref-x').addEventListener('click',closePrefs);
  function savePrefs(choice){ try{ localStorage.setItem('sc-cookie-prefs',JSON.stringify(prefs)); localStorage.setItem('sc-cookie-choice',choice); }catch(e){} }
  function prefStatus(){ var el=pov.querySelector('.pref-status'); if(!el)return; var ch=null; try{ ch=localStorage.getItem('sc-cookie-choice'); }catch(e){} el.textContent=ch?('Your saved choice: '+(ch==='accepted'?'Accept all (Forms on)':ch==='rejected'?'Reject all (Forms off)':'Custom settings')+'. You can change it below — it takes effect immediately.'):'You have not saved a choice yet. Forms stay off until you accept.'; }
  var _openPrefs=openPrefs; openPrefs=function(){ _openPrefs(); prefStatus(); }; window.__openPrefs=openPrefs;
  pov.querySelector('.pref-reject').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); closePrefs(); hideBar(); renderCats(); renderPane(); });
  pov.querySelector('.pref-reset').addEventListener('click',function(){ try{ localStorage.removeItem('sc-cookie-choice'); localStorage.removeItem('sc-cookie-prefs'); }catch(e){} prefs={essential:true,performance:false}; closePrefs(); location.reload(); });
  pov.querySelector('.pref-save').addEventListener('click',function(){ savePrefs('custom'); closePrefs(); hideBar(); });
  pov.querySelector('.pref-all').addEventListener('click',function(){ CATS.forEach(function(ct){ prefs[ct.id]=true; }); savePrefs('accepted'); closePrefs(); hideBar(); renderPane(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeLegal(); closePrefs(); } });

  /* ---------- Cookie popup (Tata-style card) + floating cookie icon ---------- */
  var bar=null;
  function hideBar(){ if(bar){ bar.classList.remove('show'); var b=bar; setTimeout(function(){ b.remove(); },650); bar=null; } }
  var COOKIE_SVG='<svg viewBox="0 0 48 48" aria-hidden="true"><defs><mask id="ck-bite"><rect width="48" height="48" fill="#fff"/><circle cx="40" cy="9" r="9" fill="#000"/><circle cx="33" cy="5" r="6" fill="#000"/></mask></defs><g mask="url(#ck-bite)"><circle cx="23" cy="25" r="18" fill="#fff"/><circle cx="16" cy="19" r="2.6" fill="#e31837"/><circle cx="27" cy="15" r="2.2" fill="#e31837"/><circle cx="31" cy="27" r="2.8" fill="#e31837"/><circle cx="19" cy="31" r="2.4" fill="#e31837"/><circle cx="24" cy="23" r="1.9" fill="#e31837"/><circle cx="13" cy="27" r="1.7" fill="#e31837"/></g></svg>';
  var ckIcon=document.createElement('button');
  ckIcon.type='button'; ckIcon.className='cookie-fab'; ckIcon.title='Cookie Preferences';
  ckIcon.setAttribute('aria-label','Cookie Preferences'); ckIcon.innerHTML=COOKIE_SVG;
  ckIcon.addEventListener('click',function(){ openPrefs(); if(bar)bar.classList.add('bar-hide'); });
  document.body.appendChild(ckIcon);
  var ckForce=location.search.indexOf('ckbar')>-1;
  try{ if(ckForce||!localStorage.getItem('sc-cookie-choice')){
    bar=document.createElement('div'); bar.className='cookie-bar'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-label','Cookie notice');
    bar.innerHTML='<div class="cookie-art" aria-hidden="true"><svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="38" r="19"/><circle cx="23" cy="32" r="1.7" fill="currentColor" stroke="none"/><circle cx="35" cy="29" r="1.7" fill="currentColor" stroke="none"/><circle cx="38" cy="43" r="1.7" fill="currentColor" stroke="none"/><circle cx="25" cy="47" r="1.7" fill="currentColor" stroke="none"/><path d="M24 38h.01M33 38h.01"/><path d="M25 43c2 2 6 2 8 0"/><circle cx="63" cy="26" r="15"/><circle cx="57" cy="21" r="1.5" fill="currentColor" stroke="none"/><circle cx="68" cy="19" r="1.5" fill="currentColor" stroke="none"/><circle cx="70" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="59" cy="33" r="1.5" fill="currentColor" stroke="none"/><circle cx="80" cy="46" r="11"/><circle cx="76" cy="42" r="1.3" fill="currentColor" stroke="none"/><circle cx="84" cy="45" r="1.3" fill="currentColor" stroke="none"/><circle cx="78" cy="51" r="1.3" fill="currentColor" stroke="none"/></svg></div><div class="cookie-txt"><p><b>We use cookies</b>to give you a better experience. We store only your theme and the cookie choice you make here \u2014 no advertising or tracking cookies. By using our website you agree to <a class="cookie-pol" href="privacy.html#cookies">our policies</a>.</p><button type="button" class="cookie-pref-btn cookie-pref"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><circle cx="5" cy="12" r="2.2" fill="#fff"/><circle cx="12" cy="9" r="2.2" fill="#fff"/><circle cx="19" cy="15" r="2.2" fill="#fff"/></svg>Cookie Preferences</button></div><div class="cookie-btns"><button type="button" class="cookie-ok-btn cookie-ok">Sweet!</button><button type="button" class="cookie-no cookie-rej">Sorry, I\u2019m on a diet</button></div>';
    document.body.appendChild(bar);
    setTimeout(function(){ if(bar)bar.classList.add('show'); },900);
    bar.querySelector('.cookie-ok').addEventListener('click',function(){ CATS.forEach(function(ct){ prefs[ct.id]=true; }); savePrefs('accepted'); hideBar(); });
    bar.querySelector('.cookie-rej').addEventListener('click',function(){ CATS.forEach(function(ct){ if(!ct.always)prefs[ct.id]=false; }); savePrefs('rejected'); hideBar(); });
    bar.querySelector('.cookie-pref').addEventListener('click',function(){ openPrefs(); if(bar)bar.classList.add('bar-hide'); });
  } }catch(e){}
})();

// Mega menu (desktop, tata.com behaviour, LILA 2026-12-31): one shared
// background panel under the header grows/shrinks in height; dropdown
// text only fades in. Moving between menus keeps the panel open and
// changes its height. Close on mouse leave, scroll, Esc, outside click.
// Mobile drawer (<=1020px) is untouched: handlers below no-op there.
(function(){ var hdr=document.querySelector('header'); if(!hdr)return;
 var desktop=function(){ return window.innerWidth>1020; };
 var panel=document.createElement('div'); panel.className='mega-panel'; panel.setAttribute('aria-hidden','true');
 hdr.appendChild(panel);
 var current=null, closeTimer=null;
 function megaOf(li){ return li?li.querySelector('.mega'):null; }
 function open(li){
   if(!desktop())return;
   clearTimeout(closeTimer);
   if(current===li && hdr.classList.contains('mega-on'))return;
   if(current && current!==li)current.classList.remove('mega-open'); /* old text hides at once */
   current=li;
   hdr.classList.remove('mega-closing');
   hdr.classList.add('mega-on');
   li.classList.add('mega-open'); /* new text fades in 1.2s linear .15s (CSS) */
   var m=megaOf(li);
   panel.style.height=(m?m.offsetHeight:0)+'px'; /* grows / changes height .45s (CSS) */
 }
 function close(){
   if(!current && !hdr.classList.contains('mega-on'))return;
   if(current)current.classList.remove('mega-open'); /* text disappears at once */
   current=null;
   hdr.classList.remove('mega-on');
   hdr.classList.add('mega-closing'); /* panel shrinks upward + fades .4s (CSS) */
   panel.style.height='0px';
   clearTimeout(closeTimer);
   closeTimer=setTimeout(function(){ hdr.classList.remove('mega-closing'); },420);
   var a=document.activeElement; if(a&&a.closest&&a.closest('.has-drop'))a.blur();
 }
 document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&desktop())close(); });
 var tick=false; window.addEventListener('scroll',function(){ if(tick)return; tick=true; requestAnimationFrame(function(){ tick=false; if(desktop()&&current)close(); }); },{passive:true});
 document.addEventListener('click',function(e){ if(desktop()&&(!e.target.closest||!e.target.closest('header')))close(); });
 document.querySelectorAll('.has-drop').forEach(function(li){
   li.addEventListener('mouseenter',function(){ open(li); });
   li.addEventListener('mouseleave',function(e){
     if(!desktop())return;
     var to=e.relatedTarget;
     if(to&&to.closest&&to.closest('.has-drop'))return; /* moving to another menu: panel stays */
     close();
   });
   li.addEventListener('focusin',function(){ open(li); });
   li.addEventListener('focusout',function(e){
     if(!desktop())return;
     if(e.relatedTarget&&li.contains(e.relatedTarget))return;
     if(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.has-drop'))return;
     close();
   });
 });
 window.addEventListener('resize',function(){
   if(!desktop()){ if(current)close(); return; }
   if(current){ var m=megaOf(current); panel.style.height=(m?m.offsetHeight:0)+'px'; }
 });
})();

// ===== Entry notice (on refresh only): foundation-stage status + newsletter =====
(function(){
  // Device registry: emails already registered / subscribed from this device
  function regList(){ try{ var a=JSON.parse(localStorage.getItem('sc-reg-emails')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function regHas(email){ return regList().indexOf(String(email||'').trim().toLowerCase())>-1; }
  function regAdd(email){ var e=String(email||'').trim().toLowerCase(); if(!e)return; var a=regList(); if(a.indexOf(e)<0){ a.push(e); try{ localStorage.setItem('sc-reg-emails',JSON.stringify(a)); }catch(err){} } }
  function legacyReg(){ try{ return !!localStorage.getItem('sc-reveal-reg'); }catch(e){ return false; } }
  function isReg(){ return regList().length>0||legacyReg(); }
  window.__scRegHas=regHas; window.__scRegAdd=regAdd;

  var ov=document.createElement('div'); ov.className='teaser-overlay';
  ov.innerHTML='<div class="teaser-card" role="dialog" aria-modal="true">'
   +'<button type="button" class="teaser-x" aria-label="Close">×</button>'
   +'<img class="teaser-logo" src="images/logo-dark.svg" alt="Singh Caizen">'
   +'<p class="teaser-eyebrow"></p><div class="teaser-title"></div>'
   +'<div class="teaser-head"></div><div class="teaser-line"></div>'
   +'<p class="teaser-copy"></p>'
   +'<form class="teaser-form"><input type="email" required placeholder="Your email address" aria-label="Your email address"><button type="submit" class="btn">Subscribe</button></form>'
   +'<p class="teaser-note"></p>'
   +'<div class="teaser-done"><div class="done-badge"><span class="done-pulse"></span><svg class="done-ring" viewBox="0 0 84 84"><circle class="dr-track" cx="42" cy="42" r="37"/><circle class="dr-prog" cx="42" cy="42" r="37"/><path class="dr-check" d="M28 43.5l9.5 9.5L57 32"/></svg></div>'
   +'<div class="teaser-done-title"></div><p class="teaser-done-sub"></p>'
   +'<p class="teaser-count">This notice will close in <b class="cd-num">10</b> seconds.<br>You can close it now, or simply wait to enter the site.</p></div>'
   +'<button type="button" class="teaser-enter">Enter the site →</button></div>';
  document.body.appendChild(ov);
  var card=ov.querySelector('.teaser-card'),
      eb=ov.querySelector('.teaser-eyebrow'), tt=ov.querySelector('.teaser-title'), hd=ov.querySelector('.teaser-head'),
      cp=ov.querySelector('.teaser-copy'), fm=ov.querySelector('.teaser-form'), nt=ov.querySelector('.teaser-note'),
      dn=ov.querySelector('.teaser-done'), dt=dn.querySelector('.teaser-done-title'), ds=dn.querySelector('.teaser-done-sub'), cn=dn.querySelector('.cd-num');
  var VARIANTS={
    group:{eb:'Singh Caizen',tt:'',head:'TO BE <em>ANNOUNCED</em>',copy:'Singh Caizen is at an early stage and based in India. Subscribe for updates.'},  };
  var cdTimer=null;
  function stopCount(){ if(cdTimer){ clearInterval(cdTimer); cdTimer=null; } }
  function showDone(title, sub, withCount){
    cp.style.display='none'; fm.style.display='none'; nt.style.display='none';
    dn.classList.remove('show'); void dn.offsetWidth;
    dt.textContent=title; ds.innerHTML=sub;
    dn.classList.toggle('counting', !!withCount);
    dn.classList.add('show');
    if(withCount){ var n=10; cn.textContent=n; stopCount(); cdTimer=setInterval(function(){ n--; if(n<=0){ stopCount(); closeTeaser(); } else { cn.textContent=n; } },1000); }
  }
  function openTeaser(key){
    var v=VARIANTS[key]||VARIANTS.group;
    stopCount();
    eb.textContent=v.eb; tt.textContent=v.tt; tt.style.display=v.tt?'block':'none';
    hd.innerHTML=v.head; cp.innerHTML=v.copy;
    nt.textContent=''; nt.className='teaser-note'; nt.style.display='';
    if(fm.reset)fm.reset(); fm.style.display=''; cp.style.display='';
    dn.classList.remove('show','counting');
    card.classList.remove('bye'); ov.classList.remove('bye');
    ov.classList.remove('show'); void ov.offsetWidth; ov.classList.add('show');
    document.body.style.overflow='hidden';
    if(isReg()){
      var list=regList(); var em=list.length?list[list.length-1]:'';
      em=em.replace(/&/g,'&amp;').replace(/</g,'&lt;');
      showDone('You Are Already Subscribed','This device has already subscribed for updates'+(em?' with <b>'+em+'</b>':'')+'.<br>Announcements will be published on this website.', false);
    }
  }
  function closeTeaser(){
    if(!ov.classList.contains('show'))return;
    stopCount();
    card.classList.add('bye'); ov.classList.add('bye');
    setTimeout(function(){ ov.classList.remove('show','bye'); card.classList.remove('bye'); if(!document.querySelector('.legal-overlay.show,.pref-overlay.show'))document.body.style.overflow=''; },430);
  }
  window.__openTeaser=openTeaser;
  ov.addEventListener('click',function(e){ if(e.target===ov)closeTeaser(); });
  ov.querySelector('.teaser-x').addEventListener('click',closeTeaser);
  ov.querySelector('.teaser-enter').addEventListener('click',closeTeaser);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape')closeTeaser(); });
  
  fm.addEventListener('submit', async function(e){ e.preventDefault();
    var input=fm.querySelector('input[type=email]'); var email=input.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ input.focus(); return; }
    if(regHas(email)){ nt.textContent='This email is already subscribed.'; nt.className='teaser-note ok'; return; }
    var fd=new FormData(); fd.append('EMAIL',email); fd.append('locale','en'); fd.append('email_address_check','');
    try{ await fetch(NEWSLETTER_FORM_URL,{method:'POST',body:fd,mode:'no-cors'});
      showDone('Request submitted','Your subscription request has been submitted. Please check your email to confirm.', true);
    }catch(err){ nt.textContent='Could not subscribe right now. Please try again.'; }
  });
  // Entry popup: appears ONLY when the page is refreshed (reload) — not on fresh opens or navigation
  var navType='navigate';
  try{ var nte=performance.getEntriesByType('navigation')[0];
    if(nte&&nte.type){ navType=nte.type; }
    else if(performance.navigation){ navType=(performance.navigation.type===1?'reload':(performance.navigation.type===2?'back_forward':'navigate')); }
  }catch(e){}
  /* Entry popup removed 2026-12-21 (owner: AI-looking). Tata-style: site opens clean, no subscribe popup on refresh. */
})();

// ===== Image fallback: any remote photo that fails to load is replaced by a branded placeholder =====
(function(){
  var PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#101014"/><rect x="26" y="26" width="1148" height="748" fill="none" stroke="#c9a227" stroke-width="2"/><text x="600" y="376" font-family="Georgia,serif" font-size="54" fill="#f2ead2" text-anchor="middle" letter-spacing="6">SINGH CAIZEN</text><text x="600" y="440" font-family="Georgia,serif" font-size="27" fill="#c9a227" text-anchor="middle" letter-spacing="10">IMAGE TO BE ANNOUNCED</text></svg>');
  function swap(im){ if(im.getAttribute('data-ph'))return; im.setAttribute('data-ph','1'); im.src=PH; }
  function scan(){ var list=document.querySelectorAll('img'); for(var k=0;k<list.length;k++){ (function(im){ var s=im.getAttribute('src')||''; if(s.indexOf('http')!==0) return; im.setAttribute('loading','lazy'); if(im.complete&&im.naturalWidth===0) swap(im); else im.addEventListener('error',function(){ swap(im); }); })(list[k]); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',scan); else scan();
  addEventListener('load',scan);
})();

// Contact form: prefill subject from ?subject= (used by enquiry links)
(function(){ var s=document.getElementById('cfSubject'); if(!s) return; try{ var q=new URLSearchParams(location.search).get('subject'); if(q && !s.value) s.value=q; }catch(e){} })();


// ===== V73 — homepage + leadership interactions (owner spec 2026-12-18) =====
(function(){
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 // Full-screen overlay menu (hamburger in header, home + leadership)
 var ovBtn=document.querySelector('.overlay-menu-btn'),ov=document.getElementById('menuOverlay');
 if(ovBtn&&ov){
   var closeBtn=ov.querySelector('.menu-overlay-close');
   function setOv(open){
     ov.classList.toggle('open',open);
     ov.setAttribute('aria-hidden',open?'false':'true');
     document.body.style.overflow=open?'hidden':'';
     if(open&&closeBtn)closeBtn.focus();
   }
   ovBtn.addEventListener('click',function(){setOv(true);});
   if(closeBtn)closeBtn.addEventListener('click',function(){setOv(false);});
   ov.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOv(false);});});
   document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))setOv(false);});
 }

 // Fixed side section navigation (homepage): active label + smooth scroll
 var side=document.querySelector('.side-nav');
 if(side){
   var links=[].slice.call(side.querySelectorAll('a[data-side]'));
   links.forEach(function(a){
     a.addEventListener('click',function(e){
       var sec=document.getElementById(a.getAttribute('data-side'));
       if(!sec)return;
       e.preventDefault();
       var y=Math.max(0,sec.getBoundingClientRect().top+window.scrollY);
       window.scrollTo({top:y,behavior:'smooth'});
       history.replaceState(null,'','#'+sec.id);
     });
   });
   if('IntersectionObserver' in window){
     var spy=new IntersectionObserver(function(es){
       es.forEach(function(en){
         if(!en.isIntersecting)return;
         links.forEach(function(a){a.classList.toggle('active',a.getAttribute('data-side')===en.target.id);});
       });
     },{rootMargin:'-38% 0px -55% 0px'});
     links.forEach(function(a){var s=document.getElementById(a.getAttribute('data-side'));if(s)spy.observe(s);});
     var foot=document.querySelector('footer');
     if(foot)new IntersectionObserver(function(es){es.forEach(function(en){side.classList.toggle('hide',en.isIntersecting);});},{threshold:.08}).observe(foot);
   }
 }

 // Updates box: refresh cycles short true lines, text fades out/in
 var factLine=document.getElementById('factLine'),factBtn=document.getElementById('factRefresh');
 if(factLine&&factBtn){
   var facts=[
     'Follow @singhcaizen on Instagram for updates.',
     'Singh Caizen is at an early stage and based in India.',
     'This website went live in October 2026.',
     'Saurabh Singh is the Founder and Owner. Shivam Singh is Co-Founder.',
     'Updates will be posted in the Newsroom.'
   ],fi=0,busy=false;
   factBtn.addEventListener('click',function(){
     if(busy)return; busy=true;
     fi=(fi+1)%facts.length;
     if(reduced){factLine.textContent=facts[fi];busy=false;return;}
     factBtn.classList.remove('spin'); void factBtn.offsetWidth; factBtn.classList.add('spin');
     factLine.classList.add('fading');
     setTimeout(function(){
       factLine.textContent=facts[fi];
       factLine.classList.remove('fading');
       setTimeout(function(){busy=false;},320);
     },300);
   });
 }

 // Our Divisions showcase: thumbnail click crossfades background + big name
 var thumbs=[].slice.call(document.querySelectorAll('.brand-thumb')),
     bgs=document.querySelectorAll('.brand-bg'),
     bName=document.getElementById('brandName'),
     bDesc=document.getElementById('brandDesc');
 if(thumbs.length&&bgs.length===2&&bName){
   var cur=0,front=0;
   function showBrand(i){
     i=(i+thumbs.length)%thumbs.length;
     if(i===cur)return;
     cur=i;
     thumbs.forEach(function(t,k){t.classList.toggle('active',k===cur);});
     var back=bgs[1-front];
     back.style.backgroundImage="url('"+thumbs[cur].getAttribute('data-img')+"')";
     back.classList.add('active');
     bgs[front].classList.remove('active');
     front=1-front;
     bName.textContent=thumbs[cur].getAttribute('data-name');
     if(bDesc)bDesc.textContent=thumbs[cur].getAttribute('data-desc');
     if(!reduced){bName.classList.remove('brand-anim');void bName.offsetWidth;bName.classList.add('brand-anim');}
     thumbs[cur].scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest',inline:'nearest'});
   }
   thumbs.forEach(function(t,i){t.addEventListener('click',function(){showBrand(i);});});
   var prev=document.getElementById('brandPrev'),next=document.getElementById('brandNext');
   if(prev)prev.addEventListener('click',function(){showBrand(cur-1);});
   if(next)next.addEventListener('click',function(){showBrand(cur+1);});
 }
})();

// V77 — OLD homepage hero slider (phone copy): slides + dots, like the pre-redesign homepage.
(function(){
 var h=document.querySelector('.old-hero'); if(!h)return;
 var slides=h.querySelectorAll('.hero-slide'),dots=h.querySelectorAll('.hero-dots button');
 if(slides.length<2)return;
 var cur=0,timer=null,reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function show(i){
   slides[cur].classList.remove('active'); if(dots[cur])dots[cur].classList.remove('active');
   cur=(i+slides.length)%slides.length;
   slides[cur].classList.add('active'); if(dots[cur])dots[cur].classList.add('active');
 }
 function auto(){ if(reduced)return; clearInterval(timer); timer=setInterval(function(){show(cur+1);},6500); }
 auto();
 dots.forEach(function(d,i){d.addEventListener('click',function(e){e.preventDefault();var y=window.scrollY;show(i);auto();d.blur();requestAnimationFrame(function(){if(Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);});});});
})();

/* Tata pehla screen (LILA 2026-12-29): page ke start par wheel ek baar
   ghumao to pura pehla screen upar chala jata hai, header gayab hokar
   pehle jaisa wapas aata hai, uske baad page normal chalta hai.
   Upar wheel ghumane par pehla screen wapas. */
(function(){
  if(innerWidth<=1020) return;
  if(document.documentElement.classList.contains('snap-home')) return;
  var hero=document.querySelector('section.hero,section.lead-hero,.page-hero,main>section:first-of-type,body>section:first-of-type');
  if(!hero) return;
  var lock=false;
  function glideTo(y){
    lock=true;
    var hdr=document.querySelector('header');
    if(hdr) hdr.classList.add('hdr-hide'); /* fade out .25s (CSS), no slide */
    var start=scrollY, dist=y-start, t0=null, dur=1700;
    function step(t){
      if(!t0)t0=t;
      var p=Math.min(1,(t-t0)/dur), e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      scrollTo(0,start+dist*e);
      if(p<1) requestAnimationFrame(step);
      else { lock=false;
        if(hdr){ hdr.classList.remove('hdr-hide'); /* fade in .4s (CSS) */
          if(scrollY===0){ hdr.classList.remove('hdr-return'); void hdr.offsetWidth; hdr.classList.add('hdr-return'); } } }
    }
    setTimeout(function(){ requestAnimationFrame(step); },200); /* glide starts 200ms after fade starts */
  }
  addEventListener('wheel',function(e){
    if(lock){ e.preventDefault(); return; }
    if(document.querySelector('nav.main.open,.search-overlay.open,.mega:hover')) return;
    var end=Math.min(hero.offsetTop+hero.offsetHeight,innerHeight);
    if(e.deltaY>8 && scrollY<40){ e.preventDefault(); glideTo(end); }
    else if(e.deltaY<-8 && scrollY>40 && scrollY<end+60){ e.preventDefault(); glideTo(0); }
  },{passive:false});
})();

/* Pehla screen paar hote hi header me patti (LILA 2026-12-29) */
(function(){
  var hero=document.querySelector('section.hero,section.lead-hero,.page-hero,main>section:first-of-type,body>section:first-of-type');
  if(!hero) return;
  function check(){
    var end=hero.offsetTop+hero.offsetHeight-80;
    document.body.classList.toggle('past-hero',scrollY>end);
  }
  addEventListener('scroll',check,{passive:true});
  addEventListener('resize',check);
  check();
})();

/* Cookie button steps aside at footer so it never covers footer links */
(function(){ var f=document.querySelector('footer'); if(!f||!('IntersectionObserver' in window))return;
 new IntersectionObserver(function(es){es.forEach(function(en){document.body.classList.toggle('fab-hide',en.isIntersecting);});},{threshold:.12}).observe(f); })();
