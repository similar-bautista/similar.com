(function(){
var c=document.getElementById('bg'),x=c.getContext('2d'),g=document.querySelector('.glow'),W,H,P=[],m={x:-999,y:-999},D=Math.min(devicePixelRatio||1,2);
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
var n=Math.round(Math.min(110,W*H/14000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25})}
function frame(){x.clearRect(0,0,W,H);
for(var i=0;i<P.length;i++){var p=P[i],dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
if(d<160&&d>0){p.x+=dx/d*(160-d)*.02;p.y+=dy/d*(160-d)*.02}
if(!reduce){p.x+=p.vx;p.y+=p.vy}
if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
x.fillStyle='rgba(212,175,106,.7)';x.beginPath();x.arc(p.x,p.y,1.3,0,6.283);x.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],l=Math.hypot(p.x-q.x,p.y-q.y);
if(l<130){x.strokeStyle='rgba(212,175,106,'+(.16*(1-l/130))+')';x.lineWidth=.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
var ml=Math.hypot(p.x-m.x,p.y-m.y);
if(ml<190){x.strokeStyle='rgba(240,217,154,'+(.4*(1-ml/190))+')';x.lineWidth=.8;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}}
requestAnimationFrame(frame)}
addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;g.style.setProperty('--x',m.x+'px');g.style.setProperty('--y',m.y+'px')},{passive:true});
addEventListener('pointerleave',function(){m.x=m.y=-999});
addEventListener('resize',size);size();frame();
var k=document.querySelector('.clock');for(var h=0;h<24;h++){var e=document.createElement('i');e.style.animationDelay=(h*.15)+'s';k.appendChild(e)}
})();

