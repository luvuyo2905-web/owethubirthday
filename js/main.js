const $=i=>document.getElementById(i),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,cv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
/* sky + fireworks */
const sk=$("sky"),sc=sk.getContext("2d"),fx=$("fx"),fc=fx.getContext("2d");let st=[],P=[];
function rs(){sk.width=fx.width=innerWidth;sk.height=fx.height=innerHeight}
for(let i=0;i<100;i++)st.push({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.3,p:Math.random()*6});
function tw(t){sc.clearRect(0,0,sk.width,sk.height);sc.fillStyle=cv("--star");st.forEach(a=>{sc.globalAlpha=.2+.45*Math.abs(Math.sin(t/900+a.p));sc.beginPath();sc.arc(a.x*sk.width,a.y*sk.height,a.r,0,6.3);sc.fill()});if(!reduce)requestAnimationFrame(tw)}
function burst(x,y,k){const h=28+Math.random()*24,q=reduce?8:(k||50);for(let i=0;i<q;i++){const a=Math.random()*6.283,v=1+Math.random()*5;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,h:h+Math.random()*40,r:7+Math.random()*9,t:i%3==0})}}
function lp(){fc.clearRect(0,0,fx.width,fx.height);P=P.filter(p=>p.l>0);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.985;p.l-=.011;fc.globalAlpha=Math.max(p.l,0);fc.fillStyle="hsl("+p.h+",32%,72%)";if(p.t){fc.font=p.r*1.6+"px serif";fc.fillText("♥",p.x,p.y)}else{fc.beginPath();fc.arc(p.x,p.y,p.r/4,0,6.3);fc.fill()}});requestAnimationFrame(lp)}
function show(k){for(let i=0;i<(reduce?2:k);i++)setTimeout(()=>burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.4)),i*380)}
rs();addEventListener("resize",()=>{rs();tw(0)});tw(0);lp();
/* happy birthday melody (public domain) */
let ac,cur=null,songOn=false;function stopMelody(){try{if(cur){cur.gain.setValueAtTime(0,ac.currentTime);cur.disconnect();cur=null}}catch(e){}}function play(){if(songOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();stopMelody();cur=ac.createGain();cur.connect(ac.destination);const N={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3},m=[["C",.75],["C",.25],["D",1],["C",1],["F",1],["E",2],["C",.75],["C",.25],["D",1],["C",1],["G",1],["F",2],["C",.75],["C",.25],["c",1],["A",1],["F",1],["E",1],["D",1],["B",.75],["B",.25],["A",1],["F",1],["G",1],["F",2]];let t=ac.currentTime+.1;m.forEach(([k,d])=>{const o=ac.createOscillator(),g=ac.createGain(),l=d*.42;o.type="triangle";o.frequency.value=N[k];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(cur);o.start(t);o.stop(t+l+.05);t+=l})}catch(e){}}
/* seal */
let done=false;
function opn(){if(done)return;done=true;$("env").classList.add("open");const r=$("env").getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.6,60);play();show(7);
$("pre").textContent="Happy birthday,";$("sub").textContent="My love. Keep scrolling.";
setTimeout(()=>{$("main").hidden=false;$("main").scrollIntoView({behavior:"smooth"})},2800)}
$("seal").onclick=opn;$("env").onclick=opn;$("seal").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();opn()}};
/* stars */
(function(){const ids=[1,4,6,9,11,14],pts=[];let s="";
for(let i=0;i<16;i++){const t=i*Math.PI/8;pts.push([150+8.3*16*Math.pow(Math.sin(t),3),138-8.3*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))])}
s+='<polyline points="'+pts.concat([pts[0]]).map(p=>p.join(",")).join(" ")+'" fill="none" stroke="var(--gold)" stroke-opacity=".5" stroke-width="1"/>';
pts.forEach((p,i)=>{const k=ids.indexOf(i);s+=k<0?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.4" fill="var(--gold)"/>':'<g class="ms" tabindex="0" role="button" aria-label="Memory: '+C.mem[k]+'" data-k="'+k+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="var(--rose)" opacity=".35"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="var(--rose)" stroke="var(--on)" stroke-width="1.5"/></g>'});
$("hs").innerHTML=s;
document.querySelectorAll(".ms").forEach(g=>{const f=()=>{const m=$("mem");m.innerHTML="";const e=document.createElement("span");e.className="sc";e.style.fontSize="2rem";e.textContent=C.mem[g.dataset.k];m.appendChild(e);const r=g.getBoundingClientRect();burst(r.left+r.width/2,r.top,18)};g.onclick=f;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}})})();
/* story */
C.photos.forEach(([src,cap],i)=>{const f=document.createElement("figure");f.className="pol";f.style.setProperty("--r",[-2,1.5,-1,2,-1.5][i%5]+"deg");const im=new Image();im.src=src;im.alt=cap;im.loading="lazy";const c=document.createElement("figcaption");c.textContent=cap;f.append(im,c);$("roll").appendChild(f)});
/* petals */
(function(){let s='<circle cx="150" cy="150" r="14" fill="var(--gold)"/>',left=5;
C.why.forEach((w,i)=>{s+='<g class="pt" tabindex="0" role="button" aria-label="Petal: '+w[0]+'" data-i="'+i+'" transform="rotate('+(i*72)+' 150 150)"><ellipse cx="150" cy="78" rx="30" ry="62" fill="'+(i%2?"var(--rose)":"var(--gold)")+'" stroke="var(--on)" stroke-width="1.5"/></g>'});
$("fl").innerHTML=s;
document.querySelectorAll(".pt").forEach(g=>{const f=()=>{const w=C.why[g.dataset.i],m=$("why");if(!g.classList.contains("rd")){g.classList.add("rd");left--}m.innerHTML="";const a=document.createElement("span"),b=document.createElement("span");a.className="sc";a.style.cssText="font-size:2.1rem;color:var(--rose);display:block";a.textContent=w[0];b.textContent=w[1];m.append(a,b);if(!left)setTimeout(()=>{m.textContent="And I could go on forever.";show(4)},4200)};g.onclick=f;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}})})();
/* cake */
(function(){const n=4,cl=["#c9b79c","#a89a86","#d8cbb6","#8f8271"];let s='<svg viewBox="0 0 240 200" aria-label="Cake with four candles"><ellipse cx="120" cy="186" rx="108" ry="10" fill="#000" opacity=".15"/><rect x="20" y="130" width="200" height="54" rx="14" fill="#7d6a58"/><rect x="20" y="130" width="200" height="20" rx="10" fill="#f1e9dc"/><rect x="45" y="92" width="150" height="42" rx="12" fill="#a89580"/><rect x="45" y="92" width="150" height="16" rx="8" fill="#faf5ec"/>';
for(let i=0;i<n;i++){const x=70+i*33.3;s+='<g class="candle" tabindex="0" role="button" aria-label="Candle '+(i+1)+'"><rect x="'+(x-5)+'" y="52" width="10" height="42" rx="3" fill="'+cl[i]+'"/><path class="fm" d="M'+x+' 20C'+(x+11)+' 33 '+(x+8)+' 50 '+x+' 50C'+(x-8)+' 50 '+(x-11)+' 33 '+x+' 20Z" fill="#ffb454"/><path class="fm" d="M'+x+' 34C'+(x+5)+' 41 '+(x+3)+' 49 '+x+' 49C'+(x-3)+' 49 '+(x-5)+' 41 '+x+' 34Z" fill="#fff4b0"/></g>'}
$("cake").innerHTML=s+"</svg>";let o=0;
document.querySelectorAll(".candle").forEach(g=>{const f=()=>{if(g.classList.contains("out"))return;g.classList.add("out");o++;const r=g.getBoundingClientRect();burst(r.left+r.width/2,r.top,12);if(o==n){$("wl").textContent="Now make a wish and write it down.";$("wb").classList.add("on");play()}};g.onclick=f;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}})})();
$("rel").onclick=()=>{const l=document.createElement("div");l.className="lan";document.body.appendChild(l);setTimeout(()=>l.remove(),9500);$("wt").value="";$("wl").textContent="Your wish is floating up to the stars. May every one come true.";$("rel").hidden=true;$("wt").hidden=true;show(4)};
/* letter */
$("open").onclick=function(){this.hidden=true;const p=$("paper");p.classList.add("open");show(3);let q=0;
const els=C.letter.map(([k,t])=>{const e=document.createElement("p");if(k!="p")e.className=k;p.appendChild(e);return[e,Array.from(t)]});
function end(){els.forEach(([e,a])=>e.textContent=a.join(""));$("big").style.display="block";$("big").textContent="Happy birthday, my babey.";show(8)}
if(reduce){end();return}
let i=0,j=0;(function k(){if(i>=els.length){end();return}const[e,a]=els[i];j+=2;e.textContent=a.slice(0,j).join("");if(j>=a.length){i++;j=0;setTimeout(k,260)}else setTimeout(k,22)})();
p.onclick=end};
$("again").onclick=()=>{play();show(8)};

