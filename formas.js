// Suscripción voluntaria, encuesta y baja. Ninguna hace falta para comprar.
import { API, origen } from './seguimiento.js';
const $=i=>document.getElementById(i),T=window.FORMAS,idioma=document.documentElement.lang;
const mandar=async(r,d)=>{const x=await fetch(API+r,{method:"POST",body:JSON.stringify({...d,idioma})});if(!x.ok)throw Error((await x.json().catch(()=>({}))).error)};
let enc={};
$("f-sus")?.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,a=$("a-sus"),b=f.querySelector("button"),o=origen();
 if(!f.acepta.checked){a.textContent=T.acepta;return}
 const[,m,d]=($("fecha")?.value||"").split("-").map(Number);b.disabled=true;
 try{await mandar("/suscribir",{email:f.email.value,nombre:$("nombre")?.value||"",acepta:true,aceptaFecha:!!f.aceptaFecha?.checked,dia:d,mes:m,web:f.web.value,p:o.p,u:o.u,b:o.b,...enc});f.replaceChildren(Object.assign(document.createElement("p"),{className:"listo",textContent:T.listo}))}
 catch(x){a.textContent=x.message==="email"?T.email:T.error;b.disabled=false}});
$("f-enc")?.addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(e.target),a=$("a-enc"),b=e.target.querySelector("button"),v=k=>f.get(k)===null?null:Number(f.get(k)),d={area:v("area"),traba:v("traba"),comunidad:v("comunidad"),sentir:f.get("sentir")};
 if(d.area===null&&d.traba===null&&d.comunidad===null&&!d.sentir.trim()){a.textContent=T.vacia;return}b.disabled=true;
 try{await mandar("/guardar-encuesta",{...d,web:f.get("web"),u:origen().u});enc={area:d.area,comunidad:d.comunidad};e.target.hidden=true;$("enc-gracias").hidden=false;if(d.comunidad===0||d.comunidad===1)$("enc-com").hidden=false;$("enc-gracias").scrollIntoView()}
 catch{a.textContent=T.error;b.disabled=false}});
$("f-pos")?.addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(e.target),a=$("a-pos"),b=e.target.querySelector("button"),d=Object.fromEntries(["motivo","antes","espera","dificultad","valioso"].map(k=>[k,f.get(k)===null?null:Number(f.get(k))])),t=f.get("texto");
 if(Object.values(d).every(x=>x===null)&&!t.trim()){a.textContent=T.vacia;return}b.disabled=true;
 try{await mandar("/guardar-encuesta",{tipo:"compra",...d,texto:t,web:f.get("web"),u:origen().u});e.target.hidden=true;$("pos-gracias").hidden=false;$("pos-gracias").scrollIntoView()}catch{a.textContent=T.error;b.disabled=false}});
const c=new URLSearchParams(location.search).get("c");
if($("b-baja")){if(c){history.replaceState(null,"",location.pathname);$("b-baja").onclick=async()=>{try{await mandar("/dar-de-baja",{c});$("baja-si").hidden=false;$("baja-no").hidden=true}catch{$("a-baja").textContent=T.error}}}else{$("b-baja").hidden=true;$("a-baja").textContent=T.sinEnlace}}
