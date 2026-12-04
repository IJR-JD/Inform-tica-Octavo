import assert from "node:assert/strict";
import {inspectWorkbookQuality} from "../proyecto-empresa/workbook-review.mjs";
export function runQuality(){
const w={Sheets:{Products:{},Inventory:{},Sales:{},Expenses:{}, "Financial Report":{}},keys:[]},ws=w.Sheets;
function put(n,r,a){a.forEach((v,i)=>ws[n][String.fromCharCode(65+i)+r]=typeof v==="object"?v:{v})}
for(let r=2;r<=16;r++){put("Products",r,["P"+r,"Producto","Clase",100,200,{f:"E"+r+"-D"+r}]);put("Inventory",r,["P"+r,30,0,r===2?20:0,{f:"B"+r+"+C"+r+"-D"+r}])}
for(let r=2;r<=21;r++)put("Sales",r,["2027-01-01","P2",1,200,.1,.19,{f:"C"+r+"*D"+r},{f:"G"+r+"*(1-E"+r+")*(1+F"+r+")"}]);
put("Expenses",2,["2027-01-01","Servicio","Luz",100]);
for(const [i,v] of [3600,2000,100,1500,1500/3600].entries())put("Financial Report",i+2,["Indicador",{f:"SUM(A1:A2)",v}]);
w.keys=["xl/charts/chart1.xml","xl/charts/chart2.xml","xl/charts/chart3.xml"];
const initial=inspectWorkbookQuality(w);assert.equal(initial.length,6);assert.ok(initial.every(x=>x.pass),JSON.stringify(initial));
ws.Products.F2.f="1+1";assert.equal(inspectWorkbookQuality(w)[0].pass,false,"Wrong formula");ws.Products.F2.f="E2-D2";
ws.Sales.G2.f="D2*C2";assert.equal(inspectWorkbookQuality(w)[2].pass,true,"Equivalent product");
ws.Inventory.D2.v=1;assert.equal(inspectWorkbookQuality(w)[3].pass,false,"Missing stock reconciliation");ws.Inventory.D2.v=20;
ws["Financial Report"].B5.v=999;assert.equal(inspectWorkbookQuality(w)[4].pass,false,"Wrong cached profit");delete ws["Financial Report"].B5.v;assert.equal(inspectWorkbookQuality(w)[4].pass,false,"Absent cached profit");
w.keys=[];assert.equal(inspectWorkbookQuality(w)[5].pass,false,"No charts");
console.log("PASS capstone quality fixtures: correct model, fake formula, equivalent formula, stock mismatch, wrong/absent cached value, missing charts");
}
runQuality();