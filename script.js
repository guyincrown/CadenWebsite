/* Set your Caden HQ invite here; Discord buttons use it once filled in. */
var DISCORD_INVITE="https://discord.gg/mgQuzk63PJ";
(function(){
var $=function(s){return document.querySelector(s)},all=function(s){return[].slice.call(document.querySelectorAll(s))};
if(DISCORD_INVITE)all('.js-discord').forEach(function(a){a.href=DISCORD_INVITE});
var b=$('.burger'),n=$('#nav');
b.onclick=function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))};
n.onclick=function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}};
all('.tabs button').forEach(function(t){t.onclick=function(){all('.tabs button').forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);$('#'+x.getAttribute('aria-controls')).hidden=!on})}});
all('[data-copy]').forEach(function(c){c.onclick=function(){var v=c.dataset.copy,o=c.textContent,d=function(){c.textContent='Copied';setTimeout(function(){c.textContent=o},1400)};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(d,d);else{var a=document.createElement('textarea');a.value=v;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();d()}}});
var io='IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(io){var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}})},{threshold:.1});all('.rv').forEach(function(e){ob.observe(e)})}else all('.rv').forEach(function(e){e.classList.add('in')});
/* player: real audio, waveform decoded from the file */
var au=$('#au'),T=172,play=false,wv=$('#wv'),bars=[],N=44,lyr=$('#lyr'),ph=$('.phone'),i,
L=[];
function build(){lyr.innerHTML='';L.forEach(function(l,k){var p=document.createElement('p');p.textContent=l.s;p.onclick=function(){au.currentTime=l.t;draw()};lyr.appendChild(p)})}
function demo(){L=['Every word lands on time','Tap a line to jump there','Slowed, sped up, your call','Pure black, nothing else','Just the sound'].map(function(s,k){return{t:k*T/5,s:s}});build()}
for(i=0;i<N;i++){var e=document.createElement('i');e.style.height=(18+Math.abs(Math.sin(i*1.7)*Math.cos(i*.45))*82)+'%';wv.appendChild(e);bars.push(e)}
demo();
/* optional synced lyrics: drop your own her.lrc next to index.html */
fetch('her.lrc').then(function(r){return r.ok?r.text():Promise.reject()}).then(function(x){var o=[];x.split(/\r?\n/).forEach(function(ln){var m=/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.+)$/.exec(ln.trim());if(m)o.push({t:+m[1]*60+ +m[2],s:m[3],real:1})});if(o.length){L=o.sort(function(p,q){return p.t-q.t});build();draw()}}).catch(function(){});
function f(s){s=Math.floor(s||0);return('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
function draw(){var t=au.currentTime||0,k=0;L.forEach(function(l,n){if(t>=l.t)k=n});
bars.forEach(function(x,j){x.classList.toggle('f',j/N<t/T)});
[].forEach.call(lyr.children,function(p,j){p.className=j===k?'on':'';p.style.display=Math.abs(j-k)<=1?'':'none'});
$('#t1').textContent=$('#t2').textContent=f(t);$('#pg').style.width=(t/T*100)+'%';wv.setAttribute('aria-valuenow',Math.floor(t))}
au.onloadedmetadata=function(){T=au.duration||T;if(L.length===5&&!L[0].real)demo();wv.setAttribute('aria-valuemax',Math.floor(T));all('.du').forEach(function(d){d.textContent=f(T)});draw()};
au.ontimeupdate=draw;au.onended=function(){set(false);au.currentTime=0;draw()};
function set(p){play=p;ph.classList.toggle('playing',p);$('#ppi').innerHTML=p?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M7 4v16l13-8z"/>'}
$('#pp').onclick=function(){if(au.paused){var r=au.play();if(r&&r.catch)r.catch(function(){});set(true)}else{au.pause();set(false)}};
function seek(x){var r=wv.getBoundingClientRect();au.currentTime=Math.max(0,Math.min(T-.5,(x-r.left)/r.width*T));draw()}
var drag=false;wv.onpointerdown=function(e){drag=true;wv.setPointerCapture(e.pointerId);seek(e.clientX)};wv.onpointermove=function(e){if(drag)seek(e.clientX)};wv.onpointerup=function(){drag=false};
wv.onkeydown=function(e){if(e.key==='ArrowRight')au.currentTime=Math.min(T-.5,au.currentTime+5);if(e.key==='ArrowLeft')au.currentTime=Math.max(0,au.currentTime-5);draw()};
set(false);draw();
/* real waveform from the track (needs http/https; falls back to the static bars) */
try{fetch('her.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){var C=window.AudioContext||window.webkitAudioContext,c=new C();return c.decodeAudioData(b).then(function(a){var d=a.getChannelData(0),s=Math.floor(d.length/N),m=0,v=[];for(var k=0;k<N;k++){var x=0;for(var q=k*s;q<(k+1)*s;q+=64)x+=Math.abs(d[q]);v.push(x);if(x>m)m=x}bars.forEach(function(el,k){el.style.height=(12+v[k]/m*88)+'%'});c.close()})}).catch(function(){})}catch(e){}
/* pause loops when off-screen */
if('IntersectionObserver'in window){var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})});all('.mq,.phone').forEach(function(e){po.observe(e)})}
})();
