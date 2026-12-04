import "../excel-core.js";
import {sheets,normalize} from "./curriculum.mjs";
const present=c=>!!c&&(typeof c.f==="string"&&c.f.length>0||(c.v!==undefined&&c.v!==null&&String(c.v).trim()!==""));
const num=c=>!!c&&typeof c.v==="number"&&Number.isFinite(c.v);
const formula=c=>!!c&&typeof c.f==="string"&&c.f.trim()!=="";
const col=i=>String.fromCharCode(65+i);
function rows(sheet,required){if(!sheet)return[];const set=new Set();for(const key of Object.keys(sheet)){const m=/^[A-Z]+([1-9][0-9]*)$/.exec(key);if(m&&+m[1]>=2&&+m[1]<=10000)set.add(+m[1])}return [...set].sort((a,b)=>a-b).filter(r=>required.every(c=>present(sheet[c+r])))}
export function inspectWorkbook(w){const result=[];const add=(label,pass,detail)=>result.push({label,pass:!!pass,detail});const ws=w?.Sheets||{};
const names=Object.keys(sheets),missing=names.filter(n=>!ws[n]);add("Siete hojas requeridas",!missing.length,missing.length?"Faltan: "+missing.join(", "):"Todas las hojas están presentes.");
const bad=names.filter(n=>!ws[n]||sheets[n].some((h,i)=>normalize(ws[n][col(i)+"1"]?.v||"")!==normalize(h)));add("Encabezados de la plantilla",!bad.length,bad.length?"Revisa: "+bad.join(", "):"Los encabezados coinciden.");
const co=ws.Company;add("Identidad de la empresa",["A2","B2","C2"].every(a=>present(co?.[a])),"Nombre, actividad y descripción en la fila 2.");
const p=ws.Products||{},pr=rows(p,["A","B","C","D","E"]),ids=pr.map(r=>normalize(p["A"+r].v??"")),idSet=new Set(ids);add("Catálogo de productos",pr.length>=15&&idSet.size===pr.length&&ids.every(Boolean)&&pr.every(r=>num(p["D"+r])&&num(p["E"+r])&&p["D"+r].v>=0&&p["E"+r].v>=0),pr.length+" filas completas; "+idSet.size+" códigos distintos. Costos y precios deben ser números no negativos.");add("Fórmulas de margen unitario",pr.length>=15&&pr.every(r=>formula(p["F"+r])),"Fórmulas en F: "+pr.filter(r=>formula(p["F"+r])).length+" de "+pr.length+".");
const inv=ws.Inventory||{},ir=rows(inv,["A","B","C","D"]),ii=ir.map(r=>normalize(inv["A"+r].v??"")),is=new Set(ii);add("Inventario vinculado al catálogo",pr.length>=15&&ir.length===pr.length&&is.size===ir.length&&ii.every(x=>idSet.has(x))&&ir.every(r=>["B","C","D"].every(c=>num(inv[c+r])&&Number.isInteger(inv[c+r].v)&&inv[c+r].v>=0)&&inv["B"+r].v+inv["C"+r].v>=inv["D"+r].v&&formula(inv["E"+r])),ir.length+" registros completos; deben cubrir todos los códigos y tener fórmula final.");
const s=ws.Sales||{},sr=rows(s,["A","B","C","D","E","F"]);add("Veinte ventas completas",sr.length>=20&&sr.every(r=>idSet.has(normalize(s["B"+r].v??""))&&num(s["C"+r])&&Number.isInteger(s["C"+r].v)&&s["C"+r].v>0&&num(s["D"+r])&&s["D"+r].v>=0&&["E","F"].every(c=>num(s[c+r])&&s[c+r].v>=0&&s[c+r].v<=1)),sr.length+" ventas completas; comprueba códigos, cantidades, precios y porcentajes (0–100%).");add("Fórmulas de subtotal y total",sr.length>=20&&sr.every(r=>formula(s["G"+r])&&formula(s["H"+r])),"Ventas con ambas fórmulas: "+sr.filter(r=>formula(s["G"+r])&&formula(s["H"+r])).length+" de "+sr.length+".");
const ex=ws.Expenses||{},er=rows(ex,["A","B","C","D"]);add("Registro de gastos",er.length>0&&er.every(r=>num(ex["D"+r])&&ex["D"+r].v>=0),er.length+" gastos registrados; deben contener valores numéricos no negativos.");
const f=ws["Financial Report"]||{};add("Informe financiero con fórmulas",["B2","B3","B4","B5","B6"].every(a=>formula(f[a])),"Busca fórmulas de ingresos, costos, gastos, utilidad y margen neto en B2:B6.");
const d=ws.Dashboard||{};const dr=rows(d,["A","B"]);add("Indicadores del dashboard",dr.length>=3&&dr.filter(r=>formula(d["B"+r])).length>=3,dr.length+" indicadores con datos; se requieren al menos tres fórmulas.");
return result}

