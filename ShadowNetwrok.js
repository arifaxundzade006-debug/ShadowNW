/* ==========================================
   ShadowNetwork Premium JS
   PART 6/8
========================================== */

const SERVER = "locations-vowel.gl.joinmc.link";

/* ===========================
   IP KOPYALAMA
=========================== */

const copyBtn = document.getElementById("copyIP");

if(copyBtn){

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(SERVER);

const oldText = copyBtn.innerHTML;

copyBtn.innerHTML =
'<i class="fa-solid fa-check"></i> IP Kopyalandı';

copyBtn.style.background="#22c55e";

setTimeout(()=>{

copyBtn.innerHTML = oldText;

copyBtn.style.background="";

},2000);

});

}

/* ===========================
   SERVER STATUS
=========================== */

async function updateServer(){

try{

const response = await fetch(
`https://api.mcstatus.io/v2/status/java/${SERVER}`
);

const data = await response.json();

if(data.online){

document.getElementById("status").innerHTML="🟢 Aktif";

document.getElementById("online").innerHTML=
`${data.players.online} / ${data.players.max}`;

document.getElementById("version").innerHTML=
data.version.name_clean;

document.getElementById("ping").innerHTML=
data.latency+" ms";

}else{

document.getElementById("status").innerHTML="🔴 Kapalı";

document.getElementById("online").innerHTML="0 / 0";

document.getElementById("version").innerHTML="-";

document.getElementById("ping").innerHTML="-";

}

}catch(err){

document.getElementById("status").innerHTML="⚠️ Hata";

document.getElementById("online").innerHTML="-";

document.getElementById("version").innerHTML="-";

document.getElementById("ping").innerHTML="-";

console.log(err);

}

}

updateServer();

setInterval(updateServer,30000);
/* ==========================================
   SCROLL ANIMATION
========================================== */

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

document.querySelectorAll(".card,.staff,.stat,#discord").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

/* ==========================================
   MOUSE GLOW
========================================== */

const glow=document.createElement("div");

glow.className="mouseGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

/* ==========================================
   CARD LIGHT EFFECT
========================================== */

document.querySelectorAll(".card,.staff").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,

rgba(168,85,247,.30),

rgba(255,255,255,.08))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="rgba(255,255,255,.08)";

});

});

/* ==========================================
   HERO LOGO ROTATE
========================================== */

const hero=document.querySelector(".heroLogo");

setInterval(()=>{

hero.animate([

{

transform:"rotate(0deg) translateY(0px)"

},

{

transform:"rotate(8deg) translateY(-15px)"

},

{

transform:"rotate(0deg) translateY(0px)"

}

],{

duration:3000

});

},6000);

/* ==========================================
   RANDOM FLOAT
========================================== */

setInterval(()=>{

document.querySelectorAll(".card").forEach(card=>{

card.animate([

{

transform:"translateY(0px)"

},

{

transform:"translateY(-6px)"

},

{

transform:"translateY(0px)"

}

],{

duration:2500+Math.random()*1000

});

});

},5000);
/* ===========================
   LOADING EFFECT
=========================== */

window.addEventListener("load",()=>{

document.body.style.opacity="0";

document.body.style.transition="opacity .8s";

setTimeout(()=>{

document.body.style.opacity="1";

},50);

});

/* ===========================
   RANDOM STARS
=========================== */

for(let i=0;i<40;i++){

const star=document.createElement("div");

star.style.position="fixed";

star.style.width="2px";

star.style.height="2px";

star.style.background="white";

star.style.borderRadius="50%";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.opacity=Math.random();

star.style.pointerEvents="none";

star.style.zIndex="-2";

star.animate([

{

opacity:.2

},

{

opacity:1

},

{

opacity:.2

}

],{

duration:1500+Math.random()*4000,

iterations:Infinity

});

document.body.appendChild(star);

}