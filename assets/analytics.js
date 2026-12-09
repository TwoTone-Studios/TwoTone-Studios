/* Cookieless visitor tracking: no cookies, no stored ID. Sends the page, where people came from, how far they scroll, what they tap and where they stop. A rough location is worked out on the server. */
(function(){try{
if(navigator.doNotTrack==='1')return;if(!/twotonestudios\.co\.uk$/.test(location.hostname))return;
var U='https://onoff.garment-studio-sach.workers.dev/pub/hit/twotone',P=location.pathname,Q=[],sc={},started=0,done=0,lastF='',eN=0,clk=[],vis=Date.now(),eng=0;
function post(o){var b=JSON.stringify(o);try{if(navigator.sendBeacon)navigator.sendBeacon(U,new Blob([b],{type:'text/plain'}));else fetch(U,{method:'POST',body:b,keepalive:true,headers:{'Content-Type':'text/plain'}})}catch(e){}}
function add(e,l,v){if(eN>=60)return;eN++;Q.push({e:e,l:String(l||'').slice(0,80),v:v==null?'':v,p:P});if(Q.length>=15)flush()}
function flush(){if(!Q.length)return;var q=Q;Q=[];post({t:'ev',ev:q})}
post({p:P,r:document.referrer,u:location.search.slice(0,200)});
if(/not found/i.test(document.title)){var rf='';try{rf=document.referrer?new URL(document.referrer).hostname:'direct'}catch(e){}add('notfound',rf)}
function lab(el){var t=(el.getAttribute('aria-label')||el.textContent||el.title||'').replace(/\s+/g,' ').trim();if(!t){var im=el.querySelector('img[alt]');t=im?im.alt:''}return t.slice(0,40)||'(no text)'}
function where(el){return el.closest('header,nav')?'menu':el.closest('footer')?'footer':'page'}
document.addEventListener('click',function(ev){try{var t=ev.target,el=t.closest&&t.closest('a,button,[role=button],summary');var now=Date.now();clk.push({x:ev.clientX,y:ev.clientY,t:now});clk=clk.filter(function(c){return now-c.t<1000});if(clk.length>=3){var c0=clk[0];if(clk.every(function(c){return Math.abs(c.x-c0.x)<40&&Math.abs(c.y-c0.y)<40})){add('rage',el?lab(el):(t.tagName||'').toLowerCase());clk=[]}}
if(!el)return;var h=el.getAttribute('href')||'';if(/^mailto:/.test(h))add('contact','email');else if(/^tel:/.test(h))add('contact','phone');else if(/^https?:/.test(h)&&h.indexOf(location.hostname)<0){var oh='';try{oh=new URL(h).hostname}catch(e){}add('out',oh)}
add('click',lab(el),where(el))}catch(e){}},true);
function mx(){var d=document.documentElement,h=Math.max(d.scrollHeight-innerHeight,1),p=Math.round(Math.min(100,(scrollY||d.scrollTop)/h*100));[25,50,75,100].forEach(function(m){if(p>=m&&!sc[m]){sc[m]=1;add('scroll',m)}})}
addEventListener('scroll',function(){mx()},{passive:true});
try{var seen={};var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!seen[x.target.id]){seen[x.target.id]=1;add('section',x.target.id)}})},{threshold:.35});['shop','offers','studio','why','quote'].forEach(function(id){var e=document.getElementById(id);if(e)io.observe(e)})}catch(e){}
document.addEventListener('focusin',function(ev){var f=ev.target&&ev.target.closest&&ev.target.closest('#qf');if(!f)return;if(!started){started=1;add('form_start','')}lastF=ev.target.id||ev.target.name||ev.target.tagName.toLowerCase()});
try{var qo=document.getElementById('qok');if(qo)new MutationObserver(function(){if(done)return;if(qo.style.display==='block'){done=1;add('form_submit','');flush()}}).observe(qo,{attributes:true,attributeFilter:['style']})}catch(e){}
addEventListener('error',function(e){if(/clarity|beacon|extension/i.test(String(e.filename||'')))return;add('error',(e.message||'error')+' @'+String(e.filename||'').split('/').pop()+':'+(e.lineno||0))});
function tick(){if(document.visibilityState==='visible'){eng+=Date.now()-vis}vis=Date.now()}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){tick();end()}else{vis=Date.now()}});
addEventListener('pagehide',function(){tick();end()});
var ended=0;function end(){if(ended)return;ended=1;var s=Math.min(600,Math.round(eng/1000));if(s>0)add('time','',s);if(started&&!done)add('form_abandon',lastF);flush();setTimeout(function(){ended=0;eng=0;started=started&&!done},0)}
setInterval(function(){if(document.visibilityState==='visible')tick()},5000);
}catch(e){}})();