// This supplements (not replaces) structural checks. It does not execute arbitrary Excel formulas.
export function inspectWorkbookQuality(w){
 const ws=w?.Sheets||{},out=[],add=(label,pass,detail)=>out.push({label,pass:!!pass,detail});
 const p=ws.Products||{},inv=ws.Inventory||{},s=ws.Sales||{},ex=ws.Expenses||{},f=ws["Financial Report"]||{};
 const pr=rows(p,["A","B","C","D","E"]),ir=rows(inv,["A","B","C","D"]),sr=rows(s,["A","B","C","D","E","F"]),er=rows(ex,["A","B","C","D"]);
 const eq=(c,...forms)=>formula(c)&&forms.some(x=>globalThis.TI8Excel.formulaEquivalent("="+c.f,"="+x,{locale:"en"}));
 const checkRows=(label,rs,min,check)=>{const bad=rs.filter(r=>!check(r));add(label,rs.length>=min&&!bad.length,(rs.length-bad.length)+"/"+rs.length+" fórmulas compatibles con el modelo"+(bad.length?". Revisa filas "+bad.slice(0,12).join(", "):"")+".")};
 checkRows("Cálculo del margen unitario",pr,15,r=>eq(p["F"+r],"E"+r+"-D"+r));
 checkRows("Cálculo de existencias",ir,15,r=>eq(inv["E"+r],"B"+r+"+C"+r+"-D"+r,"B"+r+"+(C"+r+"-D"+r+")"));
 checkRows("Cálculo de subtotal y total",sr,20,r=>eq(s["G"+r],"C"+r+"*D"+r)&&eq(s["H"+r],"G"+r+"*(1-E"+r+")*(1+F"+r+")","G"+r+"*(1+F"+r+")*(1-E"+r+")","(G"+r+"-G"+r+"*E"+r+")*(1+F"+r+")"));
 const costs=new Map(pr.map(r=>[normalize(p["A"+r].v),p["D"+r].v])),sold=new Map();
 let revenue=0,cost=0,expense=0,ok=pr.length>=15&&ir.length>=15&&sr.length>=20&&er.length>0&&costs.size===pr.length;
 for(const r of sr){const id=normalize(s["B"+r].v),qty=s["C"+r].v,price=s["D"+r].v,d=s["E"+r].v,t=s["F"+r].v,c=costs.get(id);if(![qty,price,d,t,c].every(Number.isFinite)||!Number.isInteger(qty)||qty<=0||price<0||c<0||d<0||d>1||t<0||t>1){ok=false;continue}sold.set(id,(sold.get(id)||0)+qty);revenue+=qty*price*(1-d);cost+=qty*c}
 for(const r of er){if(!num(ex["D"+r])||ex["D"+r].v<0){ok=false;continue}expense+=ex["D"+r].v}
 const stock=new Map(ir.map(r=>[normalize(inv["A"+r].v),inv["D"+r].v]));
 add("Conciliación ventas e inventario",ok&&stock.size===costs.size&&[...costs.keys()].every(k=>Number.isInteger(stock.get(k))&&stock.get(k)>=(sold.get(k)||0)),"Las salidas registradas deben cubrir las unidades vendidas; documenta otras salidas.");
 const profit=revenue-cost-expense,expected=[revenue,cost,expense,profit,revenue>0?profit/revenue:null],bad=[];
 expected.forEach((v,i)=>{const k="B"+(i+2),a=f[k];if(v===null||!Number.isFinite(v)||!formula(a)||!num(a)||Math.abs(a.v-v)>(i===4?1e-6:Math.max(.01,Math.abs(v)*1e-9)))bad.push(k)});
 add("Coherencia de valores financieros guardados",ok&&!bad.length,(bad.length?"Recalcula y guarda en Excel. Revisa "+bad.join(", ")+". ":"Los valores guardados coinciden con ingresos sin IVA, costo vendido, gastos, utilidad y margen. ")+"No certifica las dependencias entre hojas; requieren revisión docente.");
 const names=Array.isArray(w?.keys)?w.keys:Object.keys(w?.files||{}),charts=new Set(names.filter(x=>/^\/?xl\/charts\/chart[0-9]+\.xml$/i.test(x)).map(x=>x.replace(/^\//,"").toLowerCase()));
 add("Presencia de tres gráficos",charts.size>=3,charts.size+" componentes de gráfico detectados; sus fuentes de datos, ubicación y diseño requieren revisión docente.");
 return out;
}
