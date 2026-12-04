/* Keep original lessons, worksheets and validation; show one concept at a time. */
(()=>{"use strict";
window.TI8LessonPager=function({host,nav,progress,finishHref,finishLabel}){
 const lessons=[...host.children],links=[...nav.querySelectorAll("a")],count=lessons.length;
 if(!count||links.length!==count)throw Error("Lesson navigation mismatch");
 let active=-1;const mastery=window.TI8Mastery;
 const controls=document.createElement("div");controls.className="ti8-pager";
 controls.innerHTML='<div class="ti8-pager-top"><button type="button" class="ti8-prev">← Anterior</button><span class="ti8-page-count"></span><button type="button" class="ti8-next">Siguiente →</button></div><p class="ti8-pager-notice" role="status" aria-live="polite" hidden></p>';
 host.before(controls);
 const id=Number(location.pathname.match(/unidad-0([1-4])-excel/)?.[1]);if(id){const a=document.createElement("a");a.className="ti8-workshop-link";a.href="../learning-path/?topic="+id+"&view=workshop";a.textContent="Abrir Workshop de la unidad →";controls.append(a)}
 const prev=controls.querySelector(".ti8-prev"),next=controls.querySelector(".ti8-next"),counter=controls.querySelector(".ti8-page-count"),notice=controls.querySelector(".ti8-pager-notice");
 const valid=i=>Number.isInteger(i)&&i>=0&&i<count;
 const fromHash=()=>lessons.findIndex(el=>el.id===location.hash.slice(1));
 function firstPending(){return Math.min(count-1,mastery.firstPending(progress()))}
 function refresh(){const p=progress(),done=mastery.allDone(p);links.forEach((a,i)=>{const unlocked=mastery.allowed(p,i);a.classList.toggle("is-locked",!unlocked);mastery.setLink(a,unlocked);const s=a.querySelector(".journey-status");if(s)s.textContent=!unlocked?"🔒":p[i]?"✓":"↗"});lessons.forEach((el,i)=>{const a=el.querySelector(".study-next-link");if(a){const ok=i===count-1?done:mastery.allowed(p,i+1);a.hidden=!ok;mastery.setLink(a,ok)}});mastery.setLink(controls.querySelector(".ti8-workshop-link"),done);prev.disabled=active<=0;next.disabled=active>=count-1||!mastery.allowed(p,active+1);next.title=next.disabled&&active<count-1?"Aprueba el ejercicio actual para avanzar":"";if(active>=0&&!mastery.allowed(p,active))go(firstPending(),{historyMode:"replace",message:"Debes aprobar los conceptos pendientes en orden."})}
 function go(i,{move=true,historyMode="push",message=""}={}){
  if(!valid(i))return;if(!mastery.allowed(progress(),i)){i=firstPending();historyMode="replace";message="Completa correctamente el ejercicio pendiente para desbloquear el siguiente concepto.";}
  if(active!==i){const old=lessons[active];if(old?.contains(document.activeElement))document.activeElement.blur();}
  active=i;
  lessons.forEach((el,j)=>{el.hidden=j!==i;el.querySelectorAll("video").forEach(v=>{v.preload=j===i?"metadata":"none";if(j!==i)v.pause()})});
  links.forEach((a,j)=>{a.classList.toggle("is-current",j===i);if(j===i)a.setAttribute("aria-current","step");else a.removeAttribute("aria-current")});
  refresh();counter.textContent="Concepto "+(i+1)+" de "+count;
  notice.textContent=message;notice.hidden=!message;
  const hash="#"+lessons[i].id;
  if(historyMode!=="none"&&location.hash!==hash){try{history[historyMode==="replace"?"replaceState":"pushState"](null,"",hash)}catch{}}
  if(move){const h=lessons[i].querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}controls.scrollIntoView({block:"start",behavior:"instant"})}
 }
 function bind(a,i){a.addEventListener("click",e=>{if(!mastery.allowed(progress(),i)){e.preventDefault();go(i);return}if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();go(i)})}
 links.forEach(bind);
 lessons.forEach((el,i)=>{
  const a=el.querySelector(".study-next-link");if(a)bind(a,i+1);
  if(i===count-1){const row=document.createElement("div");row.className="study-continue";const end=document.createElement("a");end.className="study-next-link";end.href=finishHref;end.textContent=finishLabel;row.append(end);el.append(row)}
 });
 prev.onclick=()=>go(active-1);next.onclick=()=>go(active+1);
 function restore(){const i=fromHash();if(valid(i)&&(!mastery.allowed(progress(),i)||i!==active))go(i,{historyMode:"none"});else if(i<0&&!location.hash)go(firstPending(),{historyMode:"none"})}
 window.addEventListener("popstate",restore);window.addEventListener("hashchange",restore);
 const initial=fromHash();go(valid(initial)?initial:firstPending(),{move:false,historyMode:"replace"});
 return {refresh,canCheck(i){return i===active&&mastery.allowed(progress(),i)},approved(i){refresh();if(i!==active)return;const title=lessons[i].querySelector("h2")?.textContent||"Concepto "+(i+1);
  if(progress().every(Boolean)&&i===count-1){notice.textContent="✓ "+title+" aprobado. Completaste todos los conceptos. Puedes repasar o continuar.";notice.hidden=false;return}
  go(i<count-1?i+1:firstPending(),{message:"✓ "+title+" aprobado. Tu avance se guardó. Continúa con este concepto."});
 }};
};
})();