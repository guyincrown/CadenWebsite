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
/* player demo */
var T=225,t=84,play=true,lines=[[0,'Every word lands on time'],[60,'Tap a line to jump there'],[110,'Slowed, sped up, your call'],[160,'Pure black, nothing else'],[200,'Just the sound']],
wv=$('#wv'),bars=[],i,N=44,lyr=$('#lyr');
for(i=0;i<N;i++){var e=document.createElement('i');e.style.height=(18+Math.abs(Math.sin(i*1.7)*Math.cos(i*.45))*82)+'%';wv.appendChild(e);bars.push(e)}
lines.forEach(function(l,k){var p=document.createElement('p');p.textContent=l[1];p.onclick=function(){t=l[0];draw()};lyr.appendChild(p)});
function f(s){s=Math.floor(s);return('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
function draw(){var k=0;lines.forEach(function(l,j){if(t>=l[0])k=j});
bars.forEach(function(x,j){x.classList.toggle('f',j/N<t/T)});
[].forEach.call(lyr.children,function(p,j){p.className=j===k?'on':'';p.style.display=Math.abs(j-k)<=1?'':'none'});
$('#t1').textContent=f(t);$('#t2').textContent=f(t);$('#pg').style.width=(t/T*100)+'%';wv.setAttribute('aria-valuenow',Math.floor(t))}
function seek(x){var r=wv.getBoundingClientRect();t=Math.max(0,Math.min(T-1,(x-r.left)/r.width*T));draw()}
var drag=false;wv.onpointerdown=function(e){drag=true;wv.setPointerCapture(e.pointerId);seek(e.clientX)};wv.onpointermove=function(e){if(drag)seek(e.clientX)};wv.onpointerup=function(){drag=false};
wv.onkeydown=function(e){if(e.key==='ArrowRight'){t=Math.min(T-1,t+5);draw()}if(e.key==='ArrowLeft'){t=Math.max(0,t-5);draw()}};
$('#pp').onclick=function(){play=!play;$('#ppi').innerHTML=play?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M7 4v16l13-8z"/>'};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)play=false,$('#pp').onclick();
setInterval(function(){if(play&&!document.hidden){t+=1;if(t>=T)t=0;draw()}},1000);draw();
})();
