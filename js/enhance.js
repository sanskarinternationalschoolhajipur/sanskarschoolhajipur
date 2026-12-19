/* Sanskar International School Hajipur: ARIA, form validation, live status, WhatsApp, checklist */
(function(){
var d=document,uid=0;
function id(p){return p+(++uid)}
/* 1. Live office status (IST, Mon-Sat 8:00-15:00) */
(function(){var t=d.querySelector('.top .w span');if(!t)return;
function run(){var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var h=parseInt(p.hour,10)%24,m=parseInt(p.minute,10),wd=p.weekday,sun=wd==='Sun',open=!sun&&h>=8&&h<15,msg;
if(open)msg='Office open now \u00b7 closes 3 PM';else if(!sun&&h<8)msg='Office opens today at 8 AM';else if(wd==='Sat'||sun)msg='Office opens Monday at 8 AM';else msg='Office opens tomorrow at 8 AM';
var s=d.querySelector('.ons');if(!s){s=d.createElement('span');s.className='ons';s.setAttribute('role','status');t.appendChild(s)}
s.className='ons'+(open?'':' off');s.textContent=msg}
run();setInterval(run,60000)})();
/* 2. Tabs: roles, aria-selected, roving tabindex, arrow keys */
d.querySelectorAll('[data-tabs]').forEach(function(c){
var btns=[].slice.call(c.querySelectorAll('[data-t]')),panels=[].slice.call(c.querySelectorAll('[data-p]'));if(!btns.length)return;
btns[0].parentNode.setAttribute('role','tablist');
btns.forEach(function(b){var p=panels.filter(function(x){return x.getAttribute('data-p')===b.getAttribute('data-t')})[0];
b.setAttribute('role','tab');if(!b.id)b.id=id('tab');if(p){if(!p.id)p.id=id('pnl');b.setAttribute('aria-controls',p.id);p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.setAttribute('tabindex','0')}});
function sync(){btns.forEach(function(b){var on=b.classList.contains('on');b.setAttribute('aria-selected',on);b.setAttribute('tabindex',on?'0':'-1')})}
sync();var mo=new MutationObserver(sync);btns.forEach(function(b){mo.observe(b,{attributes:true,attributeFilter:['class']})});
btns.forEach(function(b,i){b.addEventListener('keydown',function(e){var k=e.key,n=-1;
if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%btns.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+btns.length)%btns.length;else if(k==='Home')n=0;else if(k==='End')n=btns.length-1;
if(n>-1){e.preventDefault();btns[n].focus();btns[n].click()}})})});
/* 3. Toggle buttons (FAQ filter, class picker) */
d.querySelectorAll('[data-filter] .tb,#enq .tb').forEach(function(b){
function s(){b.setAttribute('aria-pressed',b.classList.contains('on'))}s();new MutationObserver(s).observe(b,{attributes:true,attributeFilter:['class']})});
/* 4. Accordion (Sanskar way) */
d.querySelectorAll('[data-acc] .pw').forEach(function(w){var b=w.querySelector('.pr'),p=w.querySelector('.pdw');if(!b||!p)return;
if(!p.id)p.id=id('acc');b.setAttribute('aria-controls',p.id);p.setAttribute('role','region');
function s(){var on=w.classList.contains('on');b.setAttribute('aria-expanded',on);p.setAttribute('aria-hidden',!on)}s();new MutationObserver(s).observe(w,{attributes:true,attributeFilter:['class']})});
/* 5. Enquiry form: labels, validation, live messages */
var f=d.getElementById('enq');
if(f){var n=d.getElementById('fn'),ph=d.getElementById('fp'),msg=d.getElementById('enq-msg');
function bad(el,t){el.setAttribute('aria-invalid','true');msg.className='enq-msg';msg.textContent=t;el.focus()}
function ok(el){el.removeAttribute('aria-invalid')}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#wa,#ml');if(!a)return;
var nm=(n.value||'').trim(),dg=(ph.value||'').replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');ok(n);ok(ph);
var err=null;if(nm.length<2)err=[n,'Please enter the parent\u2019s name.'];else if(!/^[6-9]\d{9}$/.test(dg))err=[ph,'Please enter a valid 10-digit mobile number.'];
if(err){e.preventDefault();e.stopPropagation();bad(err[0],err[1]);return}
msg.className='enq-msg ok';msg.textContent='Thank you. Opening your message now.'},true);
[n,ph].forEach(function(el){el.addEventListener('input',function(){ok(el);msg.textContent=''})})}
/* 6. WhatsApp button */
if(!d.querySelector('.wa-fab')){var a=d.createElement('a');a.className='wa-fab';a.target='_blank';a.rel='noopener';
a.href='https://wa.me/917707090111?text='+encodeURIComponent('Hello, I would like to know about admissions 2027-28 at Sanskar International School Hajipur.');
a.setAttribute('aria-label','WhatsApp us about admissions (opens in a new tab)');
a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.5-6.1c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.7.8-.8 1-.3.200-.6.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.200.6a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3z"/></svg><span>WhatsApp</span>';d.body.appendChild(a)}
/* 7. Parent checklist */
d.querySelectorAll('[data-checklist]').forEach(function(c){var bx=c.querySelectorAll('input[type=checkbox]'),o=c.querySelector('.chk-s'),bar=c.querySelector('.chk-bar i');
function u(){var k=0;bx.forEach(function(b){if(b.checked)k++});var t=k<4?'Keep exploring: tick what you have verified.':k<8?'Good progress. Visit the campus to confirm the rest.':'Well prepared. You are ready to decide with confidence.';
o.textContent=k+' of '+bx.length+' checks done. '+t;bar.style.width=(k/bx.length*100)+'%'}
bx.forEach(function(b){b.addEventListener('change',u)});u()});
/* 8. Escape closes mobile menu; lamp state; decorative marquee; scrollable story region */
var mb=d.getElementById('mb'),nv=d.getElementById('nav');
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv&&nv.classList.contains('open')){mb.click();mb.focus()}});
d.querySelectorAll('.dy').forEach(function(b){var l=b.closest('.lm');function s(){b.setAttribute('aria-pressed',l.classList.contains('on'))}s();new MutationObserver(s).observe(l,{attributes:true,attributeFilter:['class']})});
d.querySelectorAll('.mqw').forEach(function(m){m.setAttribute('aria-hidden','true')});
var mq=window.matchMedia&&matchMedia('(max-width:820px)');
function hz(){d.querySelectorAll('.hzs').forEach(function(h){if(mq&&mq.matches){h.setAttribute('tabindex','0');h.setAttribute('role','region');h.setAttribute('aria-label','Why Sanskar: scrollable story')}else{h.removeAttribute('tabindex');h.removeAttribute('role');h.removeAttribute('aria-label')}})}
hz();if(mq&&mq.addEventListener)mq.addEventListener('change',hz);
})();
