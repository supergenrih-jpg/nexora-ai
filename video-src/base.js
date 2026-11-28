// Deterministic animation helpers. Each scene defines window.SCENE = {dur, caps, end, render(t)}.
const clamp=(x)=>Math.max(0,Math.min(1,x));
const p=(t,a,b)=>clamp((t-a)/(b-a));
const ease=(x)=>1-Math.pow(1-x,3);
const $=(s)=>document.querySelector(s);
const $$=(s)=>[...document.querySelectorAll(s)];
function show(el,t,a,b=a+.45,dy=14,until=1e9){if(typeof el==="string")el=$(el);const k=ease(p(t,a,b))*(1-ease(p(t,until,until+.4)));el.style.opacity=k;el.style.transform=`translateY(${(1-k)*dy}px)`;return k}
function fade(el,t,a,b=a+.4,until=1e9){if(typeof el==="string")el=$(el);const k=ease(p(t,a,b))*(1-ease(p(t,until,until+.4)));el.style.opacity=k;return k}
function type(el,text,t,a,b){if(typeof el==="string")el=$(el);const n=Math.round(text.length*p(t,a,b));el.textContent=text.slice(0,n);el.style.opacity=t>=a?1:0;return n>=text.length}
function dots(el,t,a,b){if(typeof el==="string")el=$(el);const on=t>=a&&t<b;el.style.display=on?"inline-flex":"none";[...el.children].forEach((d,i)=>d.style.opacity=.3+.7*Math.abs(Math.sin(t*5+i*.7)))}
function frame(){
  const s=window.SCENE;
  document.getElementById("top").innerHTML=`<div class="brand"><svg width="26" height="26" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="la" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#19E3FF"/><stop offset="1" stop-color="#2F6BFF"/></linearGradient><linearGradient id="lb" x1="32" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#FF2BD6"/><stop offset="1" stop-color="#7A3DFF"/></linearGradient></defs><path d="M6 26 C6 12, 13 6, 18 12 S 26 20, 26 6" stroke="url(#la)" stroke-width="3" stroke-linecap="round"/><path d="M6 6 C10 16, 14 24, 20 20 S 26 14, 26 26" stroke="url(#lb)" stroke-width="3" stroke-linecap="round"/></svg>Nexora <span style="color:#8d96ae;font-weight:500">AI</span></div><div class="svc">${s.title}</div>`;
  document.getElementById("end").innerHTML=`<div class="t">${s.title}</div><div class="s">${s.tagline}</div><div class="u">nexora-ai</div>`;
}
window.setT=function(t){
  const s=window.SCENE;
  s.render(t);
  // captions
  const c=s.caps.find(c=>t>=c[0]&&t<c[1])||s.caps[s.caps.length-1];
  const cap=$("#cap");
  cap.innerHTML=`<span class="tag ${c[2]}">${{pain:"The problem",sol:"The solution",res:"The result"}[c[2]]}</span><span class="txt">${c[3]}</span>`;
  const k=Math.min(ease(p(t,c[0],c[0]+.35)),1);
  cap.style.opacity=k*(1-p(t,s.end-.3,s.end));
  $("#bar").style.width=(t/s.dur*100)+"%";
  fade("#end",t,s.end,s.end+.5);
};
document.addEventListener("DOMContentLoaded",()=>{frame();setT(0)});
