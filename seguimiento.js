// De dónde llega cada visita. Sin cookies, sin identificar a nadie y sin empresas de publicidad.
// Se recuerda solo canal, medio y campaña, 90 días, en el navegador de la persona. Con «No rastrear» se olvida al cerrar.
export const API=document.querySelector('meta[name="api"]')?.content||"";
const IDI=document.documentElement.lang==="en"?"en":"es",PAG=document.body.dataset.pagina||"",DIAS90=7776e6;
const NO=navigator.globalPrivacyControl||navigator.doNotTrack==="1";
const leer=(s,k)=>{try{return JSON.parse(s().getItem(k))}catch{return null}},poner=(s,k,v)=>{try{s().setItem(k,JSON.stringify(v))}catch{}};
const L=()=>localStorage,S=()=>sessionStorage,caja=NO?S:L;
if(NO)try{localStorage.removeItem("yc_origen")}catch{}
function llegada(){
 const q=new URLSearchParams(location.search),c=q.get("utm_source");
 if(c)return{c:c.slice(0,60),m:(q.get("utm_medium")||"").slice(0,60),k:(q.get("utm_campaign")||"").slice(0,60)};
 let h="";try{h=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,""):""}catch{}
 if(!h||h===location.hostname.replace(/^www\./,"")||h==="checkout.stripe.com")return null;
 const t=[[/(^|\.)google\./,"google","organico"],[/(^|\.)instagram\.com$/,"instagram","enlace"],[/(^|\.)(youtube\.com|youtu\.be)$/,"youtube","enlace"],[/(^|\.)(whatsapp\.com|wa\.me)$/,"whatsapp","mensaje"],[/(^|\.)facebook\.com$/,"facebook","enlace"],[/(^|\.)tiktok\.com$/,"tiktok","enlace"],[/(^|\.)spotify\.com$/,"podcast","spotify"]].find(x=>x[0].test(h));
 return t?{c:t[1],m:t[2],k:""}:{c:"referido:"+h,m:"",k:""};
}
let g=leer(caja,"yc_origen");if(!g||Date.now()-g.t>DIAS90)g=null;
const n=llegada();if(n){if(!g||["c","m","k"].some(x=>g.u[x]!==n[x])){poner(S,"yc_h",{});poner(S,"yc_b",null)} // otra campaña: visita nueva
 g={p:g?.p||n,u:n,t:g?.p?g.t:Date.now()};poner(caja,"yc_origen",g)}
export const origen=()=>({p:g?.p||{c:"directo"},u:g?.u||{c:"directo"},b:leer(S,"yc_b")||"directa"});
// Cada paso cuenta una sola vez por visita, aunque se recargue la página.
export function medir(e){
 const h=leer(S,"yc_h")||{};if(h[e])return;h[e]=1;poner(S,"yc_h",h);
 const o=origen(),t=JSON.stringify({e,i:IDI,p:PAG,u:o.u,b:o.b});
 if(!navigator.sendBeacon?.(API+"/m",t))fetch(API+"/m",{method:"POST",body:t,keepalive:true}).catch(()=>{});
}
document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;if(a.dataset.boton)poner(S,"yc_b",a.dataset.boton);if("cta"in a.dataset)medir("cta");if(/(^|\.)creadordespierto\.com$/.test(a.hostname))medir("comunidad")},true);
medir("visita");if(PAG==="agenda")medir("agenda");
