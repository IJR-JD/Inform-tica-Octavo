import {assess,decisionCells} from './formulas.mjs';
export const referenceData=level=>level?{H2:level.qty[0],H3:level.qty[1],H4:level.qty[2],H5:level.stock,H6:level.raw,H7:Math.min(...level.prices),...(level.bulkThreshold!==undefined?{H8:level.bulkThreshold,H9:level.bulkDiscount}:{}),I2:level.prices[0],I3:level.prices[1],I4:level.prices[2]}:{};
export const referenceLabels={H2:'Pedido 1 · cantidad',H3:'Pedido 2 · cantidad',H4:'Pedido 3 · cantidad',H5:'Inventario inicial',H6:'Materia prima inicial',H7:'Menor precio máximo',H8:'Umbral de descuento',H9:'Descuento contractual (%)',I2:'Cliente 1 · precio máximo',I3:'Cliente 2 · precio máximo',I4:'Cliente 3 · precio máximo'};
const task=(role,cell,label,hint,functions,refs,expected,probes)=>({role,cell,label,hint,functions,refs,expected,probes});
const sum=c=>c.H2+c.H3+c.H4;
const refs=[2,3,4].map(n=>task('Orders','B'+n,'Pedido '+(n-1)+' · referencia H'+n,'Vincula la celda editable con la cantidad del pedido en H'+n+'.',[],['H'+n],c=>c['H'+n],[{['H'+n]:57},{['H'+n]:8}]));
const total=task('Operations','B4','Materia prima · SUMA','Suma el rango de los tres pedidos H2:H4. Una unidad de material permite fabricar una unidad.', ['SUM'],['H2','H3','H4'],sum,[{H2:35,H3:15},{H4:8}]);
const buy=task('Operations','B4','Compra neta · MAX y SUMA','Suma H2:H4, resta H5 y H6; usa MAX para no comprar cantidades negativas.', ['SUM','MAX'],['H2','H3','H4','H5','H6'],c=>Math.max(0,sum(c)-c.H5-c.H6),[{H2:35,H5:5},{H5:200}]);
const price=task('Sales','B2','Precio común · MIN','Aplica MIN al rango I2:I4 para encontrar el menor límite de precio.', ['MIN'],['I2','I3','I4'],c=>Math.min(c.I2,c.I3,c.I4),[{I2:140,I3:95,I4:120},{I4:80}]);
const discount=task('Sales','B3','Descuento por volumen · SI','Si SUMA(H2:H4) alcanza H8, usa el descuento H9; si no, usa cero.', ['IF','SUM'],['H2','H3','H4','H8','H9'],c=>sum(c)>=c.H8?c.H9:0,[{H2:0,H3:0,H4:20},{H8:110,H9:12},{H8:111}]);
export const TASKS=[refs,[...refs,total],[...refs,total,price],[...refs,buy,price],[...refs,buy,price,discount]];
const roleKeys={Orders:['p1','p2','p3'],Operations:['machines','workers','materials'],Sales:['price','discount'],Finance:['budget','wage']};
export function skillChecks(r,level){if(!r.campaign||!level)return [];return TASKS[r.campaign.level-1].map(t=>({role:t.role,cell:t.cell,label:t.label,hint:t.hint,ok:assess(t,decisionCells(r.raw[t.role],roleKeys[t.role],referenceData(level)))}))}