/* ====== ANIMACIONES ====== */
(function(){var c=document.getElementById('orb');if(!c)return;var x=c.getContext('2d'),D=Math.min(devicePixelRatio||1,2),S,R,t=2,ox=0,oy=0,tx=0,ty=0,vis=true,red=matchMedia('(prefers-reduced-motion: reduce)').matches,V=[],A=[],i,w;
for(i=1;i<18;i++){var la=Math.PI*i/18-Math.PI/2,n=Math.round(36*Math.cos(la))+4;for(var j=0;j<n;j++){var lo=6.2832*j/n;V.push([Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)])}}
function arc(){A.push({a:V[Math.random()*V.length|0],b:V[Math.random()*V.length|0],p:0,s:.006+Math.random()*.006})}for(i=0;i<5;i++)arc();
function size(){S=c.clientWidth||300;c.width=c.height=S*D;x.setTransform(D,0,0,D,0,0);R=S*.34}
function rot(v,y,tl){var X=v[0]*Math.cos(y)+v[2]*Math.sin(y),Z=-v[0]*Math.sin(y)+v[2]*Math.cos(y),Y=v[1]*Math.cos(tl)-Z*Math.sin(tl);Z=v[1]*Math.sin(tl)+Z*Math.cos(tl);return[X,Y,Z]}
function pr(p){var s=1+p[2]*.12;return[S/2+p[0]*R*s,S/2-p[1]*R*s]}
function draw(){ox+=(tx-ox)*.05;oy+=(ty-oy)*.05;var y=t*.25+ox,tl=.35+oy;x.clearRect(0,0,S,S);
var g=x.createRadialGradient(S/2,S/2,R*.2,S/2,S/2,R*1.6);g.addColorStop(0,'rgba(212,175,106,.16)');g.addColorStop(1,'rgba(212,175,106,0)');x.fillStyle=g;x.fillRect(0,0,S,S);
V.forEach(function(v){var p=rot(v,y,tl),q=pr(p),a=.12+.88*(p[2]+1)/2;x.fillStyle='rgba(240,217,154,'+a*.85+')';x.beginPath();x.arc(q[0],q[1],p[2]>0?1.7:1,0,6.283);x.fill()});
for(w=A.length;w--;){var r=A[w];r.p+=r.s;if(r.p>1.3){A.splice(w,1);arc();continue}
for(var k=0;k<14;k++){var u=r.p-k*.018;if(u<0||u>1)continue;var m=[r.a[0]+(r.b[0]-r.a[0])*u,r.a[1]+(r.b[1]-r.a[1])*u,r.a[2]+(r.b[2]-r.a[2])*u],l=Math.hypot(m[0],m[1],m[2])||1,h=1+.28*Math.sin(Math.PI*u);m=[m[0]/l*h,m[1]/l*h,m[2]/l*h];var p=rot(m,y,tl);if(p[2]<-.2)continue;var q=pr(p);x.fillStyle='rgba(255,236,170,'+(1-k/14)+')';x.beginPath();x.arc(q[0],q[1],2.4-k*.12,0,6.283);x.fill()}}
x.strokeStyle='rgba(212,175,106,.35)';x.lineWidth=1;x.beginPath();for(var a=0;a<=64;a++){var th=a/64*6.2832,pp=rot([Math.cos(th)*1.35,0,Math.sin(th)*1.35],y*.5,tl+.5),qq=pr(pp);a?x.lineTo(qq[0],qq[1]):x.moveTo(qq[0],qq[1])}x.stroke();
var t2=t*.8,p2=rot([Math.cos(t2)*1.35,0,Math.sin(t2)*1.35],y*.5,tl+.5),q2=pr(p2);x.fillStyle='#f0d99a';x.beginPath();x.arc(q2[0],q2[1],4,0,6.283);x.fill()}
function frame(){if(vis){t+=.016;draw()}requestAnimationFrame(frame)}
size();addEventListener('resize',function(){size();if(red)draw()});
addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*.9;ty=(e.clientY/innerHeight-.5)*.5},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
if(red)draw();else frame();
})();
(function(){var cs=[].slice.call(document.querySelectorAll('.typed [data-es]')),red=matchMedia('(prefers-reduced-motion: reduce)').matches,run=0;
function go(){var id=++run,lg=document.documentElement.lang==='en'?'en':'es',i=0;cs.forEach(function(p){p.textContent='';p.classList.remove('cur')});
if(red){cs.forEach(function(p){p.textContent=p.dataset[lg]});return}
(function next(){if(id!==run||i>=cs.length)return;var p=cs[i++],s=p.dataset[lg],k=0;p.classList.add('cur');
(function tick(){if(id!==run)return;p.textContent=s.slice(0,++k);if(k<s.length)setTimeout(tick,22);else{p.classList.remove('cur');setTimeout(next,260)}})()})()}
go();new MutationObserver(go).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
(function(){var cs=[].slice.call(document.querySelectorAll('.grid .cell'));if(!cs.length)return;
var I=['M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z','M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5','M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1','M6 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 8.5v7M18 11.5V12a4 4 0 0 1-4 4H8.5'];
cs.forEach(function(c,i){c.insertAdjacentHTML('afterbegin',`<svg viewBox='0 0 24 24' aria-hidden='true'><path pathLength='100' d='${I[i%I.length]}'/></svg>`)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var k=0;function step(){cs.forEach(function(c){c.classList.remove('on')});cs[k++%cs.length].classList.add('on')}step();setInterval(function(){if(!document.hidden)step()},1300);
})();

(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets=[].slice.call(document.querySelectorAll('.band .stat,.always h2,.always p,.sec>h2,.sec>.sub,.projects .card,.services .svc,.flow .fcol,.flow .fmid,.philo>*,.collab h2,.collab>.sub,.collab .cell,.proc .step,.faq details,.contact h2,.contact>.wrap>p,.contact .mail,.contact .channels,.contact .cform'));
  if(reduced||!('IntersectionObserver' in window)){targets.forEach(function(el){el.classList.add('is-visible')});return}
  targets.forEach(function(el,i){el.classList.add('reveal');el.style.setProperty('--reveal-delay',Math.min(i%6,4)*75+'ms')});
  var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(!entry.isIntersecting)return;entry.target.classList.add('is-visible');observer.unobserve(entry.target)})},{threshold:.12,rootMargin:'0px 0px -42px 0px'});
  targets.forEach(function(el){observer.observe(el)});
})();

(function(){
  var meter=document.querySelector('.scroll-meter');
  if(meter){var queued=false;function update(){queued=false;var max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll-progress',max>0?String(scrollY/max):'0')}
    addEventListener('scroll',function(){if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update,{passive:true});update()}
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  document.querySelectorAll('.card,.tcard').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
    el.addEventListener('pointerleave',function(){el.style.removeProperty('--mx');el.style.removeProperty('--my')},{passive:true});
  });
})();