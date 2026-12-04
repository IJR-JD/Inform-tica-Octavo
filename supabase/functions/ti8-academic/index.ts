import {parseHTML} from "npm:linkedom@0.18.12";
import * as CSSOM from "npm:cssom@0.5.0";
import catalog from "./catalog.json" with {type:"json"};
import {validate} from "./validator.mjs";
const {document}=parseHTML("<html><body></body></html>");
Object.assign(globalThis,{document,CSSStyleSheet:class{cssRules:unknown[]=[];replaceSync(s:string){this.cssRules=CSSOM.parse(s).cssRules}}});
const url=Deno.env.get("SUPABASE_URL")!,secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
Deno.serve(async req=>{
 const origin=req.headers.get("origin")||"",allowed=origin==="https://ijr-jd.github.io"||/^http:\/\/(localhost|127\.0\.0\.1):\d{1,5}$/.test(origin);
 const headers={"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin","Access-Control-Allow-Origin":allowed?origin:"null","Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS"};
 const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
 if(req.method==="OPTIONS")return new Response(null,{status:allowed?204:403,headers});
 if(!allowed||req.method!=="POST")return reply({error:"Forbidden"},403);
 try{
  const token=req.headers.get("authorization");if(!token?.startsWith("Bearer "))return reply({error:"Unauthorized"},401);
  const auth=await fetch(url+"/auth/v1/user",{headers:{apikey:secret,Authorization:token}});
  if(!auth.ok)return reply({error:"Unauthorized"},401);
  const user=await auth.json();if(!user.id||user.is_anonymous||!user.email_confirmed_at)return reply({error:"Unauthorized"},401);
  const raw=await req.text();if(raw.length>24000)return reply({error:"Request too large"},413);
  const body=JSON.parse(raw);const action=body.action;if(!Number.isInteger(body.year)||body.year<2026||body.year>2100)return reply({error:"Invalid year"},400);let data:Record<string,unknown>={year:body.year};
  if(action==="dashboard"){if(!Number.isInteger(body.year)||body.year<2026||body.year>2100)return reply({error:"Invalid year"},400);data={year:body.year}}
  else if(action==="entry"||action==="attempt"){if(!uuid.test(body.request_id)||!["web","local"].includes(body.source))return reply({error:"Invalid request"},400);data={...data,request_id:body.request_id,source:body.source};if(action==="attempt"){const item=catalog.find(x=>x.module===body.module&&x.stage===body.stage&&x.index===body.index);if(!item)return reply({error:"Invalid exercise"},400);data={...data,module:item.module,stage:item.stage,index:item.index,passed:validate(item,body.answer)}}}
  else if(!["profile","progress"].includes(action))return reply({error:"Invalid action"},400);
  const db=await fetch(url+"/rest/v1/rpc/ti8_academic_gateway",{method:"POST",headers:{apikey:secret,Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify({p_user:user.id,p_action:action,p_data:data})});
  if(!db.ok){const e=await db.json().catch(()=>({}));const known=["Forbidden","Theory incomplete","Previous module incomplete","Prerequisite incomplete","Too many attempts","Request conflict"];const msg=known.includes(e.message)?e.message:"Academic request rejected";return reply({error:msg},msg==="Too many attempts"?429:msg==="Forbidden"?403:409)}
  return reply(await db.json());
 }catch{return reply({error:"Invalid or unavailable request"},400)}
});
