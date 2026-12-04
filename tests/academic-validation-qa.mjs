import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {parseHTML} from "linkedom";
import * as CSSOM from "cssom";
import {validate} from "../supabase/functions/ti8-academic/validator.mjs";
const {document}=parseHTML("<html><body></body></html>");Object.assign(globalThis,{document,CSSStyleSheet:class{replaceSync(s){this.cssRules=CSSOM.parse(s).cssRules}}});
const catalog=JSON.parse(await readFile(new URL("../supabase/functions/ti8-academic/catalog.json",import.meta.url),"utf8"));
assert.equal(catalog.length,82);assert.equal(new Set(catalog.map(x=>[x.module,x.stage,x.index].join(":"))).size,82);
let pass=0,fail=0,hard=0;
for(const x of catalog){const label=x.module+"/"+x.stage+"/"+x.index;let a=x.kind==="choice"?x.answer:x.kind==="code"?x.solution:{...Object.fromEntries(Object.entries(x.seed).map(([k,v])=>[k,String(v)])),...Object.fromEntries(Object.entries(x.targets).map(([k,v])=>[k,v.formula??String(v.value)]))};assert.equal(validate(x,a),true,"Expected valid "+label);pass++;
const wrong=x.kind==="choice"?-1:x.kind==="code"?"<script>alert(1)</script>":{...a,[Object.keys(x.targets)[0]]:"wrong"};assert.equal(validate(x,wrong),false,"Expected invalid "+label);fail++;
if(x.kind==="sheet")for(const [k,v] of Object.entries(x.targets))if(v.formula){assert.equal(validate(x,{...a,[k]:String(v.value)}),false,"Hardcoded result "+label);hard++}}
console.log("PASS server validator: "+pass+" reference solutions, "+fail+" invalid solutions, "+hard+" hardcoded results");
const card=catalog.find(x=>x.module===9&&x.stage==="workshop"&&x.index===1);assert.equal(validate(card,'<style>.card{padding:16px;border:1px solid #333}</style><article class="card"><h2>Producto</h2></article>'),true);assert.equal(validate(card,'<style>.card{padding:16px;border:1px solid #333;padding-top:2px}</style><article class="card"><h2>Producto</h2></article>'),false);assert.equal(validate(card,'<style>.card{padding:16px;border:1px solid #333;border-top-style:dashed}</style><article class="card"><h2>Producto</h2></article>'),false);console.log("PASS CSS shorthand and explicit overrides");

let protectedCases=0;for(const x of catalog.filter(x=>x.kind==="sheet")){const a=Object.fromEntries(Object.entries(x.targets).map(([k,v])=>[k,v.formula??String(v.value)]));assert.equal(validate(x,a),true);for(const k of Object.keys(x.seed).filter(k=>!Object.hasOwn(x.targets,k))){assert.equal(validate(x,{...a,[k]:"tampered"}),false,"Seed protected "+x.module+"/"+x.stage+"/"+x.index+"/"+k);protectedCases++}const extra=[..."ABCDE"].flatMap(c=>Array.from({length:6},(_,i)=>c+(i+1))).find(k=>!Object.hasOwn(x.seed,k)&&!Object.hasOwn(x.targets,k));if(extra){assert.equal(validate(x,{...a,[extra]:"unexpected"}),false);protectedCases++}}console.log("PASS protected exercise data: "+protectedCases+" mutation cases");

const product=catalog.find(x=>x.module===2&&x.stage==="workshop"&&x.index===0);assert.equal(validate(product,{D2:"=C2*B2",D3:"=C3*B3"}),true);assert.equal(validate(product,{D2:"=B2*C3",D3:"=C3*B3"}),false);assert.equal(validate(product,{D2:"=28000",D3:"=C3*B3"}),false);console.log("PASS equivalent formula without weakening prerequisites");
