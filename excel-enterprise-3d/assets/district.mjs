// Factory District: original static scenery. No remote assets, no simulation side effects.
export const DISTRICT=[
 {id:'reception-kiosk',name:'Puesto de recepción',category:'Recepción'},
 {id:'safety-rail',name:'Barrera de seguridad',category:'Seguridad'},
 {id:'quality-bench',name:'Mesa de inspección',category:'Producción'},
 {id:'dispatch-bay',name:'Muelle de despacho',category:'Logística'},
 {id:'utility-station',name:'Estación de servicios',category:'Infraestructura'},
 {id:'entry-gate',name:'Pórtico de acceso',category:'Recepción'}
];
export const PALETTE={navy:0x254456,teal:0x168f83,blue:0x4294c0,amber:0xe8b94c,cream:0xf7f4e9,concrete:0xd5dfdb,asphalt:0x758a92,glass:0xa6dce0,steel:0x627983,white:0xffffff,wood:0xc18e57,green:0x50a88d};
export function createDistrict(T){
 const gs=new Map(),ms=new Map();
 const mat=(color,roughness=.78)=>{let k=color+':'+roughness;if(!ms.has(k))ms.set(k,new T.MeshStandardMaterial({color,roughness}));return ms.get(k)};
 function geo(k,make){if(!gs.has(k))gs.set(k,make());return gs.get(k)}
 function box(p,w,h,d,color,x=0,y=0,z=0){const m=new T.Mesh(geo([w,h,d].join(','),()=>new T.BoxGeometry(w,h,d)),mat(color));m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=h>.18;p.add(m);return m}
 const P=PALETTE;
 function rail(p){for(const x of [-1.1,0,1.1]){box(p,.13,1.02,.13,P.amber,x,.51);box(p,.26,.08,.26,P.navy,x,.04)}for(const y of [.42,.94])box(p,2.35,.095,.11,P.amber,0,y);for(let i=0;i<4;i++)box(p,.19,.12,.13,P.navy,-.83+i*.55,.94)}
 function kiosk(p){box(p,2.2,.13,1.25,P.concrete,0,.065);box(p,1.8,.88,.82,P.teal,0,.57);box(p,1.94,.12,.99,P.cream,0,1.05);box(p,1.1,.42,.025,P.navy,0,.66,.43);for(let j=0;j<3;j++)box(p,.23,.08,.026,P.cream,-.31+j*.31,.67,.45);box(p,.5,.08,.35,P.navy,.5,1.15,.02);box(p,.48,.36,.075,P.navy,.5,1.36,-.09);box(p,.39,.27,.08,P.glass,.5,1.36,-.04);box(p,.32,.055,.28,P.cream,-.49,1.14,.09)}
 function bench(p){for(const x of [-.85,.85])for(const z of [-.42,.42])box(p,.12,.85,.12,P.steel,x,.43,z);box(p,2.05,.13,1.13,P.cream,0,.92);box(p,1.83,.08,.94,P.navy,0,.27);box(p,1.87,.55,.1,P.teal,0,1.24,-.46);for(let i=0;i<3;i++){box(p,.36,.09,.36,P.wood,-.6+i*.6,1.04,.16);box(p,.25,.025,.24,P.cream,-.6+i*.6,1.1,.16)}box(p,.09,.63,.09,P.steel,.83,1.29,-.32);box(p,.53,.10,.32,P.amber,.6,1.65,-.28)}
 function bay(p){box(p,3.1,.17,2.25,P.concrete,0,.085);box(p,3.1,.07,.15,P.amber,0,.19,-1.04);for(const x of [-1.45,1.45]){box(p,.16,2.28,.16,P.steel,x,1.14,-.88);box(p,.29,.12,.3,P.amber,x,.06,-.88)}box(p,3.08,.17,.2,P.navy,0,2.23,-.88);for(let i=0;i<6;i++)box(p,.27,.018,.15,P.cream,-1.25+i*.5,.185,.99)}
 function utilities(p){box(p,2.15,.12,.94,P.concrete,0,.06);box(p,.88,1.55,.72,P.navy,-.54,.89);box(p,.91,1.55,.72,P.teal,.48,.89);for(const x of [-.54,.48]){box(p,.58,.31,.03,P.glass,x,1.29,.38);box(p,.075,.35,.035,P.steel,x+.28,.76,.38);for(let j=0;j<4;j++)box(p,.56,.055,.025,P.steel,x,.35+j*.12,.38)}}
 function gate(p){for(const x of [-1.5,1.5]){box(p,.35,2.7,.35,P.navy,x,1.35);box(p,.61,.14,.61,P.concrete,x,.07)}box(p,3.35,.55,.39,P.teal,0,2.55);box(p,2.12,.31,.028,P.cream,0,2.55,.21);for(let i=0;i<5;i++)box(p,.22,.10,.032,P.navy,-.7+i*.35,2.55,.23);for(const x of [-1.5,1.5])box(p,.35,.12,.36,P.amber,x,2.83)}
 const builders={'reception-kiosk':kiosk,'safety-rail':rail,'quality-bench':bench,'dispatch-bay':bay,'utility-station':utilities,'entry-gate':gate};
 function build(id){if(!Object.hasOwn(builders,id))throw Error('Unknown district asset '+id);const g=new T.Group();g.userData.districtId=id;builders[id](g);return g}
 function install(scene){const props=[];const add=(id,x,z,ry=0)=>{const g=build(id);g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);props.push(g);return g};
 // Keep all main pick targets and truck paths unobstructed.
 add('reception-kiosk',-7.5,11.0,Math.PI);add('reception-kiosk',-1.4,11.0,Math.PI);add('reception-kiosk',4.7,11.0,Math.PI);
 add('safety-rail',-13.4,-8.9,Math.PI/2);add('safety-rail',-13.4,-5.9,Math.PI/2);add('safety-rail',6.3,-5.0,Math.PI/2);
 add('quality-bench',-.1,-9.3);add('dispatch-bay',11.6,-10.9);add('dispatch-bay',11.6,9.1,Math.PI);
 add('utility-station',-13.7,2.4,Math.PI/2);add('entry-gate',-15.5,8.6,Math.PI/2);
 // Flat safety markings and pedestrian crossings; no geometry above vehicle tracks.
 for(let j=0;j<8;j++){const p=new T.Group();box(p,.21,.012,1.04,P.cream,0,.15,0);p.position.set(8.1+j*.88,0,8.2);scene.add(p)}
 for(const z of [-8.6,-4.5])for(const x of [-10.8,-6.3,-1.8,2.7]){const p=new T.Group();for(const dx of [-1.62,1.62])box(p,.055,.008,3.1,P.amber,dx,.148,1.7);box(p,3.28,.008,.055,P.amber,0,.148,.15);scene.add(p)}
 return props}
 return {build,install,stats:()=>({geometries:gs.size,materials:ms.size})}
}
