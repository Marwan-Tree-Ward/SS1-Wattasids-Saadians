// ---------- Food ----------
// Each people counts its grain in its own measure
const GRAIN={ib:f=>f==='POR'?'alqueires':'fanegas',ma:()=>'mudds',de:()=>'mudds',ot:()=>'kiles',so:()=>'sunnus',gu:()=>'baskets of gofio'},grainU=f=>(GRAIN[FAC[f].cult]||GRAIN.ma)(f);
const FOODL=['Starving','Short rations','Well fed','Full stores'],FOODC=['#ff9d8c','#ffd27a','#cfe0ff','#b9f0c4'];
const FOODX=['Every company loses 6% of its health each turn and fights 15% worse.','Everyone is on 60% rations, and resting companies do not recover.','Nothing to worry about.','Resting companies recover a little faster.'];
const eats=u=>isCamp(u)||isNav(u)?0:parts(u).reduce((s,p)=>s+(UT[p.t].cat==='cav'?20:10),0);
const forages=u=>M.ter[u.i]&&(M.ter[u.i]===T.FARM||M.ter[u.i]===T.PLAIN)&&!CAT[u.i]&&!S.units.some(o=>atWar(o.f,u.f)&&M.dist(o.i,u.i)<=2);
// a town whose sea road is held by the enemy
const seaShut=c=>!!(S.scn&&S.scn.block&&S.scn.block.some(b=>b.c===c.id&&b.at.every(i=>OCC[i]&&atWar(OCC[i].f,c.own))));
function foodB(f){let eat=0,gr=0;for(const u of S.units)if(u.f===f){const e=eats(u);eat+=forages(u)?e/2:e;if(isCamp(u)&&!u.pk&&!u.folk)gr+=20}for(const c of S.cities)if(c.own===f)gr+=c.bld?(c.bld==='souk'?15:0):besieged(c)||S.scn&&(SCN[S.scid].nofarm||[]).includes(c.id)?0:c.tier*20;return{eat:Math.round(eat),gr,net:Math.round(gr-eat)}}
const foodL=(have,net)=>net>=0?(have>0||net>0?3:2):have<=0?0:have<-net*3?1:have<-net*9?2:3;
function foodStart(){const sc=SCN[S.scid];for(const f in S.facs){const b=foodB(f),k=S.side[f],n=sc.food?sc.food[k]:Math.round(sc.max*.85);S.facs[f].food=Math.round(Math.max(b.eat,40)*n/10)*10;S.facs[f].fl=foodL(S.facs[f].food,b.net)}}
function foodTurn(f){const p=F(f);if(p.food==null){p.food=foodB(f).eat*10;p.fl=2}
 for(const u of S.units)if(u.f===f&&u.sup&&!damOf()){const c=S.cities.find(c=>!c.bld&&friendly(c.own,f)&&(c.port||(SCN[S.scid].quay||[]).includes(c.id))&&c.hx.some(h=>M.dist(h,u.i)<=2));if(!c)continue;if(seaShut(c)){UI.fx('text',{i:u.i,s:'No boat can land',c:'#ffb0a0'});UI.log(`Both beaches are held, and no boat can reach ${c.n}`,u.i,[f],1);continue}const n=SCN[S.scid].cargo||300;u.sup=0;p.food+=n;UI.fx('text',{i:c.i,s:`+${n} ${grainU(f)}`,c:'#b9f0c4'});UI.log(`Supplies reach ${c.n}: ${n} ${grainU(f)}`,c.i,[f],1);talkAt('supply')}
 const b=foodB(f),was=p.fl,e=was===1||was===0?b.eat*.6:b.eat;p.food=clamp(Math.round(p.food+b.gr-e),0,9999);p.fl=foodL(p.food,b.net);
 if(p.fl===0){let n=0;for(const u of S.units)if(u.f===f&&!isNav(u)&&!isCamp(u)){const d=Math.min(u.hp-8,Math.round(maxhp(u)*.06));if(d>0){u.hp-=d;trim(u);n++}}if(n){UI.log(`Hunger: ${thef(f)} ${vb(f,'starve')}`,null,[f],1);talkAt('hunger')}}
 else if(p.fl!==was&&p.fl<2)UI.log(`Short rations for ${thef(f)}`,null,[f],1)}
const foodMul=f=>{const p=S.facs[f];return p&&p.fl===0?.85:1};
// gold each turn in a battle
const goldB=f=>S.cities.reduce((s,c)=>s+(c.own===f?(c.bld?(BGOLD[c.bld]||0):c.tier*9):0),0)+S.units.reduce((s,u)=>s+(u.f===f&&isCamp(u)&&!u.pk?10:0),0);
// ---------- Boats ----------
// Soldiers do not carry ships about with them. They need a friendly harbor, or boats they built from standing timber by the water, or the boats they landed with
const canBuildBoat=u=>!isNav(u)&&!isCamp(u)&&!u.kit&&!u.bt&&!u.act&&!u.moved&&M.ter[u.i]===T.FOREST&&M.nb[u.i].some(n=>!M.ter[n]);
function buildBoat(u){if(!canBuildBoat(u))return false;u.bt=1;u.act=1;u.mv=0;u.acted0=1;UI.fx('text',{i:u.i,s:'Building boats',c:'#ffe27a'});UI.log(`The ${lname(u.t)} fell trees for boats`,u.i,[u.f]);return true}
// ---------- Difficulty ----------
const DIFN={ma:['Qaid','Emir','Sultan'],de:['Sheikh','Amghar','Amenokal'],ib:['Captain','Prince','King'],ot:['Bey','Pasha','Sultan'],so:['Fari','Kurmina-fari','Askia'],gu:['Guayre','Faycan','Guanarteme']},difN=f=>f==='MAL'?['Farba','Faama','Mansa']:DIFN[FAC[f].cult]||DIFN.ma;