/* optional lock screen with countdown (set unlockAt in data.js) */
(function(){if(!C.unlockAt)return;const t=new Date(C.unlockAt).getTime();if(!(t>Date.now()))return;
const L=document.createElement("div");L.id="lock";L.innerHTML='<div><p class="it">Not just yet…</p><h2>A letter is waiting</h2><p class="lede" id="cd"></p></div>';document.body.appendChild(L);document.body.style.overflow="hidden";
const tk=()=>{const d=t-Date.now();if(d<=0){L.remove();document.body.style.overflow="";return}const s=Math.floor(d/1e3);$("cd").textContent=Math.floor(s/86400)+"d "+Math.floor(s%86400/3600)+"h "+Math.floor(s%3600/60)+"m "+s%60+"s";setTimeout(tk,1000)};tk()})();

/* our song: hidden YouTube player, controlled by the Play button */
let yp=null,ypReady=false,want=false;
$("ytl").href="https://www.youtube.com/watch?v="+C.songId;
function songUI(on){songOn=on;document.querySelector(".vin").classList.toggle("go",on);$("playSong").textContent=on?"Pause our song":"Play our song"}
window.onYouTubeIframeAPIReady=function(){yp=new YT.Player("ytp",{videoId:C.songId,width:"220",height:"220",playerVars:Object.assign({playsinline:1,controls:0,rel:0},location.protocol.indexOf("http")==0?{origin:location.origin}:{}),events:{
onReady:()=>{ypReady=true;if(want){want=false;yp.playVideo()}},
onStateChange:e=>{if(e.data===1){stopMelody();songUI(true)}else if(e.data===2||e.data===0)songUI(false)},
onError:()=>{ypReady=false;want=false;songUI(false);$("ytl").textContent="Couldn’t play here. Tap to open the song on YouTube";$("ytl").style.fontWeight="700"}}})};
const ys=document.createElement("script");ys.src="https://www.youtube.com/iframe_api";document.head.appendChild(ys);
$("playSong").onclick=function(){stopMelody();if(!yp){want=true;this.textContent="Loading…";return}if(!ypReady){want=true;return}songOn?yp.pauseVideo():yp.playVideo()};
