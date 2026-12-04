import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser=await chromium.launch({headless:true});
const root=process.env.TI8_BASE||"http://127.0.0.1:8765/";
const c=await browser.newContext({viewport:{width:1280,height:850}});
const p=await c.newPage();let jsErrors=[];p.on("pageerror",e=>jsErrors.push(e.message));
try{
 await p.goto(root+"academic/");await p.locator("#unavailable").waitFor({state:"visible"});assert.equal(await p.locator("#login").isVisible(),false);
 console.log("PASS default release refuses institutional credentials");
 const db=new Map(),entry=new Map();let attempts=0;
 const account=token=>token==="t-student-a"?"a":token==="t-student-b"?"b":token==="t-teacher"?"teacher":null;
 async function routeContext(ctx){
  await ctx.route("**/academic/config.js",r=>r.fulfill({contentType:"application/javascript",body:'window.TI8AcademicConfig={url:"https://cbrekmtcjxsmwgeqzhlb.supabase.co",publishableKey:"sb_publishable_synthetic_qa_only",enabled:true};'}));
  await ctx.route("https://cbrekmtcjxsmwgeqzhlb.supabase.co/**",async r=>{
    const req=r.request(),path=new URL(req.url()).pathname,origin=req.headers().origin||"*",headers={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"apikey,authorization,content-type","Access-Control-Allow-Methods":"POST,OPTIONS"};
    if(req.method()==="OPTIONS")return r.fulfill({status:204,headers});
    const send=(body,status=200)=>r.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(body)});
    const d=req.postDataJSON()||{};
    if(path==="/auth/v1/token"){const who=d.email==="a@example.invalid"?"student-a":d.email==="b@example.invalid"?"student-b":d.email==="teacher@example.invalid"?"teacher":null;return who?send({access_token:"t-"+who,refresh_token:"r-"+who}):send({},401)}
    if(path==="/auth/v1/logout")return send({});
    const who=account((req.headers().authorization||"").replace(/^Bearer /,""));if(!who)return send({error:"Unauthorized"},401);
    if(d.action==="dashboard")return who==="teacher"?send({rows:[{class_code:"8A",student_code:"TEST_A",theory:(db.get("a:2027")||[]).length,workshop:0,attempts,last_entry:entry.get("a:2027"),entry_days:1}]}):send({error:"Forbidden"},403);
    if(who==="teacher")return send({role:"teacher"});
    const id=who+":"+d.year,progress=db.get(id)||[];
    if(d.action==="entry")entry.set(id,"2027-01-15T15:00:00Z");
    if(d.action==="attempt"){attempts++;const ok=d.module===1&&d.stage==="theory"&&d.index===0&&d.answer.B2==="VENTAS";if(ok&&!progress.some(x=>x.module===1&&x.stage==="theory"&&x.index===0)){progress.push({module:1,stage:"theory",index:0,completed_at:"2027-01-15T15:00:00Z"});db.set(id,progress)}return send({passed:ok})}
    return send({role:"student",alias:"Synthetic "+who,progress,last_entry:entry.get(id)});
  });
 }
 async function login(page,email){await page.goto(root+"academic/");await page.locator("#login").waitFor({state:"visible"});await page.locator("#email").fill(email);await page.locator("#password").fill("synthetic-test-only");await page.locator("#year").fill("2027");await page.locator("#login-form button").click();}
 await routeContext(c);await login(p,"a@example.invalid");await p.locator("#student").waitFor({state:"visible"});await p.locator("#lesson h2").waitFor();assert.equal(await p.locator("#completion").innerText(),"0 / 82");
 assert.equal(await p.locator("#modules button").nth(1).isDisabled(),true);assert.equal(await p.getByRole("button",{name:"Workshop",exact:true}).isDisabled(),true);assert.equal(await p.getByRole("button",{name:"2 🔒",exact:true}).isDisabled(),true);
 await p.getByLabel("Celda B2",{exact:true}).fill("wrong");await p.getByRole("button",{name:"Comprobar y registrar"}).click();await p.locator("#feedback").filter({hasText:"Respuesta incorrecta"}).waitFor();assert.equal(await p.locator("#completion").innerText(),"0 / 82");
 await p.getByLabel("Celda B2",{exact:true}).fill("VENTAS");await p.getByRole("button",{name:"Comprobar y registrar"}).click();await p.locator("#completion").filter({hasText:"1 / 82"}).waitFor();await p.locator("#lesson h2").filter({hasText:"Datos: texto y números"}).waitFor();
 assert.equal(await p.getByLabel("Celda A1",{exact:true}).getAttribute("readonly"),"");await p.getByLabel("Celda A2",{exact:true}).fill("Borrador");await p.getByRole("button",{name:"Sincronizar avance"}).click();await p.locator("#status").filter({hasText:"Avance actualizado"}).waitFor();assert.equal(await p.getByLabel("Celda A2",{exact:true}).inputValue(),"Borrador");
 assert.equal(await p.evaluate(()=>localStorage.length),0);await p.getByRole("button",{name:"Cerrar sesión"}).click();await p.locator("#login").waitFor({state:"visible"});assert.equal(await p.locator("#lesson").innerText(),"");
 const c2=await browser.newContext();await routeContext(c2);const p2=await c2.newPage();p2.on("pageerror",e=>jsErrors.push(e.message));await login(p2,"a@example.invalid");await p2.locator("#completion").filter({hasText:"1 / 82"}).waitFor();await p2.locator("#lesson h2").filter({hasText:"Datos: texto y números"}).waitFor();
 await p2.getByRole("button",{name:"Cerrar sesión"}).click();await login(p2,"b@example.invalid");await p2.locator("#completion").filter({hasText:"0 / 82"}).waitFor();
 await p2.getByRole("button",{name:"Cerrar sesión"}).click();await login(p2,"teacher@example.invalid");await p2.locator("#teacher").waitFor({state:"visible"});assert.equal(await p2.locator("#report tbody tr").count(),1);await p2.locator("#group").selectOption("8B");assert.equal(await p2.locator("#report tbody tr").count(),0);assert.equal(jsErrors.length,0,jsErrors.join("\n"));
 console.log("PASS browser UI with mocked API: auth, rejection, approval, gates, logout, fresh-context resume, identity separation, teacher filters");
 await c2.close();
}finally{await browser.close()}