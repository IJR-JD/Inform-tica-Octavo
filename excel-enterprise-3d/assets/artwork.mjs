export const ART_IDS=["welcome","camera","spreadsheet","level-1","level-2","level-3","level-4","level-5"];
export const artUrl=id=>new URL('./art/'+(ART_IDS.includes(id)?id:'welcome')+'.svg',import.meta.url).href;
export const artForStep=(id,level)=>id==='camera'?'camera':id==='practice'||id==='sheet'?'spreadsheet':id==='welcome'?'welcome':'level-'+(level||1);
export const COLORS={navy:'#254456',teal:'#168f83',amber:'#e8b94c',cream:'#f7f4e9',blue:'#4294c0'};
