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