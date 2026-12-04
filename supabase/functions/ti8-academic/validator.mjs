import "./excel-core.js";
import "./checks.js";
export function validate(item,answer){
 if(item.kind==="choice")return globalThis.TI8WorkshopChecks.choice(item,answer).length===0;
 if(item.kind==="code")return typeof answer==="string"&&answer.length<=16000&&globalThis.TI8WorkshopChecks.code(item,answer).length===0;
 if(item.kind!=="sheet"||!answer||typeof answer!=="object"||Array.isArray(answer))return false;
 const cells={...item.seed};for(const [k,v] of Object.entries(answer)){if(!/^[A-E][1-6]$/.test(k)||typeof v!=="string"||v.length>500)return false;if(!Object.hasOwn(item.targets,k)){if(v!==String(item.seed[k]??""))return false;continue}cells[k]=v}
 return globalThis.TI8WorkshopChecks.sheet(item,cells,globalThis.TI8Excel).length===0;
}
