import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,readFile} from 'node:fs/promises';
const base=(process.env.TI8_BASE||'http://127.0.0.1:8765/').replace(/\/?$/,'/');
const release=process.env.TI8_RELEASE||'local';
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
await mkdir('qa-public',{recursive:true});
const ctx=await browser.newContext({acceptDownloads:true,viewport:{width:1440,height:1000}});
const errors=[];const a=await ctx.newPage(),b=await ctx.newPage();for(const p of [a,b])p.on('pageerror',e=>errors.push(e.message));
const wait=async(p,id,value)=>{await p.waitForFunction(([id,value])=>document.getElementById(id)?.textContent===value,[id,value],{timeout:30000})};
async function edit(p,role,edits,invalid=false){
 await p.locator('#role').selectOption(role);
 const d=await Promise.all([p.waitForEvent('download',{timeout:30000}),p.locator('#download').click()]);const raw=await readFile(await d[0].path());
 assert.equal(raw.subarray(0,2).toString(),'PK','actual XLSX ZIP magic');
 const bytes=await p.evaluate(({raw,role,edits})=>{const X=window.XLSX,w=X.read(new Uint8Array(raw),{type:'array'}),s=w.Sheets[role];for(const [k,v] of Object.entries(edits))s[k]=typeof v==='string'?{t:'n',v:0,f:v.slice(1)}:{t:'n',v};return Array.from(new Uint8Array(X.write(w,{bookType:'xlsx',type:'array'})))},{raw:[...raw],role,edits});
 await p.locator('#file').setInputFiles({name:role+'.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:Buffer.from(bytes)});
 await p.locator('#apply').click();
 await p.waitForFunction(invalid=>document.querySelector('#message').textContent.includes(invalid?'Out of range':'Cambios aceptados'),invalid,{timeout:30000});
}
try{
 const response=await a.goto(base+'?release='+release);assert.equal(response.status(),200);assert.ok(await a.locator('a[href="excel-enterprise-3d/"]').first().isVisible());
 const url=base+'excel-enterprise-3d/?release='+release;
 for(const p of [a,b]){const r=await p.goto(url);assert.equal(r.status(),200);await wait(p,'produced','60');await p.locator('#scene canvas').waitFor({timeout:30000});await p.waitForFunction(()=>document.querySelector('#scene').dataset.machines==='3');}
 await a.screenshot({path:'qa-public/excel-enterprise-before.png',fullPage:true});
 await edit(a,'Operations',{B2:99},true);await wait(a,'produced','60');
 await edit(a,'Operations',{B2:5,B3:'=B2*2'});
 for(const p of [a,b]){await wait(p,'produced','100');await p.waitForFunction(()=>document.querySelector('#scene').dataset.machines==='5'&&document.querySelector('#scene').dataset.workers==='10');}
 await edit(b,'Sales',{B3:90});
 await edit(a,'Finance',{B2:12000});
 for(const p of [a,b]){await wait(p,'sold','90');await wait(p,'stock','10');await p.waitForFunction(()=>document.querySelector('#scene').dataset.crates==='1'&&document.querySelector('#scene').dataset.trucks==='5'&&document.querySelector('#mission-result').dataset.complete==='true');}
 await a.locator('#camera-left').click();await a.screenshot({path:'qa-public/excel-enterprise-after.png',fullPage:true});
 await b.reload();await wait(b,'produced','100');await b.waitForFunction(()=>document.querySelector('#mission-result').dataset.complete==='true');
 await b.locator('#room').fill('ISOLATION');await b.locator('#join').click();await wait(b,'produced','60');assert.deepEqual(errors,[]);
 console.log('PASS: public route + hub link; actual XLSX download/edit/import; formula recalculation; invalid workbook rejection; two-tab sync; real WebGL canvas + 3D object state; mission completion; persistence; room isolation; zero JS errors');
}finally{await browser.close()}
