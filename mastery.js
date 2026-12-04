/* Local pedagogical mastery, not server authorization. */
(function(root){"use strict";
const key="ijr-ti8-learning-path-v1",counts=[7,5,5,5,3,3,3,3,3,3,3,3];
function read(k,fallback){try{return JSON.parse(localStorage.getItem(k)||"null")??fallback}catch{return fallback}}
function flags(raw,n){return Array.from({length:n},(_,i)=>Array.isArray(raw)&&raw[i]===true)}
function firstPending(values){const i=values.findIndex(v=>v!==true);return i<0?values.length:i}
function allowed(values,index){return Number.isInteger(index)&&index>=0&&index<values.length&&index<=firstPending(values)}
function allDone(values){return values.length>0&&firstPending(values)===values.length}
function theory(id){const n=counts[id-1];if(!n)return[];if(id<=4)return flags(read(id===1?"ijr-ti8-excel-practice-v3":"ijr-ti8-module-"+id+"-progress-v1",[]),n);return flags(read(key,{})?.[id]?.theoryMastery?.done,n)}
function workshop(id){return flags(read(key,{})?.[id]?.workshop?.done,3)}
function stats(id){const t=theory(id),w=workshop(id);return{theory:t,workshop:w,theoryComplete:allDone(t),done:allDone(t)&&allDone(w),percent:Math.round(100*[...t,...w].filter(Boolean).length/(t.length+w.length)),available:true}}
function theoryUrl(id,prefix="../"){return id<=4?prefix+"unidad-0"+id+"-excel/":prefix+"learning-path/?topic="+id+"&view=theory"}
function setLink(a,enabled){if(!a)return;if(!enabled){if(a.hasAttribute("href"))a.dataset.masteryHref=a.getAttribute("href");a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.tabIndex=-1}else{if(a.dataset.masteryHref){a.setAttribute("href",a.dataset.masteryHref);delete a.dataset.masteryHref}a.setAttribute("aria-disabled","false");a.tabIndex=0}}
root.TI8Mastery={key,flags,firstPending,allowed,allDone,theory,workshop,stats,theoryUrl,setLink};
})(globalThis);