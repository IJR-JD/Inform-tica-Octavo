(()=>{"use strict";
const normalize=x=>String(x??"").trim().normalize("NFC").toLocaleUpperCase("es").replace(/\s+/g,"");
const canon=x=>normalize(x).replace(/\bSUM\(/g,"SUMA(").replace(/\bAVERAGE\(/g,"PROMEDIO(").replace(/\bCOUNTIF\(/g,"CONTAR.SI(");
function sheet(item,cells,core=globalThis.TI8Excel){const failures=[];for(const [ref,target] of Object.entries(item.targets)){const raw=String(cells[ref]??"").trim();const evaluated=core.evaluate(cells,ref,{cols:5,rows:6});const actual=evaluated.value;if(!raw||evaluated.error){failures.push(ref+": completa o corrige el dato.");continue}if(target.formula&&canon(raw)!==canon(target.formula)){failures.push(ref+": usa las referencias y función solicitadas, no un resultado fijo.");continue}if(typeof target.value==="number"?typeof actual!=="number"||Math.abs(actual-target.value)>1e-8:normalize(actual)!==normalize(target.value))failures.push(ref+": el resultado no coincide con los datos del reto.");}return failures}
function choice(item,input){return Number.isInteger(input)&&input===item.answer?[]:["Revisa la teoría y compara las alternativas."]}
function parse(code){const template=document.createElement("template");template.innerHTML=code;return template.content}
function styles(root){const rules=[];for(const el of root.querySelectorAll("style")){try{const sheet=new CSSStyleSheet();sheet.replaceSync(el.textContent);for(const r of sheet.cssRules)if(r.type===1)rules.push(r)}catch{}}return rules}
function cssValue(rules,selector,property){
 const matching=rules.filter(r=>r.selectorText.split(",").map(x=>x.trim()).includes(selector));let value="",important=false;
 for(const r of matching){
  const style=r.style;
  for(let i=0;i<style.length;i++){
   const name=style[i],raw=style.getPropertyValue(name).trim();let candidate=null;
   if(name===property)candidate=raw;
   else if(property==="padding-top"&&name==="padding")candidate=raw.split(/\s+/)[0]||"";
   else if(property==="border-top-style"&&["border","border-top","border-style"].includes(name)){
    const words=raw.split(/\s+/),styleWords=["none","hidden","dotted","dashed","solid","double","groove","ridge","inset","outset"];
    candidate=name==="border-style"?words[0]||"":words.find(x=>styleWords.includes(x.toLowerCase()))||"none";
   }
   if(candidate===null)continue;const priority=style.getPropertyPriority(name)==="important";if(!important||priority){value=candidate;important=priority}
  }
 }
 return value;
}
function criterion(value,expected){if(expected==="nonempty")return !!value;if(expected==="min24"||expected==="min12")return /^\d+(\.\d+)?px$/.test(value)&&parseFloat(value)>=(expected==="min24"?24:12);if(expected==="range600900")return /^\d+(\.\d+)?px$/.test(value)&&parseFloat(value)>=600&&parseFloat(value)<=900;return value===expected}
function code(item,source){if(typeof source!=="string"||source.length>16000)return["Código demasiado largo."];const root=parse(source),rules=styles(root);const problems=[];if(root.querySelector("script,iframe,object,embed,link,meta,form,img")||[...root.querySelectorAll("*")].some(el=>[...el.attributes].some(a=>/^on/i.test(a.name))))problems.push("El laboratorio admite únicamente HTML y CSS básicos sin scripts ni recursos externos.");for(const [type,selector,a,b] of item.checks){const nodes=[...root.querySelectorAll(selector)];let ok=false;
if(type==="count")ok=nodes.length===a;
if(type==="min")ok=nodes.length>=a;
if(type==="text")ok=nodes.some(x=>x.textContent.trim().length>0);
if(type==="textAll")ok=nodes.length>0&&nodes.every(x=>x.textContent.trim().length>0);
if(type==="css")ok=criterion(cssValue(rules,selector,a),b);
if(type==="tableRows")ok=nodes.some(t=>[...t.querySelectorAll("tr")].filter(r=>[...r.children].filter(c=>c.tagName==="TD"&&c.textContent.trim()).length>=2).length>=a);
if(type==="links")ok=nodes.length>0&&nodes.every(n=>[...n.querySelectorAll("a[href]")].length>0&&[...n.querySelectorAll("a[href]")].every(e=>{const h=e.getAttribute("href");return h.startsWith("#")&&[...root.querySelectorAll("[id]")].filter(x=>x.id===h.slice(1)).length===1}));
if(!ok)problems.push(type==="css"?"Revisa "+selector+" → "+a+".":"Revisa la estructura o contenido de "+selector+".");
}return problems}
// Preview only inert, whitelisted elements, fragment links and CSS; no script, network, forms or external URLs.
function preview(source){const root=parse(String(source).slice(0,16000));const out=document.createElement("div"),allowed=new Set(["MAIN","HEADER","FOOTER","NAV","SECTION","ARTICLE","DIV","SPAN","H1","H2","H3","P","UL","OL","LI","A","TABLE","CAPTION","THEAD","TBODY","TR","TH","TD","STRONG","EM","STYLE"]);
function copy(n,parent){if(n.nodeType===3){parent.append(document.createTextNode(n.textContent));return}if(n.nodeType!==1)return;if(!allowed.has(n.tagName)){if(["HTML","HEAD","BODY"].includes(n.tagName))n.childNodes.forEach(c=>copy(c,parent));return}const el=document.createElement(n.tagName.toLowerCase());for(const a of ["id","class","scope","colspan","rowspan"])if(n.hasAttribute(a))el.setAttribute(a,n.getAttribute(a));if(n.tagName==="A"&&/^#[A-Za-z0-9_-]+$/.test(n.getAttribute("href")||""))el.setAttribute("href",n.getAttribute("href"));if(n.tagName==="STYLE"){let css=n.textContent;css=css.replace(/@import[^;]*;?/gi,"").replace(/url\s*\([^)]*\)/gi,"none");el.textContent=css;parent.append(el);return}n.childNodes.forEach(c=>copy(c,el));parent.append(el)}
root.childNodes.forEach(n=>copy(n,out));return '<!doctype html><html lang="es"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src \'none\'; base-uri \'none\'; form-action \'none\'"><meta name="viewport" content="width=device-width,initial-scale=1"><body>'+out.innerHTML+"</body></html>"}
globalThis.TI8WorkshopChecks={sheet,choice,code,preview};})();