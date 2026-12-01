import {assess,decisionCells,evaluateCell} from './formulas.mjs';
export const referenceData=level=>level?{H2:level.qty[0],H3:level.qty[1],H4:level.qty[2],H5:level.stock,H6:level.raw,H7:Math.min(...level.prices),I2:level.prices[0],I3:level.prices[1],I4:level.prices[2]}:{};
export const referenceLabels={H2:'Pedido 1 · cantidad',H3:'Pedido 2 · cantidad',H4:'Pedido 3 · cantidad',H5:'Inventario inicial',H6:'Materia prima inicial',H7:'Precio objetivo / menor techo',I2:'Cliente 1 · precio máximo',I3:'Cliente 2 · precio máximo',I4:'Cliente 3 · precio máximo'};
const task=(role,cell,label,hint,functions,refs,expected,probes)=>({role,cell,label,hint,functions,refs,expected,probes});
const sum=c=>c.H2+c.H3+c.H4;
const buy=()=>task('Operations','B4','Compras sin desperdicio · SUMA + MAX','Suma las cantidades H2:H4, resta H5 y H6; impide compras negativas con MAX.', ['SUM','MAX'],['H2','H3','H4','H5','H6'],c=>Math.max(0,sum(c)-c.H5-c.H6),[{H2:35,H5:5},{H5:200}]);
const refs=[2,3,4].map(n=>task('Orders','B'+n,'Pedido '+(n-1)+' · referencia H'+n,'Vincula la celda editable con la cantidad del pedido en H'+n+'.',[],['H'+n],c=>c['H'+n],[{['H'+n]:57},{['H'+n]:8}]));
export const TASKS=[
refs,
[buy()],
[task('Sales','B3','Descuento calculado · REDONDEAR','Calcula el porcentaje necesario para pasar del precio B2 al objetivo H7. Redondea a cero decimales.',['ROUND'],['B2','H7'],c=>Math.round((1-c.H7/evaluateCell(c,'B2'))*100),[{B2:'150',H7:90},{B2:'100',H7:85}])],
[task('Operations','B3','Personal condicionado · SI','Si B2×20 cubre la demanda total menos H5, asigna dos trabajadores por máquina; de lo contrario, cero.',['IF','SUM'],['B2','H2','H3','H4','H5'],c=>evaluateCell(c,'B2')*20>=sum(c)-c.H5?evaluateCell(c,'B2')*2:0,[{B2:'2'},{B2:'4'},{H2:100}])],
[buy(),task('Sales','B2','Precio competitivo · MIN','Selecciona el menor precio máximo de los tres clientes I2:I4.',['MIN'],['I2','I3','I4'],c=>Math.min(c.I2,c.I3,c.I4),[{I2:140,I3:95,I4:120},{I4:80}])]
];
const roleKeys={Orders:['p1','p2','p3'],Operations:['machines','workers','materials'],Sales:['price','discount'],Finance:['budget','wage']};
export function skillChecks(r,level){if(!r.campaign||!level)return [];return TASKS[r.campaign.level-1].map(t=>({role:t.role,cell:t.cell,label:t.label,hint:t.hint,ok:assess(t,decisionCells(r.raw[t.role],roleKeys[t.role],referenceData(level)))}))}
