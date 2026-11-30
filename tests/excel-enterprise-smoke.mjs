import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join} from 'node:path';import {execFileSync} from 'node:child_process';
const base=(process.env.TI8_BASE||'http://127.0.0.1:8765/').replace(/\/?$/,'/'),release=process.env.TI8_RELEASE||'local',url=base+'excel-enterprise-3d/?release='+release;
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});await mkdir('qa-public',{recursive:true});const tmp=await mkdtemp(join(tmpdir(),'ti8-v3-'));
const ctx=await browser.newContext({acceptDownloads:true,viewport:{width:1440,height:1000}}),a=await ctx.newPage(),b=await ctx.newPage();const errors=[];for(const p of [a,b]){p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept())}
const wait=(p,id,v)=>p.waitForFunction(([id,v])=>document.getElementById(id)?.textContent===v,[id,v],{timeout:30000});
const attr=(p,k,v)=>p.waitForFunction(([k,v])=>document.querySelector('#scene').dataset[k]===String(v),[k,v],{timeout:30000});
const click=(p,id)=>p.locator('#'+id).click(),tab=(p,r)=>p.locator('[data-role="'+r+'"]').click();
async function fill(p,entries){for(const [id,v] of Object.entries(entries))await p.locator('#cell-'+id).fill(String(v))}
async function apply(p){await click(p,'apply');await p.waitForFunction(()=>document.querySelector('#message').textContent.includes('Decisiones aplicadas'))}
async function download(p,id,name){const [d]=await Promise.all([p.waitForEvent('download',{timeout:30000}),click(p,id)]);const path=join(tmp,name+'-'+Date.now()+'.xlsx');await d.saveAs(path);assert.equal((await readFile(path)).subarray(0,2).toString(),'PK');return path}
function modify(path,edits){execFileSync('python',['-c','import sys,json,openpyxl; p=sys.argv[1]; w=openpyxl.load_workbook(p); s=w.active; [(setattr(s[k],"value",v)) for k,v in json.loads(sys.argv[2]).items()]; w.save(p); w.close()',path,JSON.stringify(edits)])}
function check(path,cell,expected){const v=execFileSync('python',['-c','import sys,openpyxl,json; w=openpyxl.load_workbook(sys.argv[1]); print(json.dumps(w.active[sys.argv[2]].value))',path,cell],{encoding:'utf8'});assert.equal(JSON.parse(v),expected)}
async function accounting(p){return p.evaluate(()=>{const rows=[...document.querySelectorAll('#ledger-list tr')].reverse().map(r=>[...r.cells].map(c=>c.textContent));const n=s=>Number(s.replaceAll('.',''));let sum=0;for(const r of rows){sum+=n(r[2]);if(sum!==n(r[3]))throw Error('Ledger mismatch')}return sum})}
try{
 if(release!=='local'){let seen='';for(let i=0;i<12;i++){try{seen=(await(await fetch(base+'release.json?check='+release+'-'+i,{cache:'no-store'})).json()).commit;if(seen===release)break}catch{}await new Promise(r=>setTimeout(r,5000))}assert.equal(seen,release)}
 assert.equal((await a.goto(base)).status(),200);assert.ok(await a.locator('a[href="excel-enterprise-3d/"]').first().isVisible());
 for(const p of [a,b]){assert.equal((await p.goto(url)).status(),200);await wait(p,'cash','10.000 EC');await wait(p,'produced','60');await p.locator('#scene canvas').waitFor();await attr(p,'customers',3);await attr(p,'arrivedCustomers',3);await p.waitForFunction(()=>+document.querySelector('#scene').dataset.triangles>100&&+document.querySelector('#scene').dataset.drawCalls>0);assert.equal(await p.locator('#orders-list tr').count(),3)}
 const layout=await a.evaluate(()=>{const l=document.querySelector('.sheet').getBoundingClientRect(),r=document.querySelector('#scene').getBoundingClientRect();return [l.right,r.left,r.width,r.height]});assert.ok(layout[0]<layout[1]&&layout[2]>800&&layout[3]>=500);await a.screenshot({path:'qa-public/enterprise-v3-01-customers.png',fullPage:true});
 await fill(a,{B2:99});assert.ok(await a.locator('#apply').isDisabled());await wait(a,'cash','10.000 EC');await fill(a,{B2:5,B3:'=B2*2'});await wait(a,'result-C3','10');await apply(a);for(const p of [a,b]){await wait(p,'produced','100');await attr(p,'machines',5);await attr(p,'workers',10);await wait(p,'cash','10.000 EC')}
 await tab(b,'Orders');const orderFile=await download(b,'download','Orders');check(orderFile,'B8',1);check(orderFile,'C11',20);check(orderFile,'C12',30);check(orderFile,'C13',40);modify(orderFile,{B2:20,B3:'=B2+10',B4:'=B3+10'});await b.locator('#file').setInputFiles(orderFile);await wait(b,'result-C4','40');await apply(b);
 for(const p of [a,b]){await wait(p,'sold','90');await wait(p,'stock','10');await wait(p,'profit','2.520');await wait(p,'cash','10.000 EC')}
 await click(a,'close-day');for(const p of [a,b]){await wait(p,'phase-label','Cerrado');await wait(p,'cash','12.520 EC');await attr(p,'deliveredCustomers',3);assert.equal(await accounting(p),12520);assert.ok(await p.locator('#apply').isDisabled())}
 const book=await download(a,'ledger-download','ledger');check(book,'D2',10000);await a.screenshot({path:'qa-public/enterprise-v3-02-day-one.png',fullPage:true});
 await b.reload();await wait(b,'cash','12.520 EC');await wait(b,'phase-label','Cerrado');assert.equal(await accounting(b),12520);
 await click(a,'next-day');for(const p of [a,b]){await wait(p,'day-label','Día 2');await wait(p,'phase-label','Abierto');await attr(p,'customerDay',2);await attr(p,'arrivedCustomers',3)}
 await tab(a,'Orders');await a.locator('#file').setInputFiles(orderFile);await a.waitForFunction(()=>document.querySelector('#message').textContent.includes('otro día'));
 await tab(b,'Operations');await fill(b,{B4:0});await apply(b);await wait(a,'produced','0');await fill(a,{B2:55,B3:0,B4:0});await apply(a);await wait(a,'sold','10');await wait(a,'profit','-4.335');await click(a,'close-day');
 for(const p of [a,b]){await wait(p,'cash','8.185 EC');await wait(p,'phase-label','Cerrado');assert.equal(await accounting(p),8185);await wait(p,'stock','0')}
 assert.ok((await a.locator('#ledger-list').innerText()).includes('Penalización D2-P1'));await a.screenshot({path:'qa-public/enterprise-v3-03-penalties.png',fullPage:true});
 const before=await a.locator('#scene').getAttribute('data-camera');await click(a,'camera-left');assert.notEqual(await a.locator('#scene').getAttribute('data-camera'),before);await click(a,'zoom-in');await click(a,'camera-reset');assert.equal(await a.locator('#scene').getAttribute('data-camera'),before);
 const mobile=await browser.newPage({viewport:{width:390,height:844}});mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(url);await wait(mobile,'cash','10.000 EC');assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await mobile.screenshot({path:'qa-public/enterprise-v3-04-mobile.png',fullPage:true});await mobile.close();assert.deepEqual(errors,[]);
 console.log('PASS V3: live release, large WebGL scene and arriving customers; real order XLSX formula import; price and stock constraints; day settlement once; actual ledger and cumulative cash; order penalties; second day carryover; stale order XLSX rejected; two-tab synchronization; camera and mobile; zero JS errors');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true})}
