/* TI8 Excel Core — educational scalar subset; no arbitrary code execution. */
((root)=>{
"use strict";
const alias={"SUMA":"SUM","PROMEDIO":"AVERAGE","CONTAR":"COUNT","CONTARA":"COUNTA","CONTAR.BLANCO":"COUNTBLANK","SI":"IF","SI.ERROR":"IFERROR","Y":"AND","O":"OR","NO":"NOT","CONTAR.SI":"COUNTIF","SUMAR.SI":"SUMIF","PROMEDIO.SI":"AVERAGEIF","REDONDEAR":"ROUND","RAIZ":"SQRT","POTENCIA":"POWER","MEDIANA":"MEDIAN","PRODUCTO":"PRODUCT","CONCATENAR":"CONCATENATE","LARGO":"LEN","MAYUSC":"UPPER","MINUSC":"LOWER","VERDADERO":"TRUE","FALSO":"FALSE"};
const E={value:"#¡VALOR!",name:"#¿NOMBRE?",ref:"#¡REF!",div:"#DIV/0!",num:"#¡NUM!",syntax:"#FÓRMULA!",cycle:"#CIRCULAR!"},fail=x=>{throw Error(x)},clean=x=>x.replace(/\$/g,"").toUpperCase();
function addr(s){const m=/^(\$?)([A-Z]{1,3})(\$?)([1-9]\d*)$/i.exec(s||"");if(!m)return null;let c=0;for(const x of m[2].toUpperCase())c=c*26+x.charCodeAt(0)-64;return {c,r:+m[4],ac:!!m[1],ar:!!m[3]}}
function col(c){let s="";while(c>0){c--;s=String.fromCharCode(65+c%26)+s;c=Math.floor(c/26)}return s}
function lex(s,l){const pattern=l==="en"?/\s+|"(?:[^"]|"")*"|#¡REF!|(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?|\$?[A-Za-z]{1,3}\$?[1-9]\d*|[A-Za-zÁÉÍÓÚÜÑ_][A-Za-zÁÉÍÓÚÜÑ_0-9.]*|>=|<=|<>|[()+\-*/^%&:;,=<>]/gy:/\s+|"(?:[^"]|"")*"|#¡REF!|(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[Ee][+-]?\d+)?|\$?[A-Za-z]{1,3}\$?[1-9]\d*|[A-Za-zÁÉÍÓÚÜÑ_][A-Za-zÁÉÍÓÚÜÑ_0-9.]*|>=|<=|<>|[()+\-*/^%&:;,=<>]/gy;let i=0;const a=[];while(i<s.length){pattern.lastIndex=i;const m=pattern.exec(s);if(!m)fail(E.syntax);i=pattern.lastIndex;if(!/^\s+$/.test(m[0]))a.push(m[0])}return a}
function parse(s,l){const t=lex(s,l);let i=0;const peek=()=>t[i],pop=()=>t[i++],need=x=>{if(pop()!==x)fail(E.syntax)};const sep=l==="en"?",":";";
function atom(){const x=pop();if(x===undefined)fail(E.syntax);if(x===E.ref)return ["error",x];if(x==="("){const n=cmp();need(")");return n}if(x.startsWith('"'))return ["lit",x.slice(1,-1).replace(/""/g,'"')];if(/^(?:\d|[.,]\d)/.test(x))return ["lit",Number(x.replace(",","."))];if(/^[A-Za-zÁÉÍÓÚÜÑ_$]/.test(x)){const u=x.toUpperCase(),name=alias[u]||u;if(peek()==="("){pop();const args=[];if(peek()!==")"){args.push(cmp());while(peek()===sep){pop();args.push(cmp())}}need(")");return ["fn",name,args]}if(name==="TRUE"||name==="FALSE")return ["lit",name==="TRUE"];if(!addr(x))fail(E.name);if(peek()===":"){pop();const y=pop();if(!addr(y))fail(E.ref);return ["range",x,y]}return ["ref",x]}fail(E.syntax)}
function unary(){return ["+","-"].includes(peek())?["un",pop(),unary()]:atom()}
function percent(){let n=unary();while(peek()==="%"){pop();n=["un","%",n]}return n}
function chain(fn,ops){let n=fn();while(ops.includes(peek()))n=["bin",pop(),n,fn()];return n}
const pow=()=>chain(percent,["^"]),mul=()=>chain(pow,["*","/"]),add=()=>chain(mul,["+","-"]),cat=()=>chain(add,["&"]),cmp=()=>chain(cat,["=","<>","<",">","<=",">="]);const n=cmp();if(i!==t.length)fail(E.syntax);return n}
function scalar(v,l){if(v===null||v===undefined||v==="")return null;if(typeof v==="number"||typeof v==="boolean")return v;const s=String(v);if(s.startsWith("'"))return s.slice(1);if(/^(TRUE|FALSE|VERDADERO|FALSO)$/i.test(s.trim()))return /^(TRUE|VERDADERO)$/i.test(s.trim());const re=l==="en"?/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?%?$/i:/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?%?$/i;if(re.test(s.trim()))return Number(s.trim().replace("%","").replace(",","."))/(s.trim().endsWith("%")?100:1);return s}
function num(v){if(v===null)return 0;if(typeof v==="boolean")return +v;if(typeof v==="number")return v;if(typeof v==="string"&&/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(v.trim()))return Number(v.trim().replace(",","."));fail(E.value)}
const truth=v=>typeof v==="boolean"?v:!!num(v),str=v=>v===null?"":typeof v==="boolean"?(v?"VERDADERO":"FALSO"):String(v),finite=v=>{if(typeof v==="number"&&!Number.isFinite(v))fail(E.num);return v};
function compare(a,b,o){if(a===null)a=typeof b==="string"?"":0;if(b===null)b=typeof a==="string"?"":0;const rank=x=>typeof x==="number"?0:typeof x==="string"?1:2;let k=rank(a)-rank(b);if(!k){if(typeof a==="string"){a=a.toUpperCase();b=b.toUpperCase()}k=a===b?0:a>b?1:-1}return o==="="?k===0:o==="<>"?k!==0:o===">"?k>0:o==="<"?k<0:o===">="?k>=0:k<=0}
function evaluate(cells,key,{cols=12,rows=24,locale="es"}={}){
 const stack=new Set(),memo=new Map(),get=k=>typeof cells==="function"?cells(k):cells[k],capture=fn=>{try{return fn()}catch(e){return {err:e.message}}},unwrap=v=>{if(v&&typeof v==="object")fail(v.err||E.value);return v};
 function ref(k){const a=addr(k);if(!a||a.c>cols||a.r>rows)fail(E.ref);k=clean(k);if(stack.has(k))fail(E.cycle);if(memo.has(k))return memo.get(k);stack.add(k);try{const raw=get(k);let v=typeof raw==="string"&&raw.startsWith("=")?ev(parse(raw.slice(1),locale)):scalar(raw,locale);if(Array.isArray(v))fail(E.value);if(v===null&&typeof raw==="string"&&raw.startsWith("="))v=0;v=finite(v);memo.set(k,v);return v}finally{stack.delete(k)}}
 function range(n,safe=false){const a=addr(n[1]),b=addr(n[2]);if(!a||!b||Math.max(a.c,b.c)>cols||Math.max(a.r,b.r)>rows)fail(E.ref);const out=[];for(let r=Math.min(a.r,b.r);r<=Math.max(a.r,b.r);r++)for(let c=Math.min(a.c,b.c);c<=Math.max(a.c,b.c);c++)out.push(safe?capture(()=>ref(col(c)+r)):ref(col(c)+r));return out}
 function entries(a,safe=false){return a.flatMap(n=>n[0]==="range"?range(n,safe).map(v=>({v,ref:true})):[{v:safe?capture(()=>ev(n)):ev(n),ref:n[0]==="ref"}])}
 const sum=a=>a.reduce((x,y)=>x+y,0);
 function nums(a){return entries(a).flatMap(({v,ref:r})=>r?(typeof v==="number"?[v]:[]):v===null?[]:[num(v)])}
 function ar(a,min,max=min){if(a.length<min||a.length>max)fail(E.syntax)}
 function criterion(v,c){if(typeof c!=="string")return compare(v,c,"=");const m=/^(<=|>=|<>|=|<|>)?(.*)$/.exec(c),op=m[1]||"=",raw=m[2];if(raw===""&&(op==="="||op==="<>"))return op==="="?(v===null||v===""):(v!==null&&v!=="");if((op==="="||op==="<>")&&/[*?~]/.test(raw)){let p="";for(let i=0;i<raw.length;i++){let x=raw[i];if(x==="~"&&i+1<raw.length)x=raw[++i].replace(/[.*+?^$(){}|[\]\\]/g,"\\$&");else if(x==="*")x=".*";else if(x==="?")x=".";else x=x.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&");p+=x}const hit=typeof v==="string"&&new RegExp("^"+p+"$","i").test(v);return op==="="?hit:!hit}const n=scalar(raw,locale);if(typeof n==="number"&&typeof v==="string")return false;return compare(v,n,op)}
 function ev(n){switch(n[0]){case"error":fail(n[1]);case"lit":return n[1];case"ref":return ref(n[1]);case"range":return range(n);case"un":{const v=num(ev(n[2]));return n[1]==="-"?-v:n[1]==="%"?v/100:v}case"bin":{const a=ev(n[2]),b=ev(n[3]),o=n[1];if(o==="&")return str(a)+str(b);if(["=","<>","<",">","<=",">="].includes(o))return compare(a,b,o);const x=num(a),y=num(b);if(o==="/"&&y===0)fail(E.div);return finite(o==="+"?x+y:o==="-"?x-y:o==="*"?x*y:o==="/"?x/y:x**y)}case"fn":{
 const name=n[1],a=n[2];if(name==="IF"){ar(a,2,3);return truth(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false}if(name==="IFERROR"){ar(a,2);try{return ev(a[0])}catch(e){if(e.message===E.cycle||e.message===E.syntax)throw e;return ev(a[1])}}
 if(name==="TRUE"||name==="FALSE"){ar(a,0);return name==="TRUE"}
 if(["COUNT","COUNTA","COUNTBLANK"].includes(name)){ar(a,1,255);const e=entries(a,true);if(e.some(x=>x.v?.err===E.cycle))fail(E.cycle);if(name==="COUNT")return e.filter(({v,ref:r})=>typeof v==="number"||(!r&&(typeof v==="boolean"||typeof v==="string"&&/^[+-]?\d+(?:[.,]\d+)?$/.test(v)))).length;if(name==="COUNTA")return e.filter(x=>x.v!==null).length;return e.filter(x=>x.v===null||x.v==="").length}
 if(["SUM","AVERAGE","MAX","MIN","MEDIAN","PRODUCT"].includes(name)){ar(a,1,255);const v=nums(a);if(name==="SUM")return sum(v);if(name==="AVERAGE"){if(!v.length)fail(E.div);return sum(v)/v.length}if(name==="MAX")return v.length?Math.max(...v):0;if(name==="MIN")return v.length?Math.min(...v):0;if(name==="PRODUCT")return v.length?v.reduce((x,y)=>x*y,1):0;if(!v.length)fail(E.num);v.sort((x,y)=>x-y);return (v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2}
 if(["COUNTIF","SUMIF","AVERAGEIF"].includes(name)){ar(a,2,name==="COUNTIF"?2:3);const v=entries([a[0]],true).map(x=>x.v),c=ev(a[1]),w=a[2]?entries([a[2]],true).map(x=>x.v):v;if(w.length!==v.length)fail(E.value);if(v.concat(w).some(x=>x?.err===E.cycle))fail(E.cycle);let count=0;const hits=[];v.forEach((x,i)=>{if(x&&typeof x==="object")return;if(criterion(x,c)){count++;if(name!=="COUNTIF"){const y=unwrap(w[i]);if(typeof y==="number")hits.push(y)}}});if(name==="COUNTIF")return count;if(name==="SUMIF")return sum(hits);if(!hits.length)fail(E.div);return sum(hits)/hits.length}
 if(name==="AND"||name==="OR"){ar(a,1,255);const v=entries(a).filter(x=>!(x.ref&&(x.v===null||typeof x.v==="string"))).map(x=>truth(x.v));if(!v.length)fail(E.value);return name==="AND"?v.every(Boolean):v.some(Boolean)}
 if(name==="NOT"){ar(a,1);return !truth(ev(a[0]))}
 if(name==="ROUND"){ar(a,2);const x=num(ev(a[0])),d=Math.trunc(num(ev(a[1]))),k=10**d;if(!Number.isFinite(k)||k===0)fail(E.num);return Math.sign(x)*Math.round((Math.abs(x)*k)*(1+Number.EPSILON))/k}
 if(name==="POWER"){ar(a,2);return finite(num(ev(a[0]))**num(ev(a[1])))}
 if(name==="ABS"||name==="SQRT"){ar(a,1);const x=num(ev(a[0]));return finite(name==="ABS"?Math.abs(x):Math.sqrt(x))}
 if(name==="LEN"||name==="UPPER"||name==="LOWER"){ar(a,1);const x=str(ev(a[0]));return name==="LEN"?x.length:name==="UPPER"?x.toUpperCase():x.toLowerCase()}
 if(name==="CONCATENATE"){ar(a,1,255);return a.map(x=>str(ev(x))).join("")}fail(E.name)
 }}fail(E.syntax)}
 try{const v=ref(key);return {value:v===null?"":v,error:""}}catch(e){const code=Object.values(E).includes(e.message)?e.message:E.syntax;return {value:code,error:code}}
}
function translate(formula,dr,dc,{cols=12,rows=24}={}){if(!String(formula).startsWith("="))return formula;return formula.replace(/"(?:[^"]|"")*"|(?<![\w.$])\$?[A-Za-z]{1,3}\$?[1-9]\d*(?![\w.])(?!(?:\s*)\()/g,t=>{if(t.startsWith('"'))return t;const a=addr(t),c=a.c+(a.ac?0:dc),r=a.r+(a.ar?0:dr);return c<1||r<1||c>cols||r>rows?E.ref:(a.ac?"$":"")+col(c)+(a.ar?"$":"")+r})}
// Conservative formula equivalence: use the same parser as the evaluator.
function formulaEquivalent(a,b,{locale="es"}={}){
 function signature(n){switch(n[0]){
 case "ref":return ["ref",n[1].toUpperCase()];
 case "range":return ["range",n[1].toUpperCase(),n[2].toUpperCase()];
 case "fn":return ["fn",n[1],n[2].map(signature)];
 case "un":return ["un",n[1],signature(n[2])];
 case "bin":{let args=[signature(n[2]),signature(n[3])];if(["+","*","=","<>"].includes(n[1]))args.sort((a,b)=>{const x=JSON.stringify(a),y=JSON.stringify(b);return x<y?-1:x>y?1:0});return ["bin",n[1],...args]}
 default:return n;
 }}
 try{if(typeof a!=="string"||typeof b!=="string"||!a.trim().startsWith("=")||!b.trim().startsWith("=")||a.length>4096||b.length>4096)return false;return JSON.stringify(signature(parse(a.trim().slice(1),locale)))===JSON.stringify(signature(parse(b.trim().slice(1),locale)))}catch{return false}
}
root.TI8Excel={evaluate,translate,formulaEquivalent,errors:E,aliases:alias};
})(globalThis);