// Lógica de compra y de la calculadora. No contiene textos: cada página trae los suyos en window.TEXTOS.
import { anioPersonal, etiqueta } from './numeros.js';
import { API, origen, medir } from './seguimiento.js';
const T=window.TEXTOS,$=i=>document.getElementById(i);
function datos(){const f=$("fecha").value;if(!f)return null;const[,m,d]=f.split("-").map(Number);return{d,m}}
function calcular(){const x=datos(),r=$("resultado");if(!x){r.textContent=T.faltaFecha;return}
 const n=anioPersonal(x.d,x.m);r.textContent=T.anio(etiqueta(n));medir("calculadora");
 const t=$("tema");if(t){const y=T.anios[n];t.replaceChildren(...[["p","tema1",y[0]],["p","",y[1]]].map(([e,c,v])=>Object.assign(document.createElement(e),{className:c,textContent:v})));$("despues").hidden=false}}
async function comprar(){const a=$("aviso"),b=$("boton-comprar");
 const nombre=$("nombre").value.trim(),x=datos();
 if(!nombre||!x){a.textContent=T.faltanDatos;$(nombre?"fecha2":"nombre2").focus();return}
 const email=$("email2").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){a.textContent=T.faltaEmail;$("email2").focus();return}
 if(!$("confirmo").checked){a.textContent=T.faltaConfirmar;return}
 b.disabled=true;medir("comprar");
 try{
  const r=await fetch(API+"/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({nombre,email,dia:x.d,mes:x.m,idioma:document.documentElement.lang,origen:origen()})});
  const mal=r.status===400?(await r.clone().json()).error:"";if(mal==="nombre"||mal==="email"){a.textContent=mal==="email"?T.faltaEmail:T.nombreInvalido;b.disabled=false;return}
  if(!r.ok)throw new Error("checkout");
  const u=new URL((await r.json()).url);
  if(u.protocol!=="https:"||u.hostname!=="checkout.stripe.com")throw new Error("checkout");
  location.assign(u.href);
 }catch(e){a.textContent=T.errorPago;b.disabled=false}
}
// Los datos se escriben una vez: la calculadora y la compra comparten los mismos campos.
const par=["nombre","fecha"];
for(const i of par)if($(i+"2"))for(const[a,b]of[[i,i+"2"],[i+"2",i]])$(a).addEventListener("input",()=>{$(b).value=$(a).value});
// Al cambiar de idioma o pasar de la calculadora a la compra, lo escrito viaja solo dentro de su navegador y se borra al leerlo.
// Lo que la persona va a comprar, a la vista antes de pagar. La fecha se escribe con el nombre del mes para evitar confusiones.
function repaso(){if(!$("v-nombre"))return;const x=datos();$("v-nombre").textContent=$("nombre2").value.trim()||"—";$("v-email").textContent=$("email2").value.trim()||"—";$("v-fecha").textContent=x?new Date(2024,x.m-1,x.d).toLocaleDateString(document.documentElement.lang==="en"?"en-US":"es-US",{day:"numeric",month:"long"}):"—"}
document.addEventListener("input",repaso);
const K="cic27";
document.querySelectorAll(".idioma a,a[data-lleva]").forEach(e=>e.addEventListener("click",()=>{try{sessionStorage.setItem(K,JSON.stringify([...par.map(i=>$(i)?.value||""),$("email2")?.value||""]))}catch{}}));
try{const g=JSON.parse(sessionStorage.getItem(K)||"null");if(g){sessionStorage.removeItem(K);par.forEach((i,k)=>{for(const j of[i,i+"2"])if($(j))$(j).value=g[k]});if(g[2]&&$("email2"))$("email2").value=g[2];if(g[1])calcular();repaso()}}catch{}
{const p=new URLSearchParams(location.search).get("payment"),s=p==="received"?$("gracias"):p==="cancelled"?$("cancelado"):null;
if(s){if(p==="cancelled")medir("cancelado");s.hidden=false;s.scrollIntoView();s.focus({preventScroll:true});history.replaceState(null,"",location.pathname)}}
window.addEventListener("pageshow",e=>{if(e.persisted&&$("boton-comprar")&&$("pronto")?.hidden!==false)$("boton-comprar").disabled=false});
// Si las ventas están cerradas o el servidor no responde, se dice antes de que alguien llene sus datos.
if($("pronto"))fetch(API+"/estado",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}).then(r=>r.ok?r.json():{}).catch(()=>({})).then(e=>{if(!e.abierto){$("pronto").hidden=false;$("boton-comprar").disabled=true;$("boton-comprar").textContent=T.pronto}});
$("calcular").onclick=calcular;if($("boton-comprar"))$("boton-comprar").onclick=comprar;
// Barra con el precio, solo en el teléfono: sale al pasar el primer botón y se quita al llegar a la compra.
if($("fija")&&"IntersectionObserver"in window){const v={},o=new IntersectionObserver(l=>{for(const e of l)v[e.target.id||"a"]=e.isIntersecting||(!e.target.id&&e.boundingClientRect.top>0);$("fija").hidden=!!(v.a||v.comprar)});v.a=true;o.observe(document.querySelector(".heroe a.boton"));o.observe($("comprar"))}
repaso();
