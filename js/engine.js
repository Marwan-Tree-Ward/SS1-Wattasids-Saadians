// ---------- Game state and rules shared by all modes ----------
let S=null,M=null,OCC=[],CAT=[],TERR=null;
const UI={fx(){},log(){},dirty(){}}; // replaced by the interface
const rnd=()=>Math.random(), pick=a=>a[Math.random()*a.length|0], clamp=(v,a,b)=>v<a?a:v>b?b:v;
const G=g=>S.xg[g]||atAge(g,genYear()); const F=f=>S.facs[f];
// the Wattasids are simply Fez while they rule from it
const overFez=f=>{if(f!=='WAT'||!S)return false;if(S.mode==='battle')return fezIn(S.scid);const c=S.cities&&S.cities.find(c=>c.id==='fez');return!!c&&c.own==='WAT'};
const fezIn=id=>{const y=parseInt((SCN[id]||{}).y);return y>=1472&&y<=1549||id==='tadla1554'};
// the Saadians go by what they rule: the Sous, then Marrakesh, then Morocco once both capitals are theirs. -1 = just the Saadians
const saaIn=id=>{const y=parseInt((SCN[id]||{}).y);return id==='tadla1554'||y<1549&&y>=1525?1:y<1525?0:2};
const saaK=f=>{if(f!=='SAA'&&f!=='SAB'||!S)return-1;if(S.mode==='battle')return f==='SAA'?saaIn(S.scid):-1;if(!S.cities)return-1;if(S.kind==='s'&&f==='SAA')return S.date===4?2:-1;if(f==='SAB')return-1;const h=id=>S.cities.some(c=>c.id===id&&c.own===f),z=h('fez'),m=h('marrakesh');return m?1:z?-1:['taroudant','agadir','tidsi','tiyut'].some(h)?0:-1};
const sideN=(f,id)=>id&&rulName(f,1,id)||(f==='WAT'&&id&&fezIn(id)?'Fez':f==='SAA'&&id?FAC.SAA.s3[saaIn(id)]:FAC[f].s);
const NOART=/^(Fez|Tlemcen|Tadla|Animay|Haskura|Safi|Mazgita|Tansita|Tagmadart|Bani |Algiers|Castile|Spain|Aragon|Portugal|Granada|Songhai|Dendi|Marrakesh|Morocco|Figuig|Majjuja|Mali|Tetouan|Chefchaouen|Dubdu|Badis|Azammur|Tafilalt|Tuat|Dila|Algiers|Tunis|Tripoli|Kuku|Tuggurt|Wargla|Fezzan|Ghadames|Nafusa|Awjila|Tabarka|Al-|Abd|Mulay|Oulad|Bani|Ait)/;
// realms that carry a province's name, or were born in a revolt, bring their own article
const artOf=f=>{if(!S||S.mode!=='conquest')return null;const x=FAC[f];if(x&&x.pend)return'the ';const t=ttlOf(f);if(t)return t[0]==='%'?P16[t.slice(1)].a:'';if(x&&x.born)return x.kind==='tribe'?'the ':x.kind==='prov'?(Object.values(P16).find(p=>p.n===x.s)||{a:''}).a:'';return null};
// in the Sudan peoples take an article and countries do not: the Mossi, but Bornu
const PEOPN=new Set('KOT MOS BUL DGN ZRM MGS TED MRG NGZ KKA GWR DGB MMP BNK BFD SUS MNE TUA MAQ SHB AZJ'.split(' ')),noArt=(f,n)=>NOART.test(n)||typeof SUDF!=='undefined'&&SUDF.has(f)&&!PEOPN.has(f);
const thef=(f,cap)=>{const n=fname(f,1),a=artOf(f);if(a!=null)return(cap&&a?'The ':a)+n;return(noArt(f,n)?'':cap?'The ':'the ')+n};
const vb=(f,v)=>v+(artOf(f)!=null?(FAC[f].pend||FAC[f].kind==='tribe'&&!ttlOf(f)?'':'s'):/^(Sous|Iberian Union)$/.test(fname(f,1))||noArt(f,fname(f,1))&&!/^(Oulad|Awlad|Bani|Ait)/.test(fname(f,1))?'s':'');
const fname=(f,short)=>{const x=FAC[f];if(S){const r=rulName(f,short);if(r)return r}if(S&&S.mode==='conquest'){if(x&&x.pend)return'Rebels of '+(x.kind==='tribe'?'the '+x.s:x.kind==='prov'?thef0(x.s):x.s);const t=tName(f,short);if(t)return t}{const k=saaK(f);if(k>=0)return short?FAC.SAA.s3[k]:FAC.SAA.n3[k]}if(S&&S.mode==='conquest'&&S.date===4){if(f==='CAS')return'Iberian Union';if(f==='SON'&&S.cities&&!S.cities.some(c=>c.own==='SON'&&(c.id==='gao'||c.id==='timbuktu'))&&S.cities.some(c=>c.own==='SON'))return short?'Dendi':'Songhai of Dendi'}if(S&&S.mode==='conquest'&&S.alias&&S.alias[f])return S.alias[f][short?1:0];if(overFez(f))return short?x.s2:x.n2;return S&&S.mode==='conquest'&&f==='CAS'&&S.year>=1500?(short?x.s2:x.n2):S&&S.mode==='conquest'&&f==='OTT'&&short?'Algiers':f==='SAB'&&S&&S.sabName?S.sabName:(short?x.s:x.n)};
const thef0=s=>{const p=Object.values(P16).find(p=>p.n===s);return(p?p.a:'')+s};
const key2=(a,b)=>a<b?a+b:b+a;
function atWar(a,b){if(a===b)return false;if(S.mode==='battle')return S.side[a]!==S.side[b]&&!(S.idle&&(S.idle===a||S.idle===b));if(a==='REB'||b==='REB')return true;if(a==='PIR'||b==='PIR'){const o=a==='PIR'?b:a;return!!FAC[o]&&FAC[o].r==='C'}return S.dip[key2(a,b)]==='war'}
function friendly(a,b){if(a===b)return true;if(S.mode==='battle')return S.side[a]===S.side[b];return S.dip[key2(a,b)]==='ally'||S.ov[a]===b||S.ov[b]===a}
const isNav=u=>UT[u.t].cat==='nav';
const parts=u=>u.sub?[u,...u.sub]:[u]; // up to three units may march and fight as one group
function maxhp(u){let m=0;for(const p of parts(u))m+=UT[p.t].hp+(p.lv||0)*10;return m}
const hasCat=(u,c)=>parts(u).some(p=>UT[p.t].cat===c);
// losses fall on the last unit in the group first
function trim(u){while(u.sub&&u.sub.length&&u.hp>0){const p=u.sub[u.sub.length-1],m=UT[p.t].hp+(p.lv||0)*10;if(u.hp>maxhp(u)-m)break;u.sub.pop();const f=F(u.f);if(f){f.lost=(f.lost||0)+m;if(UT[p.t].cat==='nav')f.sunk=(f.sunk||0)+1}UI.log(`${uname(p.t)} destroyed`,u.i,[u.f]);if(!u.sub.length)delete u.sub;if(S.mode==='battle'&&UT[p.t].T.breach)gunsGone(u.f)}}
const gunsGone=f=>{if(!S.units.some(x=>x.f===f&&x.hp>0&&parts(x).some(p=>UT[p.t].T.breach)))talkAt('guns')};
const isCamp=u=>u.t==='douar';
const canJoin=(u,v)=>u!==v&&u.f===v.f&&!isCamp(u)&&!isCamp(v)&&isNav(u)===isNav(v)&&(isNav(u)?wet(u.i)&&rcr(u)===rcr(v):!!M.ter[u.i])&&(isNav(u)||!!M.ter[v.i])&&parts(u).length+parts(v).length<=3&&!(u.g&&v.g);
function join(u,v,cost){const lead=u.g&&!v.g?u:v,oth=lead===u?v:u,at=v.i,mv=Math.max(0,Math.min(v.mv,u.mv-(cost||0))),act=u.act||v.act?1:0,hp=u.hp+v.hp;for(const x of[u,v])if(OCC[x.i]===x)OCC[x.i]=null;S.units.splice(S.units.indexOf(oth),1);lead.sub=[...(lead.sub||[]),{t:oth.t,lv:oth.lv||0},...(oth.sub||[])];lead.i=at;OCC[at]=lead;lead.mo=(mo(u)*u.hp+mo(v)*v.hp)/Math.max(1,hp);lead.hp=hp;const cp=(u.cap||0)+(v.cap||0);if(cp)lead.cap=cp;lead.mv=mv;lead.act=act;lead.hold=0;lead.moved=1;lead.still=0;return lead}
function split(u){if(!u.sub)return 0;const k=u.hp/maxhp(u);let n=0;for(let j=u.sub.length-1;j>=0;j--){const h=M.nb[u.i].find(h=>!M.ter[h]===isNav(u)&&!OCC[h]&&M.riv[h]!==2&&!(CAT[h]&&!friendly(CAT[h].own,u.f)));if(h==null)break;const p=u.sub.splice(j,1)[0],w=mk(u.f,p.t,h,{lv:p.lv,hp:Math.max(.05,k)});w.mo=mo(u);w.act=u.act;w.mv=0;w.moved=1;n++}if(!u.sub.length)delete u.sub;u.hp=Math.max(1,Math.round(maxhp(u)*k));return n}
function mk(f,t,i,o={}){t=cast(t,f,i,o.as);const u={id:S.uid++,f,t,i,hp:0,lv:o.lv||0,xp:0,mv:0,act:1,g:o.g||null,hold:o.hold?1:0,still:0};u.hp=Math.round(maxhp(u)*(o.hp||1));S.units.push(u);OCC[i]=u;return u}
// a city stands on one center hex and, for the great ones, several quarters behind the same wall
function siteCity(lo,la,port){const i=M.place(lo,la,{port,no:i=>CAT[i]||M.riv[i]>1});if(M.ter[i]===T.MOUNT||M.ter[i]===T.MARSH)M.ter[i]=T.HILL;CAT[i]=1;return i}
// the hex beside a town that lies nearest to a given direction: castles and kasbahs stand against the wall of their city
function sideFort(m,dx,dy){let b=-1,bs=-9;const L=Math.hypot(dx,dy)||1;for(const h of m.hx)for(const k of M.nb[h]){if(CAT[k]||m.hx.includes(k)||!M.ter[k]||M.riv[k]>1)continue;const x=M.cx(k)-M.cx(m.i),y=M.cy(k)-M.cy(m.i),s=(x*dx+y*dy)/L/(Math.hypot(x,y)||1);if(s>bs+1e-6){bs=s;b=k}}if(b>=0&&(M.ter[b]===T.MOUNT||M.ter[b]===T.MARSH||M.ter[b]===T.PEAK))M.ter[b]=T.HILL;return b}
function quarters(i,n,have){const hx=have?have.slice():[i];while(hx.length<=n){let b=-1,bs=1e9;for(const h of hx)for(const k of M.nb[h]){if(hx.includes(k)||!M.ter[k]||M.riv[k]>1||CAT[k])continue;const s=M.dist(k,i)*10-M.nb[k].filter(q=>hx.includes(q)).length*4+((k*7)%5);if(s<bs){bs=s;b=k}}if(b<0)break;hx.push(b);M.ter[b]=T.URBAN;CAT[b]=1}return hx}
// the heart of a town: the hex with the most town around it, so that no wall or beach is a single step from it when it can be helped
function heart(hx){if(hx.length<3)return hx;const v=h=>hx.reduce((s,k)=>s+M.dist(h,k),0)-M.nb[h].filter(k=>hx.includes(k)).length*.7,c=hx.slice().sort((a,b)=>v(a)-v(b))[0];return[c,...hx.filter(h=>h!==c)]}
function rebuild(){OCC=new Array(M.N).fill(null);CAT=new Array(M.N).fill(null);for(const c of S.cities){c.hx=c.hx||[c.i];for(const h of c.hx){CAT[h]=c;if(h!==c.i||c.bld)M.ter[h]=T.URBAN}}for(const u of S.units)OCC[u.i]=u;harbors()}
// every port keeps its ships at a quay outside the wall, on the water
let HARB=[];
function harbors(){HARB=[];const taken=new Set();for(const c of S.cities){c._hb=-1;if(c.rp)delete c.rp;if(!c.port&&!c.bld&&!c.grp&&c.id!=='timbuktu'&&S.mode==='conquest'&&S.date===4){let b=-1;for(const h of c.hx)for(const n of M.nb[h])if(navR(n)&&!CAT[n]&&!taken.has(n)&&(b<0||M.cy(n)>M.cy(b)))b=n;if(b>=0){c.rp=1;c._hb=b;taken.add(b);HARB[b]=c}continue}if(!c.port||c.bld)continue;let b=-1,bs=1e9;for(const h of c.hx)for(const n of M.nb[h]){if(M.ter[n]||taken.has(n)||M.off&&M.off[n])continue;const up=M.cy(n)<M.cy(h)-9,s=M.dist(n,c.i)*4-M.nb[n].filter(k=>!M.ter[k]).length*.5+(M.nb[n].some(k=>!M.ter[k])?0:9)+(up?9:0);if(s<bs){bs=s;b=n}
  // a quay north of the town would hide behind its towers, so it reaches one hex further out
  if(up)for(const k of M.nb[n])if(!M.ter[k]&&!taken.has(k)&&!(M.off&&M.off[k])&&M.cy(k)<M.cy(n)-9){const v=s-3;if(v<bs){bs=v;b=k}}}c._hb=b;if(b>=0){taken.add(b);HARB[b]=c}}
 // ships saved inside a city by earlier versions move out to the quay
 for(const u of S.units)if(isNav(u)&&!wetU(u,u.i)){const c=CAT[u.i],h=c&&c._hb>=0&&!OCC[c._hb]?c._hb:M.place(M.lon(M.cx(u.i)),M.lat(M.cy(u.i)),{sea:1,no:i=>OCC[i]});if(h>=0){OCC[u.i]=null;u.i=h;OCC[h]=u}}}
function ruins(){if(M._ru)return M._ru;const L=[],t=new Set();if(!M.d.inland)for(const r of RUINS){const x=M.px(r[1]),y=M.py(r[2]);if(x<HS||y<HS||x>M.pw-HS||y>M.ph-HS)continue;if(S.cities.some(c=>c.id===r[0].toLowerCase())||r[0]==='Tazuta'&&S.scid!=='melilla1497')continue;if(r[0]==='Humar'&&(S.scid==='asilah1471'||S.mode==='conquest'&&S.date===0))continue;// still lived in until Asilah fell
const i=M.place(r[1],r[2],{no:i=>CAT[i]||t.has(i)||M.riv[i]>1});if(i>=0&&Math.hypot(M.cx(i)-x,M.cy(i)-y)<HW*2.600){t.add(i);L.push({i,n:r[0],x:r[3]})}}return M._ru=L}
function kill(u){const k=S.units.indexOf(u);if(k>=0)S.units.splice(k,1);if(OCC[u.i]===u)OCC[u.i]=null;
 const f=F(u.f);if(f){f.lost=(f.lost||0)+maxhp(u);if(isNav(u))f.sunk=(f.sunk||0)+parts(u).length}
 if(u.brd){const w=u.brd;if(f)f.lost+=maxhp(w);UI.log(`${w.g?G(w.g).n:'The '+lname(w.t)} ${w.g?'is':'are'} lost with the ship`,u.i,[u.f],1);if(w.g){S.gd[w.g]=S.turn+(S.mode==='conquest'?12:999);S.fallen.push(w.g)}}
 if(u.cap){UI.log(`${u.cap} captives go free`,u.i,[u.f],1);UI.fx('text',{i:u.i,s:u.cap+' freed',c:'#b9f0c4'});u.cap=0}
 if(S.mode==='battle'&&parts(u).some(p=>UT[p.t].T.breach))gunsGone(u.f);if(u.g){S.gd[u.g]=S.turn+(S.mode==='conquest'?12:999);S.fallen.push(u.g);if(S.mode==='battle')talkAt('fall:'+u.g)}}
// Where a turn stands for several days, a company with no enemy near it covers more ground
const longTurn=()=>S.mode==='battle'&&typeof WHEN!=='undefined'&&WHEN[S.scid]&&WHEN[S.scid][1]>=72;
const farFoe=u=>!S.units.some(o=>atWar(o.f,u.f)&&!isNav(o)&&M.dist(o.i,u.i)<=6);
// Men caught asleep in camp do nothing until the enemy is among them or the alarm is raised
const asleep=u=>{const q=S.mode==='battle'&&SCN[S.scid].sleep;return!!q&&S.side[u.f]===q.side&&S.turn<q.t&&(!q.f||q.f.includes(u.f))&&!(S.flag&&S.flag.alarm)};
function moves(u){if(isCamp(u))return u.pk&&!(u.late>S.turn)?u.folk?2:3:0;let m=Math.min(...parts(u).map(p=>UT[p.t].mv));const g=u.g&&G(u.g);if(g&&(g.sk==='van'||g.sk==='guide'))m++;if(u.g&&runOf()&&runOf().g===u.g&&S.flag&&S.flag.via)m-=2;if(!isNav(u)&&!M.ter[u.i])m=6;else if(aura(u,u.i,'guide')&&!tq(u,'guide'))m++;if(M.d.big){const z=M.d.mz||1;if(isNav(u))m=Math.round((m+5+(kn(u,'pilots')?2:0))*z);else if(M.ter[u.i])m=farFoe(u)?Math.round((m*2+2+(kn(u,'scouts')&&UT[u.t].cat!=='art'?1:0))*z):m+2;if(kn(u,'supply')&&hasCat(u,'art'))m++}if(u.cap)m=Math.max(2,m-2);if(longTurn()&&!isNav(u)&&M.ter[u.i]&&farFoe(u))m+=3;return m}
// what a unit sees
const sight=u=>{const t=M.ter[u.i];return Math.max(2,Math.max(...parts(u).map(p=>UT[p.t].vis))+(t===T.HILL||t===T.MOUNT?1:0)-(isNight()?NIGHTV:0))+(M.d.big?4:0)+(M.d.big&&kn(u,'astro')?1:0)};
// strike the tents or pitch them again
const awake=()=>S.mode!=='battle'||S.turn>=(SCN[S.scid].alarm||0);
function packCamp(u){if(u.folk||u.fix)return;u.pk=u.pk?0:1;u.still=0;u.mv=u.pk&&!u.act?2:0;if(!u.pk)u.act=1;UI.fx('text',{i:u.i,s:u.pk?'Tents struck':'Tents pitched',c:'#fff'})}
// the encampment as a place where riders gather
function campPlace(u){return u._cp||(u._cp={id:'camp'+u.id,n:campName(u),own:u.f,tier:1,port:false,camp:u,b:{},get i(){return u.i},get hx(){return[u.i]},get rec(){return u.rec||u.pk},set rec(v){u.rec=v}})}
const royalCamp=f=>['WAT','SAA','SAB','MUY'].includes(f);
const campName=u=>u.nm||(royalCamp(u.f)?'Royal camp':'Encampment');
// the picture of a camp: only a sultan’s own camp has the great pavilion
const campT=u=>u.t==='douar'?u.fix?'village':u.nm?'tents':u.t:u.t;
// people taken in a raid count only once they are aboard
const drops=f=>S.scn&&S.scn.haul&&S.side[f]===S.scn.haul.side?S.scn.haul.at:null;
function land(u){if(!u.cap||!drops(u.f)||!M.ter[u.i])return;const held=S.scn.haul.c.some(id=>{const c=S.cities.find(c=>c.id===id);return c&&friendly(c.own,u.f)&&c.hx.some(h=>M.dist(h,u.i)<=1)}),ship=M.nb[u.i].some(n=>OCC[n]&&isNav(OCC[n])&&friendly(OCC[n].f,u.f));if(!held&&!ship)return;S.haul=(S.haul||0)+u.cap;UI.log(`${u.cap} captives are taken ${ship?'aboard':'behind the walls'}`,u.i,[u.f],1);UI.fx('text',{i:u.i,s:u.cap+' carried off',c:'#ffd0b0'});u.cap=0;talkAt('haul')}
// families on the road: once inside a refuge they are safe
function shelter(u){const sc=S.mode==='battle'&&SCN[S.scid];let c=CAT[u.i];if(isCamp(u)&&u.ppl&&!c&&gateOf()&&fenced(u,u.i))c=gateCity();if(!isCamp(u)||!u.ppl||!sc.refuge||!c||!(sc.refuge.includes(c.id)||sc.refuge.includes(c.grp))||!friendly(c.own,u.f))return false;S.safe=(S.safe||0)+u.ppl;UI.log(`${campName(u)} reach ${rootOf(c).n}: ${u.ppl} people are safe`,u.i,[u.f],1);UI.fx('text',{i:u.i,s:u.ppl+' safe',c:'#b9f0c4'});S.units.splice(S.units.indexOf(u),1);if(OCC[u.i]===u)OCC[u.i]=null;const f=F(u.f);if(f&&S.start)S.start[S.side[u.f]]-=maxhp(u);if(gateOf()&&f){f.gold+=40;for(const v of S.units)if(CAT[v.i]===c||CAT[v.i]&&CAT[v.i].grp===c.id)v.hp=Math.min(maxhp(v),v.hp+15);talkAt('safe')}return true}
function tcost(u,i){const t=M.ter[i],cat=u.sub?(hasCat(u,'art')?'art':hasCat(u,'cav')?'cav':'inf'):UT[u.t].cat;if(CAT[i])return 1;const ps=parts(u);if(M.road&&M.road[i])return(t===T.MOUNT?.9:t===T.WASTE?.8:.5)+(cat==='art'?.2:0)+(t===T.MOUNT&&S.winter?.4:0);if(t===T.PEAK)return 4;if(t===T.WASTE)return prep(u)>2?1.5:4;let c=TC[t];if((t===T.HILL||t===T.MOUNT||t===T.FOREST)&&(u.folk||ps.every(p=>UT[p.t].T.hills)))return M.riv[i]===1?1.5:1;if(t===T.DESERT&&(ps.every(p=>UT[p.t].T.desert)||(u.g&&G(u.g).sk==='guide')))c=1;if(t===T.MOUNT){if(cat==='cav')c=3;if(S.mode==='conquest'&&S.winter)c+=.5}if(cat==='art'&&(t===T.HILL||t===T.FOREST))c=2;if(M.riv[i]===1)c+=.5;if(S.mode==='battle'&&flooded()&&(t===T.PLAIN||t===T.FARM||t===T.MARSH||t===T.STEPPE))c+=.5;return c}
function zoc(u,i){if(isNav(u))return false;for(const n of M.nb[i]){const o=OCC[n];if(o&&atWar(o.f,u.f)&&!isNav(o)&&M.ter[n])return true}return false}
// Peaks stop everyone but mountain men, and even they lose people up there. The empty desert kills an army that has not prepared for it.
// What counts as being prepared: camels, a guide, a store of water and dates, and the cool half of the year
const COOL=()=>{const m=S.year!=null&&S.mode==='conquest'?greg(S.turn).m:1;return m>=10||m<=3};
const prepL=u=>{const cu=FAC[u.f].cult,de=cu==='de';return[['camels',de||anyT(u,'desert')||!!aura(u,u.i,'convoy')],['a desert guide',de||cu==='so'||skill(u,'guide')],['water and dates',de||u.wat>0||!S.players.includes(u.f)],['the cool season',COOL()]]};
const prep=u=>prepL(u).filter(x=>x[1]).length+(kn(u,'desertm')?1:0);
const kn=(u,k)=>{const p=F(u.f);return!!(p&&p.tech&&p.tech[k])},climbs=u=>parts(u).every(p=>UT[p.t].T.hills||kn(u,'mountain')&&UT[p.t].cat==='inf');
// share of its strength a company loses each month out there
const thirst=(u,i)=>{const n=Math.min(4,prep(u));if(kn(u,'camels')&&UT[u.t].cat==='art'&&M.road&&M.road[i])return 0;return M.road&&M.road[i]?[.09,.05,.02,.01,0][n]:[.4,.3,.2,.08,.02][n]};
const canStep=(u,b)=>{const t=M.ter[b];if(t===T.PEAK)return climbs(u);if(t===T.WASTE)return!!(M.road&&M.road[b])||prep(u)>1;return true};
// ---- the great rivers of the Sudan carry boats ----
// The Songhai kept a fleet on the Niger under the hi-koi. River craft go wherever the Niger, the Bani, the Chari, the Logone, the Gambia and the Senegal are deep enough, and on the lakes they join. Sea-going ships cannot.
const RCRAFT=new Set(['cwar','ccarry','malib','kotb','taro','gcan']),NAVR=new Set(['Niger','Bani','Chari','Logone','Gambia','Sénégal'].map(s=>s.normalize('NFC')));
const rvA=()=>{if(M._nr)return M._nr;const A=M._nr=new Uint8Array(M.N);if(S.mode==='conquest'&&S.date===4&&S.kind[0]!=='i')for(const c of M.chains||[])if(c.big&&NAVR.has(c.n.normalize('NFC')))for(const h of c.h){const lo=M.lon(M.cx(h)),la=M.lat(M.cy(h));if(M.riv[h]>1&&!(c.n==='Niger'&&(la<10.3&&lo>3||Math.abs(lo+7.85)<.16)))A[h]=1}return A};// the rapids of Bussa and those below Bamako stop every boat
const navR=i=>!!rvA()[i],rcr=u=>RCRAFT.has(u.t),wetU=(u,i)=>!M.ter[i]||rcr(u)&&navR(i)&&!CAT[i],wet=i=>!M.ter[i]||navR(i);
function entry(u,a,b,first){ // returns [cost, terminal] or null
 const sb=!M.ter[b],sa=!M.ter[a],c=CAT[b];if(M.off&&M.off[b])return null;if(isNav(u))return wetU(u,b)&&!barred(b)?[1,0]:null;if(M.riv[b]===2)return null;if(!isNav(u)&&!canStep(u,b))return null;if(M.d.and&&!isNav(u)&&andDeep(M)[b]>2&&u.f!=='CAS'&&u.f!=='POR'&&u.f!=='GRA')return null;
 if(sb){if(sa)return[1,0];const h=CAT[a];if(u.kit||h&&h.port&&friendly(h.own,u.f))return[2,0];return null}
 if(c&&!friendly(c.own,u.f)){if(!atWar(c.own,u.f)||c.w>0||locked(c,u.f))return null;return[tcost(u,b),b===c.i||zoc(u,b)?1:0]}
 if(sa)return[1,1];
 return[tcost(u,b),zoc(u,b)?1:0]}
// a stockade across a river: raised from both banks, torn at by ships, and when it is whole nothing passes
function damAt(p){// the narrow water nearest the chosen point: one hex, with a bank on either side
 const all=[];for(let i=0;i<M.N;i++)if(!M.ter[i]){const L=M.nb[i].filter(n=>M.ter[n]&&M.riv[n]!==2&&!CAT[n]);let b=null,bd=0;for(const x of L)for(const y of L){const d=Math.hypot(M.cx(x)-M.cx(y),M.cy(x)-M.cy(y));if(d>bd){bd=d;b=[x,y]}}if(bd>HW*1.9)all.push([Math.hypot(M.cx(i)-M.px(p[0]),M.cy(i)-M.py(p[1])),i,b])}
 all.sort((x,y)=>x[0]-y[0]);const[,i,b]=all[0]||[0,M.place(p[0],p[1],{sea:1}),[]];return{h:[i],b}}
const damOf=()=>S.scn&&S.scn.dam,shutUp=()=>damOf()&&(S.dam||0)>=damOf().need,barred=i=>shutUp()&&damOf().h.includes(i);
// a wall raised from nothing: every company in or beside the town that neither marched nor fought adds to it
const worksOf=()=>S.scn&&S.scn.works;
function worksTurn(f){const w=worksOf();if(!w||S.order.find(x=>S.side[x]===S.side[f])!==f||S.side[f]!==w.side)return;const c=S.cities.find(c=>c.id===w.c);if(!c||S.side[c.own]!==w.side||c.w>=c.wm)return;const L=S.units.filter(u=>S.side[u.f]===w.side&&!isNav(u)&&M.ter[u.i]&&!isCamp(u)&&!u.moved&&!u.acted0&&c.hx.some(h=>M.dist(h,u.i)<=1));const n=Math.min(w.cap,L.reduce((s,u)=>s+parts(u).reduce((q,p)=>q+(p.t==='gast'||u.t===p.t&&u.t==='gast'?2:1),0),0));if(!n)return;const a=Math.min(c.wm-c.w,n*w.by);c.w+=a;if(c.k==='open'&&c.w>=c.wm*.5)c.k='fort';UI.fx('text',{i:c.i,s:'Wall +'+a,c:'#ffe27a'});UI.log(`The wall of ${c.n} rises by ${a}`,c.i,[f],1);if(c.w>=c.wm)talkAt('walled')}
// a gate that has to stay open while the garrison is out in the fields
const gateOf=()=>S.scn&&S.scn.gate;
const fenceOf=c=>c._fn||(c._fn=[...new Set(c.hx.concat(...S.cities.filter(q=>q.grp===c.id).map(q=>q.hx)).flatMap(h=>M.nb[h]))].filter(n=>M.ter[n]&&M.riv[n]!==2&&!CAT[n]));
const gateCity=()=>{const q=gateOf();return q&&S.cities.find(c=>c.id===q.c)};
function outside(){const q=gateOf(),c=gateCity();if(!c||S.side[c.own]!==q.side)return[];const fn=fenceOf(c);return S.units.filter(u=>S.side[u.f]===q.side&&!isNav(u)&&!isCamp(u)&&M.ter[u.i]&&!CAT[u.i]&&!fn.includes(u.i)&&M.dist(u.i,c.i)<=q.r)}
const gateOpen=c=>{const q=gateOf();return!!q&&(c.id===q.c||c.grp===q.c)&&outside().length>0};
const fenced=(tu,ti)=>{const q=gateOf(),c=gateCity();return!!c&&S.side[tu.f]===q.side&&S.side[c.own]===q.side&&fenceOf(c).includes(ti)};
// a rock without a spring: once the casks run dry the garrison lives on the one well ashore
const wellOf=()=>S.scn&&S.scn.well;
function wellTurn(f){const q=wellOf();if(!q||S.side[f]!==q.side||S.order.find(x=>S.side[x]===S.side[f])!==f)return;const c=S.cities.find(c=>c.id===q.c);if(!c||S.side[c.own]!==q.side)return;const o=[q.i,...M.nb[q.i]].some(h=>OCC[h]&&S.side[OCC[h].f]===q.side&&!isNav(OCC[h])&&M.ter[h]);if(o){S.casks=Math.min(q.casks,(S.casks||0)+2);UI.fx('text',{i:c.i,s:'Water',c:'#bfe6ff'});return}S.casks=(S.casks||0)-1;if(S.casks>=0){UI.log(`${c.n}: water for ${S.casks} more ${S.casks===1?'turn':'turns'}`,c.i,[f],1);return}S.casks=0;let n=0;for(const u of S.units)if(S.side[u.f]===q.side&&CAT[u.i]===c){const d=Math.min(u.hp-5,Math.round(maxhp(u)*q.dmg));if(d>0){u.hp-=d;trim(u);n++;UI.fx('hurt',{u,d})}}if(n)UI.log(`${c.n} has no water. The garrison is failing`,c.i,[f],1),talkAt('dry')}
function damTurn(f){const d=damOf();if(!d||S.order.find(x=>S.side[x]===S.side[f])!==f)return;const fort=S.cities.find(c=>c.id===d.c),ship=i=>OCC[i]&&isNav(OCC[i])&&S.side[OCC[i].f]!==d.side;
 if(S.side[f]===d.side){if(shutUp())return;if(d.b.every(i=>OCC[i]&&S.side[OCC[i].f]===d.side)){if(d.h.some(ship)){UI.log('A ship lies in the gap, so the stockade cannot be raised',d.h[0],[f],1);return}S.dam=(S.dam||0)+1;UI.fx('text',{i:d.h[0],s:`Stockade ${S.dam}/${d.need}`,c:'#ffe27a'});if(shutUp()){UI.log('The river is shut',d.h[0],[f],1);talkAt('shut')}else{UI.log(`The stockade grows: ${S.dam} of ${d.need}`,d.h[0],[f],1);talkAt('dam')}}return}
 // the besieged side
 if((S.dam||0)>0&&d.h.some(h=>M.nb[h].some(ship))&&!d.b.every(i=>OCC[i]&&S.side[OCC[i].f]===d.side)){S.dam--;UI.fx('text',{i:d.h[0],s:'Stakes torn out',c:'#ffd0b0'});UI.log('The ships’ crews tear at the stockade',d.h[0],[f],1)}
 if(!fort||S.side[fort.own]===d.side)return;
 const sup=S.units.find(u=>u.sup&&S.side[u.f]!==d.side&&fort.hx.some(h=>M.dist(h,u.i)<=2));if(sup){sup.sup=0;fort.w=Math.min(fort.wm,fort.w+40);S.shut=Math.max(0,(S.shut||0)-1);for(const u of S.units)if(S.side[u.f]!==d.side&&fort.hx.some(h=>M.dist(h,u.i)<=2))u.hp=Math.min(maxhp(u),u.hp+30);UI.fx('text',{i:fort.i,s:'Supplies landed',c:'#b9f0c4'});UI.log('Bread, powder and timber reach the fort',fort.i,[f],1);talkAt('supply')}
 else if(shutUp()){S.shut=(S.shut||0)+1;fort.w=Math.max(0,fort.w-14);UI.fx('text',{i:fort.i,s:`Cut off ${S.shut}/${d.starve}`,c:'#ffb0a0'});UI.log(`${fort.n} is cut off: ${S.shut} of ${d.starve}`,fort.i,[f],1)}
 for(const u of S.units.slice())if(!isNav(u)&&S.side[u.f]!==d.side&&M.ter[u.i]&&fort.hx.some(h=>M.dist(h,u.i)<=2)){const n=Math.max(2,Math.round(maxhp(u)*(shutUp()?.08:.05)));if(u.hp-n>12){u.hp-=n;trim(u)}}}
function reach(u){const R=new Map([[u.i,{c:0,p:-1,t:0}]]);if(u.mv<=0)return R;const max=u.mv,B=[[[0,u.i]]];
 for(let z=0;z<B.length;z++){const L=B[z];if(!L)continue;for(let q=0;q<L.length;q++){const[c,i]=L[q],me=R.get(i);if(c>me.c||me.t)continue;
  for(const n of M.nb[i]){const o=OCC[n];if(o&&!friendly(o.f,u.f))continue;const e=entry(u,i,n);if(!e)continue;let nc=c+e[0];if(nc>max+1e-6){if(i===u.i&&max>=UT[u.t].mv&&!(M.ter[i]===0))nc=max;else continue}const r=R.get(n);if(!r||nc<r.c-1e-9){R.set(n,{c:nc,p:i,t:e[1]});const k=Math.round(nc*10);(B[k]=B[k]||[]).push([nc,n])}}}}
 for(const[i]of R)if(i!==u.i&&OCC[i])R.get(i).x=1; // pass-through only
 return R}
function pathTo(R,i){const p=[];while(i>=0){p.unshift(i);i=R.get(i).p}return p}
function moveUnit(u,i,R){R=R||reach(u);const e=R.get(i);if(!e||e.x||i===u.i)return false;const path=pathTo(R,i);const wasSea=!M.ter[u.i];if(OCC[u.i]===u)OCC[u.i]=null;u.i=i;OCC[i]=u;u.mv=e.t?0:Math.max(0,u.mv-e.c);if(wasSea&&M.ter[i]&&!isNav(u)){u.mv=0;if(S.mode==='conquest')u.kit=0}u.still=0;u.moved=1;u.run=(u.run||0)+path.length-1;UI.fx('move',{u,path});if(wasSea&&M.ter[i]&&!isNav(u)&&stormy()){const m=stormy(),d=Math.min(u.hp-10,Math.round(maxhp(u)*(m.lo+rnd()*(m.hi-m.lo))));if(d>0){u.hp-=d;trim(u);UI.fx('hurt',{u,d});UI.log(`The surf drowns ${d} of the ${lname(u.t)}`,i,[u.f])}talkAt('surf')}
 const c=CAT[i];if(c&&c.i===i&&!friendly(c.own,u.f)&&atWar(c.own,u.f)&&!isNav(u))capture(c,u.f,u);
 if(u.cap)land(u);if(isCamp(u))shelter(u);
 return true}
function capture(c,f,u){const old=c.own;c.own=f;if(S.mode==='battle'&&!c.bld&&F(f)&&F(f).food!=null){const p=F(old),n=Math.min(p&&p.food||0,c.tier*60);if(n>0){p.food-=n;F(f).food+=n}}c.w=Math.round(c.wm*.3);{const big=!c.bld&&(c.tier>1||c.wm>0),q=c.bld==='mosque'?7:big?8:c.bld?0:3,far=S.mode==='battle';if(q)for(const o of S.units){if(isCamp(o)||!far&&M.dist(o.i,c.i)>10)continue;if(friendly(o.f,f))setMo(o,q);else if(friendly(o.f,old))setMo(o,-q)}}UI.fx('capture',{c,f,old});UI.log(`${thef(f,1)} ${vb(f,'take')} ${c.n}`,c.i,[f,old]);if(S.mode==='conquest')onCapture(c,f,old,u);else{talkAt('take:'+c.id);if(['asilah','asilahdar'].includes(c.id))talkAt('family');F(f).gold+=30*c.tier;if(u)u.xp+=30}TERR=null}
// ---- combat ----
function stars(u,k){const g=u.g&&G(u.g);return g?g.st[k]:0}
function skill(u,k){return !!(u.g&&G(u.g).sk===k)}
function touching(i,f){let e=0,fr=0;for(const n of M.nb[i]){const o=OCC[n];if(o){if(atWar(o.f,f))e++;else if(friendly(o.f,f))fr++}}return[e,fr]}
const SM=t=>{const u=UT[t];return(u.T.breach?4.2:u.T.lob?2.9:u.cat==='art'?(u.r>1?2.4:.3):u.cat==='cav'?.15:u.cat==='nav'?.8*(u.T.shore?1.7:1):u.fire?.3:.45)*(u.T.storm?1.25:1)};
// peoples who fight better on the ground they know
const HOMEG={SHA:['open plain',[T.PLAIN,T.FARM,T.STEPPE]],CHE:['hills and forest',[T.HILL,T.MOUNT,T.FOREST]],DEB:['hills and forest',[T.HILL,T.MOUNT,T.FOREST]],GHU:['hills and forest',[T.HILL,T.MOUNT,T.FOREST]]},homeGround=(f,t)=>HOMEG[f]&&HOMEG[f][1].includes(t);
const OPEN=t=>t!==T.HILL&&t!==T.MOUNT&&t!==T.FOREST&&t!==T.MARSH;
// Morale runs from 0 to 100. Every company drifts toward what its circumstances call for, and victories, losses and holy places move it.
// It decides how well men fight. Nothing else about a holy place touches a fight directly.
const mo=u=>u.mo==null?60:u.mo;
const setMo=(u,d)=>{u.mo=clamp(mo(u)+d,0,100)};
const moMul=u=>.7+.005*mo(u);
const moName=v=>v<20?'Broken':v<40?'Shaken':v<55?'Uneasy':v<72?'Steady':v<88?'High':'Fervent';
// what holds a company up or drags it down, with the reason in words
function moWhy(u){const L=[],r=FAC[u.f].r;let up=0,dn=0;for(const c of S.cities){if(c.bld!=='mosque')continue;const h=FAC[c.own].r;if(CAT[u.i]===c&&h===r&&(h==='C'||r==='M'))L.push([20,r==='C'?'inside a church':'inside a mosque']);if(!c.ch&&h==='M')continue;const k=M.dist(u.i,c.i)<=12?1:.5;if(h===r)up+=9*k;else if(r!=='G')dn+=10*k}
 if(up)L.push([Math.min(16,Math.round(up)),r==='C'?'a mosque has become a church':'a mosque has been won back']);if(dn)L.push([-Math.min(20,Math.round(dn)),r==='C'?'a church has been lost':'a mosque is in Christian hands']);
 if(u.g)L.push([8,'its commander is present']);const fl=F(u.f)&&F(u.f).fl;if(fl===0)L.push([-22,'starving']);else if(fl===1)L.push([-10,'short rations']);else if(fl===3)L.push([4,'well fed']);
 if(u.hp<maxhp(u)*.4)L.push([-10,'heavy losses']);const e=touching(u.i,u.f)[0];if(e>=3)L.push([-10,'nearly surrounded']);const c=CAT[u.i];if(c&&c.w>0&&friendly(c.own,u.f))L.push([5,'behind walls']);return L}
const moGoal=u=>clamp(60+moWhy(u).reduce((s,x)=>s+x[0],0),5,100);
const sideMo=(f,d)=>{for(const o of S.units)if(!isCamp(o)&&(o.f===f||S.mode==='battle'&&friendly(o.f,f)))setMo(o,d)};
const nearMo=(i,f,r,d)=>{for(const o of S.units)if(!isCamp(o)&&friendly(o.f,f)&&M.dist(o.i,i)<=r)setMo(o,d)};
// night, in campaign battles of sixteen days or fewer that are told in parts of a day
const NIGHTV=2,isNight=()=>!!S&&S.mode==='battle'&&typeof nightAt==='function'&&nightAt(S.scid,S.turn);
function power(u,i,tu,ti,siege){const d=UT[u.t],cat=d.cat,ds=M.dist(i,ti);let raw=d.a*(1+.08*u.lv);if(u.sub){for(const p of u.sub)if(UT[p.t].r>=ds)raw+=.85*UT[p.t].a*(1+.08*(p.lv||0))*(siege?SM(p.t)/SM(u.t):1);if(new Set(parts(u).map(p=>UT[p.t].cat)).size>1)raw*=1.08}let a=raw*moMul(u)*(isNight()&&M.dist(i,ti)>1?.8:1)*foodMul(u.f)*(tq(u,'fury')?.8+.2*u.hp/maxhp(u):.5+.5*u.hp/maxhp(u))*(1+.09*stars(u,CATI[cat]));
 const t=M.ter[i],tt=M.ter[ti];
 if(cat==='cav'&&(tt===T.MOUNT||tt===T.FOREST)&&!d.T.hills)a*=.8;
 if(d.T.raw&&u.hp<maxhp(u)*.5)a*=.85;
 if(d.T.ambush&&(t===T.HILL||t===T.MOUNT||t===T.FOREST))a*=1.2;
 if(aura(u,i,'banner'))a*=1.08;if(d.fire&&aura(u,i,'drill'))a*=1.1;if(dread(u,i))a*=.9;
 if(d.T.wallguard){const h=CAT[i];if(h&&h.w>0&&friendly(h.own,u.f))a*=1.25}
 const wq=wallAt(ti),wl=wq&&wq.w>0;
 if(d.T.charge&&ds===1&&(u.run||0)+(i===u.i?0:M.dist(u.i,i))>=3&&OPEN(tt)&&!wl)a*=1.25;
 if(skill(u,'ambush')&&(t===T.HILL||t===T.MOUNT||t===T.FOREST))a*=1.25;
 if(skill(u,'corsair')&&cat==='nav')a*=1.2;
 if(homeGround(u.f,t))a*=1.1;
 const fa=F(u.f);if(fa){if(fa.mul)a*=fa.mul;if(fa.tech){const k=fa.tech;if(k.powder&&d.fire)a*=1.1;if(k.drill&&cat==='inf')a*=1.12;if(k.crescent&&cat==='cav')a*=1.15;if(k.jinete&&cat==='cav')a*=1.08;if(k.bombard&&siege)a*=1.2;if(k.corsairs&&cat==='nav')a*=1.12}}
 const tf=tu?tu.f:CAT[ti].own;if(FAC[tf].r!==FAC[u.f].r){if(d.T.holy)a*=1.15;if(skill(u,'ghazi'))a*=1.15;if(fa&&fa.jihad>0)a*=1.2}
 const[e]=touching(i,u.f);if(e>=3&&!d.T.firm)a*=.78;
 if(siege){a*=1+.12*stars(u,4);if(skill(u,'siege'))a*=1.4;a*=SM(u.t);if(aura(u,i,'tower'))a*=1.25;{const q=wallAt(ti);if(q&&gateOpen(q))a*=1.5}}
 else if(tu){const c2=UT[tu.t].cat;
  if(cat==='cav'){if(c2==='art')a*=1.6;else if(anyT(tu,'hedge'))a*=.7;else if(UT[tu.t].ro==='levy')a*=1.2;if(aura(tu,ti,'laager'))a*=.85}
  if(d.T.hail&&c2==='inf')a*=1.3;if(d.T.trample&&c2==='inf')a*=1.4;if(d.T.storm&&wl)a*=1.25;if(d.T.ram&&c2==='nav'&&ds===1)a*=1.25;if(d.T.shore&&c2!=='nav')a*=1.4;
  if(d.T.hedge&&c2==='cav')a*=1.35;if(d.fire&&cat==='inf'&&UT[tu.t].ro==='hcav')a*=1.15;
  if(cat==='nav'&&c2!=='nav')a*=M.ter[ti]?.6:1.5;if(cat!=='nav'&&c2==='nav')a*=cat==='art'?1.1:.45;
  let fl=0;for(const n of M.nb[ti]){const o=OCC[n];if(o&&o!==u&&friendly(o.f,u.f))fl++}if(fl){a*=1+Math.min(3,fl)*(d.T.flank?.1:.05);if(skill(u,'moon'))a*=1.25}}
 return a}
function defend(tu,ti,a,by){const ps=parts(tu),dd=ps.reduce((s,p)=>s+UT[p.t].d,0)/ps.length*(by&&tq(by,'pierce')?.5:1);let v=a*100/(100+3*dd*(1+.06*tu.lv))*(2-moMul(tu));let ls=0;if(tu.g){ls=Math.max(...G(tu.g).st);v*=1-.03*ls;if(skill(tu,'stone'))v*=.8;if(anyT(tu,'guard'))v*=.75}if(aura(tu,ti,'shelter'))v*=.9;
 if(isCamp(tu)&&tu.pk)v*=1.5;if(!isNav(tu)){v*=TDEF[M.ter[ti]];if(!M.ter[ti])v*=1.4;if(M.riv[ti]===1)v*=1.1;if(tu.still)v*=.88;if(gateOf()&&fenced(tu,ti))v*=.75;const dk=damOf();if(dk&&S.side[tu.f]===dk.side&&dk.b.includes(ti))v*=.7}const[e]=touching(ti,tu.f);if(e>=3&&!tq(tu,'firm'))v*=1.12;const c=wallAt(ti);if(c&&c.w>0&&!isNav(tu)&&friendly(c.own,tu.f))v*=1-.72*(by&&tq(by,'lob')?.5:1)*c.w/c.wm;return v}
// a citadel or inner building can only be assaulted once the town around it has been taken
// buildings lie inside the town wall: nobody gets at them until it is breached
const rootOf=c=>c.grp&&S.cities.find(q=>q.id===c.grp)||c;
const locked=(c,f)=>{if(!c||!c.grp||!S.scn)return false;const t=rootOf(c);if(t===c||!atWar(t.own,f))return false;return c.bld?t.w>0:(SCN[S.scid].inner||[]).includes(c.id)};
// the wall that shelters a hex: a building inside a standing wall is behind the wall of its town, so a besieger may strike the wall there too
const wallAt=i=>{const c=CAT[i];if(!c||!c.bld)return c;const t=rootOf(c);return t!==c&&t.w>0&&t.own===c.own?t:c};
const wallHx=c=>c.bld||c.grp&&rootOf(c)!==c?c.hx:c.hx.concat(S.cities.filter(b=>b.bld&&b.grp===c.id&&b.own===c.own).flatMap(b=>b.hx));
// who holds the countryside of a town with buildings and a castle
function landOf(c){const r=rootOf(c),all=S.cities.filter(q=>q===r||q.grp===r.id),city=all.filter(q=>!q.bld&&q.k!=='fort'),fort=all.filter(q=>!q.bld&&q.k==='fort'),b=all.filter(q=>q.bld);const ok=f=>{const has=q=>friendly(q.own,f),n=b.filter(has).length;return city.every(has)&&n>=b.length/2||fort.length&&fort.every(has)&&b.length&&n>=b.length*2/3||b.length>=5&&n===b.length};if(r.land&&all.some(q=>friendly(q.own,r.land))&&ok(r.land))return r.land;const t=[...new Set(all.map(q=>q.own))].find(ok);if(t)return r.land=t;if(!r.land||!all.some(q=>q.own===r.land))r.land=r.own;return r.land}
// whose land a hex is. A foothold holds only the ground around it; the rest of the field belongs to the people who live there
// land that belongs to a people even where the nearest town on the map does not: sc.lands=[[owner,polygon],…]
const landX=i=>{const L=S.scn&&S.scn.lands;if(!L||!M.ter[i])return null;const lo=M.lon(M.cx(i)),la=M.lat(M.cy(i));for(const[f,p]of L)if(inPoly(p,lo,la)){const c=TERR&&TERR[i]>=0?S.cities[TERR[i]]:null;if(!c||!inPoly(p,M.lon(M.cx(c.i)),M.lat(M.cy(c.i))))return f}return null};
const landAt=i=>{const k=TERR?TERR[i]:-1,x=landX(i);return x?x:k>=0?landOf(S.cities[k]):S.scn&&S.scn.land&&M.ter[i]?S.scn.land:null};
const stormy=()=>{const m=S.mode==='battle'&&SCN[S.scid].storm;return m&&S.turn<=m.t?m:null};
const canHit=(u,i,ti)=>{const r=UT[u.t].r;if(isCamp(u))return false;if(locked(wallAt(ti),u.f)||isNav(u)&&stormy())return false;if(M.dist(i,ti)>r)return false;if(tq(u,'deploy')&&(i!==u.i||u.moved))return false;if(!isNav(u)&&!M.ter[i])return false;return true};
function guns(c){const f=F(c.own);return(11+6*c.tier+6*((c.b&&c.b.walls)||0)+(f&&f.wfx&&f.wfx.wall?10:0))*clamp(c.w/c.wm,0,1)}
// expected result of u attacking hex ti from hex i
function forecast(u,i,ti){const cw=wallAt(ti),tu=OCC[ti]&&atWar(OCC[ti].f,u.f)?OCC[ti]:null,c=cw&&atWar(cw.own,u.f)?cw:null;const dist=M.dist(i,ti);let o={d:0,w:0,r:0,kill:0};
 if(tu){o.d=defend(tu,ti,power(u,i,tu,ti,0),u);if(c&&c.w>0)o.w=power(u,i,tu,ti,1)*.55;o.d=Math.max(3,o.d);if(o.d>=tu.hp)o.kill=1;
  else if(dist<=UT[tu.t].r&&(M.ter[ti]||isNav(tu))&&!(dist===2&&UT[tu.t].cat==='art'&&UT[u.t].cat!=='art'&&0)){const h=tu.hp;tu.hp=Math.max(1,h-o.d);o.r=defend(u,i,power(tu,ti,u,i,0),tu)*(UT[tu.t].cat==='art'?.4:.72)*(tq(tu,'volley')?1.3:1);tu.hp=h}}
 else if(c){o.w=power(u,i,null,ti,1);if(c.w>0&&dist<=2)o.r=defend(u,i,guns(c)*(dist===2?.6:1));if(o.w>=c.w)o.r*=.4}
 return o}
function xpGain(u,x){u.xp+=tq(u,'learn')?x*2:x;const need=[70,180,340,560][u.lv];if(need&&u.xp>=need){u.lv++;u.hp=Math.min(maxhp(u),u.hp+15);UI.fx('text',{i:u.i,s:'Veteran '+'I'.repeat(Math.min(3,u.lv)),c:'#ffe27a'})}}
function sack(u,c){const near=M.dist(u.i,c.i)===1,n=c.ppl||0;S.ash=(S.ash||[]).concat(c.i);if(n&&drops(u.f)){const k=near?n:0;if(k){u.cap=(u.cap||0)+k;UI.fx('text',{i:c.i,s:k+' taken captive',c:'#ffd0b0'})}UI.log(k?`${campName(c)} ${c.folk||/houses$/.test(c.nm||'')?'are':'is'} overrun, and ${k} people are taken`:c.folk?`${campName(c)} scatter under fire`:`${campName(c)} is shot to pieces, and its people scatter`,c.i,[u.f,c.f],1)}else UI.log(`${campName(c)} ${c.folk||/houses$/.test(c.nm||'')?'are':'is'} overrun`,c.i,[u.f,c.f],1);if(F(u.f))F(u.f).gold+=25;talkAt('sack')}
function attack(u,ti){const i=u.i,left=u.mv;if(u.act||!canHit(u,i,ti))return false;const cw=wallAt(ti),tu=OCC[ti]&&atWar(OCC[ti].f,u.f)?OCC[ti]:null,c=cw&&atWar(cw.own,u.f)?cw:null;if(!tu&&!(c&&c.w>0))return false;
 const o=forecast(u,i,ti),j=()=>.85+rnd()*.3;const d=Math.round(o.d*j()),w=Math.round(o.w*j());let r=Math.round(o.r*j());let killed=false;if(tu&&u.k3)k3blood(u,tu);
 UI.fx('hit',{u,ti,d:tu?d:w,wall:!tu});
 if(c&&w){c.w=Math.max(0,c.w-w);if(S.mode==='battle'&&c.w<=c.wm*.35)flag('breach:'+c.id);if(gateOpen(c)&&c.w<=c.wm*.75)flag('gate')}
 if(anyT(u,'raid')&&F(u.f))F(u.f).gold+=8;
 if(r>0)setMo(u,-r/maxhp(u)*16);if(tu){tu.hp-=d;setMo(tu,-d/maxhp(tu)*20);if(anyT(u,'poison'))tu.psn=1;trim(tu);xpGain(u,Math.min(40,d*.5));if(tu.hp<=0){killed=true;r=0;if(!isCamp(tu)){setMo(u,7);nearMo(ti,u.f,2,2);nearMo(ti,tu.f,3,-5);if(tu.g){sideMo(tu.f,-9);sideMo(u.f,5)}}if(isCamp(tu))sack(u,tu);kill(tu);xpGain(u,18);UI.fx('die',{u:tu,i:ti});if(skill(u,'corsair')&&F(u.f))F(u.f).gold+=30;if(anyT(u,'raid')&&F(u.f))F(u.f).gold+=20;UI.log(`${tu.g?G(tu.g).n+' falls':uname(tu.t)+' destroyed'}`,ti,[u.f,tu.f],tu.g?1:0)}else xpGain(tu,r*.3)}else xpGain(u,w*.15);
 if(anyT(u,'broad')&&tu){const o2=M.nb[ti].map(n=>OCC[n]).find(q=>q&&q!==tu&&atWar(q.f,u.f)&&M.dist(i,q.i)<=UT[u.t].r);if(o2){const e=Math.round(defend(o2,o2.i,power(u,i,o2,o2.i,0),u)*.4);o2.hp-=e;trim(o2);UI.fx('hurt',{u:o2,d:e});if(o2.hp<=0){kill(o2);UI.fx('die',{u:o2,i:o2.i})}}}
 if(tq(u,'trample'))r+=Math.round(maxhp(u)*.2);
 if(r>0){u.hp-=r;trim(u);UI.fx('hurt',{u,d:r});if(u.hp<=0){kill(u);UI.fx('die',{u,i})}}
 u.still=0;
 if(u.hp>0){if(killed&&UT[u.t].cat==='cav'&&!u.chain){u.chain=1;u.act=0;u.mv=Math.max(u.mv,2)}else{u.act=1;u.mv=tq(u,'hitrun')?Math.floor(left/2):0}
  if(c&&c.w<=0&&!OCC[ti]&&M.dist(i,ti)===1&&!isNav(u)&&UT[u.t].cat!=='art'){OCC[i]=null;u.i=ti;OCC[ti]=u;UI.fx('move',{u,path:[i,ti]});{const k=CAT[ti];if(k&&k.i===ti&&atWar(k.own,u.f))capture(k,u.f,u)}u.act=1;u.mv=0}}
 return true}
// ---- turn upkeep ----
const BGOLD={souk:20,madrasa:8};
const nearBld=(u,f,k)=>[u.i,...M.nb[u.i]].some(i=>CAT[i]&&CAT[i].bld===k&&friendly(CAT[i].own,f));
function startTurn(f){if(damOf())damTurn(f);if(S.mode==='battle')spanTurn(f);worksTurn(f);wellTurn(f);if(S.mode==='battle')foodTurn(f);const FL=F(f)&&F(f).fl;for(const u of S.units.slice())if(u.f===f){const m=maxhp(u);if(u.bt){u.bt=0;u.kit=1;UI.fx('text',{i:u.i,s:'Boats ready',c:'#b9f0c4'})}const c=CAT[u.i]||isNav(u)&&HARB[u.i],own=c&&friendly(c.own,f);if(u.psn){u.psn=0;const d=Math.round(m*.07);u.hp=Math.max(1,u.hp-d);trim(u);UI.fx('hurt',{u,d})}
   if(isCamp(u)){u.rec=0;if(!u.pk&&S.mode==='battle')F(f).gold+=10}else if(M.nb[u.i].some(n=>OCC[n]&&isCamp(OCC[n])&&!OCC[n].pk&&friendly(OCC[n].f,f)))u.hp=Math.min(m,u.hp+m*.08|0);
   {const q=nearBld(u,f,'maristan');if(q)u.hp=Math.min(m,u.hp+m*.1|0);if(isNav(u)&&c&&own&&S.cities.some(q=>q.bld==='arsenal'&&q.grp===c.id&&friendly(q.own,f)))u.hp=Math.min(m,u.hp+m*.12|0)}
   if(aura(u,u.i,'convoy'))u.hp=Math.min(m,u.hp+m*.05|0);
   if(!u.moved&&!u.acted0){const near=touching(u.i,f)[0];u.hp=Math.min(m,u.hp+m*(FL===0||FL===1?0:(own?(near>1?.05:M.d.big&&kn(u,'maristan')?.26:.18):near?.03:.08)+(FL===3?.03:0))|0);u.still=1}
   if(M.d.big&&!isNav(u)&&!own){const t=M.ter[u.i];let k=0;if(t===T.WASTE)k=thirst(u,u.i);else if(t===T.PEAK)k=S.winter?.14:.07;else if(t===T.DESERT&&!prep(u))k=.02;if(u.wat>0&&(t===T.WASTE||t===T.DESERT))u.wat--;if(k){const d=Math.min(u.hp-1,Math.round(m*k));if(d>0){u.hp-=d;trim(u);UI.fx('hurt',{u,d});if(k>=.05&&S.players.includes(f))UI.log(t===T.PEAK?`The ${lname(u.t)} lose ${d} on the heights`:`Thirst kills ${d} of the ${lname(u.t)}`,u.i,[f],1)}if(u.hp<=2){kill(u);continue}}}else if(M.ter[u.i]===T.DESERT&&!anyT(u,'desert')&&!aura(u,u.i,'convoy')&&FAC[f].cult!=='de'&&FAC[f].cult!=='so'&&!skill(u,'guide')&&!isNav(u)&&!own)u.hp=Math.max(12,u.hp-m*.05|0);
   if(skill(u,'rally'))for(const n of M.nb[u.i]){const o=OCC[n];if(o&&friendly(o.f,f))o.hp=Math.min(maxhp(o),o.hp+8)}
   if(anyT(u,'sapper'))for(const n of M.nb[u.i]){const q=wallAt(n);if(q&&q.w>0&&atWar(q.own,f)&&!locked(q,f)){const d=Math.ceil(q.wm*.08);q.w=Math.max(0,q.w-d);UI.fx('text',{i:n,s:'Mined −'+d,c:'#ffd9a0'});if(S.mode==='battle'&&q.w<=q.wm*.35)flag('breach:'+q.id);break}}
   if(!isCamp(u))setMo(u,(moGoal(u)-mo(u))*.35);u.mv=moves(u);if(S.mode==='battle'&&SCN[S.scid].sleep&&asleep(u)&&!isCamp(u)){if(S.units.some(o=>atWar(o.f,u.f)&&M.dist(o.i,u.i)<=(SCN[S.scid].sleep.r||2))){flag('alarm');for(const o of S.units)if(o!==u&&S.side[o.f]===S.side[u.f]&&!isCamp(o))o.mv=moves(o)}else u.mv=0}u.act=0;u.run=0;u.chain=0;u.moved=0;u.acted0=0}
 for(const c of S.cities)if(c.own===f){c.rec=0;const foes=around(c);
   if(c.w>c.wm*.2&&foes.length){foes.sort((a,b)=>a.hp-b.hp);for(const o of foes.slice(0,c.tier>2?2:1)){const d=Math.round(defend(o,o.i,guns(c))*(kn(o,'sapping')?.75:1));o.hp-=d;trim(o);UI.fx('shot',{i:c.i,ti:o.i,d});if(o.hp<=0){kill(o);UI.fx('die',{u:o,i:o.i})}}}
   if(!foes.length&&c.w<c.wm&&!S.units.some(o=>M.dist(o.i,c.i)<4&&atWar(o.f,f)))c.w=Math.min(c.wm,c.w+Math.ceil(c.wm*.04));
   if(S.mode==='battle')F(f).gold+=c.bld?(BGOLD[c.bld]||0):c.tier*9}
 if(S.scn&&S.scn.block)for(const b of S.scn.block){const c=S.cities.find(c=>c.id===b.c);if(c&&c.own===f&&b.at.every(i=>OCC[i]&&atWar(OCC[i].f,f))){if(b.dmg){c.w=Math.max(0,c.w-b.dmg);const o=OCC[c.i];if(o)o.hp=Math.max(5,o.hp-b.dmg*.7|0);UI.fx('text',{i:c.i,s:'Starving −'+b.dmg,c:'#ffb0a0'});UI.log(`${c.n} is cut off and starving`,c.i,[f],1)}}}}
function endUnits(f){for(const u of S.units)if(u.f===f){u.acted0=u.act;u.mv=0}}
// ---- recruitment ----
function unitCost(t,f){let g=UT[t].g,a=UT[t].ar;const k=F(f).tech||{};if(k.andalus&&UT[t].fire&&UT[t].cat==='inf')g*=.8;if(k.sakaliba&&['elite','hcav'].includes(UT[t].ro))g*=.8;if(k.yards&&UT[t].cat==='nav')g*=.8;return[Math.round(g),S.mode==='battle'?0:a]}
// the roles a city can fill, by its size and buildings
function rolesOf(c){const b=c.b||{};if(c.bld)return[];if(c.camp)return ['ljin','scout','camel'];if(c.ruin)return[];const cu=FAC[c.own].cult,gu=cu==='gu',so=cu==='so';if(S.mode==='battle'){const o=['levy','spear','ljin'];if(c.tier>1)o.push('arq','sap');if(c.tier>2)o.push('hcav','mgun');if(c.tier>2)o.push('fgun');if(c.port)o.push('xebec');return o}
 const o=['levy','ljin','scout'];if(c.tier>1||b.walls||gu||so)o.push('spear','sap');if(b.barr>0||so)o.push('arq','mgun');if(b.barr>1||so&&c.tier>2)o.push('hcav');if(b.barr>2||(gu||so)&&c.tier>2)o.push('elite');if(c.des||cu==='de')o.push('camel');if(b.foun>0)o.push('fgun','eng');if(b.foun>1)o.push('bomb');if(c.port){if(b.port>0)o.push('xebec','boat');if(b.port>1)o.push('carav');if(b.port>2)o.push('gall')}else if(c.rp){o.push('boat');if(c.tier>1||(c.bl||[]).some(x=>x.k==='H'))o.push('xebec')}return o}
const strong=c=>c.k==='fort'||!!c.fort;
// nobody lives on a bare rock, so nobody can be raised there
const norec=c=>c.id==='penon'||!!(M.iso&&M.iso[c.i]);
function canRecruit(c){if(norec(c))return[];{const t=typeof trbOf==='function'&&trbOf(c);if(t&&trbL(t)<30)return[]}const f=c.own,y=yearNow(),R=rolesOf(c).concat(strong(c)&&!c.ruin&&!c.camp&&!c.bld?['fort']:[]),fw=()=>Object.keys(S.facs).some(g=>g!==f&&g!=='REB'&&(S.mode==='battle'||alive(g))&&atWar(f,g)&&FAC[g].r!==FAC[f].r);
 const bl=blend(f),zz=bl&&zone(c.i)===bl;return Object.values(UT).filter(u=>R.includes(u.ro)&&(fits(u,f)||zz&&LOCALS[bl].includes(u.id)||c.rp&&(u.id==='ccarry'||u.id==='cwar')&&!['so','gu'].includes(FAC[f].cult))&&(u.cat!=='nav'||!c.rp===!RCRAFT.has(u.id))&&inYear(u,y)&&nearHome(u,c.i)&&(!c.camp||u.cat==='cav'&&u.mv>=6)&&!(u.T.sole&&serving(f,u.id))&&(!u.T.faithwar||fw())&&!(S.mode==='battle'&&u.g>240)).sort((a,b)=>'inf cav art nav'.indexOf(a.cat)-'inf cav art nav'.indexOf(b.cat)||a.g-b.g).map(u=>u.id)}
function spawnHex(c,t){const nav=ucat(t)==='nav';if(nav&&c.id==='timbuktu'&&!c.rp){const k=S.cities.find(q=>q.id==='kabara');if(k)c=k}if(nav&&c._hb>=0&&!OCC[c._hb])return c._hb;if(nav&&c.rp&&c._hb>=0){const Q=[c._hb],s=new Set(Q);for(let k=0;k<Q.length&&k<14;k++)for(const n of M.nb[Q[k]])if(!s.has(n)&&navR(n)&&!CAT[n]){if(!OCC[n])return n;s.add(n);Q.push(n)}return -1}if(!nav)for(const h of c.hx)if(!OCC[h])return h;for(const h of c.hx)for(const n of M.nb[h])if(!OCC[n]&&!CAT[n]&&(nav?c.rp?navR(n):!M.ter[n]:M.ter[n]&&M.riv[n]!==2))return n;return -1}
const around=c=>{const s=new Set();for(const h of wallHx(c))for(const n of M.nb[h]){const o=OCC[n];if(o&&atWar(o.f,c.own))s.add(o)}return[...s]};
const besieged=c=>around(c).length>=(c.hx.length>2?3:2);
function recruit(c,t){if(besieged(c))return null;const f=F(c.own),[g,a]=unitCost(t,c.own);if(f.gold<g||(f.arms||0)<a||c.rec)return null;const i=spawnHex(c,t);if(i<0)return null;f.gold-=g;f.arms=(f.arms||0)-a;c.rec=1;const u=mk(c.own,t,i,{lv:S.mode==='conquest'&&c.b.barr>1?1:0});if(S.mode==='battle')f.raised=(f.raised||0)+maxhp(u);UI.fx('text',{i,s:uname(t),c:'#fff'});return u}
// ---- computer players ----
function field(src,nav,f){const D=new Float64Array(M.N).fill(1e9),B=[];const put=(i,c)=>{const k=Math.round(c*2);(B[k]=B[k]||[]).push(i)};for(const[i,w]of src)if(w<D[i]){D[i]=w;put(i,w)}
 const big=!!M.d.big,des=big&&FAC[f]&&FAC[f].cult==='de',sph=S.mode==='battle'?spanHex():-1;for(let k=0;k<B.length&&k<(big?230*(M.d.mz||1):400);k++){const q=B[k];if(!q)continue;for(let z=0;z<q.length;z++){const i=q[z];if(Math.round(D[i]*2)!==k)continue;const si=!M.ter[i];for(const n of M.nb[i]){const sn=!M.ter[n];let c;if(nav?0:M.riv[n]===2&&!(n===sph&&S.side[f]!==bspan().side))continue;if(nav){if(!sn&&(!navR(n)||CAT[n])||barred(n)||M.off&&M.off[n])continue;c=1}else{if(si&&sn)c=.8;else if(si){const h=CAT[n];if(!h||!h.port||!friendly(h.own,f))continue;c=2}else if(sn)c=3;else if(big&&!CAT[n]&&(M.ter[n]===T.PEAK||M.ter[n]===T.WASTE&&!M.road[n]&&!des))continue;else c=big&&M.road[i]?.5:TC[M.ter[i]]+(M.riv[i]===1?.5:0);const h=CAT[n];if(h&&!friendly(h.own,f)&&!atWar(h.own,f))continue;const o=OCC[n];if(o&&!friendly(o.f,f)&&!atWar(o.f,f))c+=8}
   const v=D[i]+c;if(v<D[n]){D[n]=v;put(n,v)}}}}return D}
// places the computer leaves alone: they are on the map, but this battle is not about them
const aside=i=>S.mode==='battle'&&(SCN[S.scid].aside||[]).some(id=>{const c=S.cities.find(c=>c.id===id);return c&&M.dist(c.i,i)<=4});
// after 1590 no Askia had the camels or the wells to carry the war north over the Sahara
const far5=(f,i)=>f==='SON'&&S.mode==='conquest'&&S.date===4&&M.lat(M.cy(i))>20;
// wars that had gone on for years without a decision when the game begins: two computer realms do not settle them in the first months
// Spain never took the country of Algiers after the storm of 1541. A computer Spain fights for the coast up to Mostaganem and goes no farther
// What the Turks did not manage before 1708 they do not manage here by themselves: the forts of Spain and Portugal, and the two rocks of Kabylia. A player can lose them, and can take them
const NOTK=new Set('ceuta tangier mazagan melilla badis oran mersalkabir qalaabbas majjana aqbu msila mansurabiban kuku sahrij awladjallal figuig wislat manaa'.split(' '));
const noAlg=(f,c)=>S.naf&&f!==S.player&&c.own!==S.player&&c.own===c.orig&&NOTK.has(c.id)&&(['OTT','OSM','TUN'].includes(f)||['OTT','OSM'].includes(S.ov[f]))||(f==='CAS'||f==='TBK')&&f!==S.player&&S.naf&&['OTT','OSM','TUN'].includes(c.orig)&&FAC[c.own].r==='M'&&!['mostaganem','mascara','tabahrit','nedroma'].includes(c.id)||f==='CAS'&&f!==S.player&&S.mode==='conquest'&&S.date===2&&c.own==='OTT'&&c.orig==='OTT'&&c.id!=='mostaganem';
const STALE=['ANMHIN','HAHSOU','CHEPOR','CASMJJ'],stale=(a,b)=>S.mode==='conquest'&&S.date<2&&S.turn<40&&a!==S.player&&b!==S.player&&STALE.includes(key2(a,b));
// no Moroccan army sets out to conquer the peninsula
const spared=(f,h)=>{const c=CAT[h];return !!c&&c.own!==f&&noAlg(f,c)};
const acrossS=(f,i)=>{if(S.mode!=='conquest'||S.kind[0]!=='i'||f==='GRA'||!(['ma','de'].includes(FAC[f].cult)||S.kind==='i4'&&FAC[f].cult==='ot'))return false;const la=M.lat(M.cy(i)),lo=M.lon(M.cx(i));return la>35.97&&(lo<-1.6||la>37.4)};
function* aiUnits(f){let mine=S.units.filter(u=>u.f===f&&!u.gz);if(!mine.length)return;const k3=k3on();if(k3){const L=mine.filter(u=>u.k3);if(L.length){yield*k3move(f,L);mine=mine.filter(u=>!u.k3);if(!mine.length)return}}const foesU=S.units.filter(u=>atWar(u.f,f)&&!u.gz&&!stale(f,u.f)&&!acrossS(f,u.i)&&(!aside(u.i)||u.fix)&&!(k3&&u.k3)&&!far5(f,u.i)),foesC=S.cities.filter(c=>atWar(c.own,f)&&!c.raid&&!stale(f,c.own)&&!acrossS(f,c.i)&&!locked(c,f)&&!aside(c.i)&&!far5(f,c.i)&&!noAlg(f,c)&&!(S.mode==='conquest'&&FAC[f].cult==='ib'&&S.kind[0]==='m'&&!c.port&&c.orig!==f)&&!(f==='PIR'&&!c.port));if(!foesU.length&&!foesC.length&&!(drops(f)&&mine.some(u=>u.cap))){if(S.mode==='conquest')garrison(f,mine);return}
 const own=S.cities.filter(c=>c.own===f&&!c.bld);const prio=S.mode==='battle'&&S.scn.focus&&S.scn.focus[S.side[f]]||[];
 const src=[],nsrc=[];const ib=S.mode==='conquest'&&FAC[f].cult==='ib';for(const c of foesC){let w=S.mode==='battle'?(prio.includes(c.id)||prio.includes(c.grp)?0:9):2+c.tier;if(ib&&!c.port&&M.lat(M.cy(c.i))<35.95&&c.orig!==f&&S.kind&&S.kind[0]!=='i')continue;for(const h of wallHx(c)){src.push([h,w+(h===c.i?0:1)]);for(const n of M.nb[h])if(wet(n))nsrc.push([n,w+4])}}
 const campsLeft=drops(f)&&foesU.some(isCamp);for(const u of foesU){let w=S.mode==='battle'?(prio.length?5:1):5;if(S.mode==='conquest'&&own.some(c=>M.dist(c.i,u.i)<9*(M.d.mz||1)))w=0;if(isCamp(u)||u.cap)w=0;else if(drops(f)&&campsLeft)w=9;if(!isNav(u)&&M.ter[u.i])src.push([u.i,w]);if(wet(u.i)&&!CAT[u.i])nsrc.push([u.i,w]);else if(!isNav(u)&&M.ter[u.i])for(const n of M.nb[u.i])if(navR(n)&&!CAT[n])nsrc.push([n,w+1])}
 if(S.scn&&S.scn.block&&S.side[f]===S.scn.blockSide)for(const b of S.scn.block)for(const i of b.at)if(!OCC[i]||OCC[i].f!==f)src.push([i,0]);

 // the computer groups units too, on the march and out of reach
 for(const u of mine){if(parts(u).length>2||isCamp(u)||u.hold||!isNav(u)&&!M.ter[u.i]||CAT[u.i]||u.hp<maxhp(u)*.6||OCC[u.i]!==u||rnd()>.22)continue;const d=foesU.reduce((m,e)=>Math.min(m,M.dist(e.i,u.i)),99);if(d<3||d>9)continue;const v=M.nb[u.i].map(h=>OCC[h]).find(v=>v&&!v.hold&&!CAT[v.i]&&v.hp>=maxhp(v)*.6&&canJoin(u,v)&&UT[v.t].cat===UT[u.t].cat);if(v)join(v,u,0)}
 const rnQ=runOf(),rnU=rnQ&&runner();if(rnU&&S.side[f]!==rnQ.side)src.push([rnU.i,0]);
 const dm=damOf();if(dm&&S.side[f]===dm.side&&!shutUp())for(const i of dm.b)if(!OCC[i]||OCC[i].f!==f)src.push([i,0]);
 const gt=gateOf()&&S.side[f]===gateOf().side?gateOf():null,gc=gt&&gateCity();
 // the nearest companies are told off for the banks before anyone thinks of the walls
 const bk=new Map();if(dm&&S.side[f]===dm.side&&!shutUp())for(const i of dm.b){if(OCC[i]&&S.side[OCC[i].f]===dm.side)continue;const D=field([[i,0]],false,f);let b=null,bv=1e8;for(const u of mine){if(isNav(u)||isCamp(u)||bk.has(u)||UT[u.t].cat==='art'||dm.b.includes(u.i)||u.hp<maxhp(u)*.4)continue;if(D[u.i]<bv){bv=D[u.i];b=u}}if(b)bk.set(b,D)}
 // the well: the garrison of the rock sends men ashore for it before the casks run dry, and the town keeps a guard on it
 const wl=wellOf(),wc=wl&&S.cities.find(c=>c.id===wl.c);if(wl&&S.side[wc.own]===wl.side){const mineS=S.side[f]===wl.side,gl=[wl.i,...M.nb[wl.i].filter(h=>M.ter[h]&&!CAT[h])],need=mineS?S.casks<=3?3:0:1;if(need){const D=field(gl.map(h=>[h,h===wl.i?0:.5]),false,f);mine.filter(u=>!isNav(u)&&!isCamp(u)&&!u.hold&&UT[u.t].cat!=='art'&&u.t!=='gast'&&!(CAT[u.i]===wc&&S.units.filter(v=>CAT[v.i]===wc).length<3)&&u.hp>maxhp(u)*.4).sort((a,b)=>D[a.i]-D[b.i]).slice(0,need).forEach(u=>bk.set(u,D))}}
 // a blockade is won by waiting: hold the marked beaches, and storm only once the garrison is hungry
 const bl=S.scn&&S.scn.block&&S.side[f]===S.scn.blockSide&&!S.scn.block[0].dmg?S.scn.block[0]:null,blc=bl&&S.cities.find(c=>c.id===bl.c),patient=bl&&S.side[blc.own]!==S.side[f]&&S.turn<S.scn.max-4&&!((F(blc.own)||{}).fl===0);
 if(bl)for(const h of bl.at){const o=OCC[h];if(o&&o.f===f){bk.set(o,field([[h,0]],false,f));continue}const D=field([[h,0]],false,f);const u=mine.filter(u=>!isNav(u)&&!isCamp(u)&&!bk.has(u)&&UT[u.t].cat!=='art').sort((a,b)=>D[a.i]-D[b.i])[0];if(u)bk.set(u,D)}
 // and the rock is manned before anything else
 if(worksOf()&&M.iso&&S.side[f]===worksOf().side){const rc=S.cities.find(c=>c.id===worksOf().c),fr=rc.hx.filter(h=>!OCC[h]||atWar(OCC[h].f,f));if(fr.length){const D=field(fr.map(h=>[h,0]),false,f);mine.filter(u=>!isNav(u)&&!isCamp(u)&&!bk.has(u)&&CAT[u.i]!==rc&&!(M.ter[u.i]&&S.casks<2)).sort((a,b)=>D[a.i]-D[b.i]-(a.t==='gast'?4:0)+(b.t==='gast'?4:0)).slice(0,fr.length).forEach(u=>bk.set(u,D))}}
 let Df=null,Nf=null,Hf=null;
 const cat=u=>({art:0,nav:1,inf:2,cav:3})[UT[u.t].cat];mine.sort((a,b)=>cat(a)-cat(b));
 for(const u of mine){if(u.hp<=0||!S.units.includes(u))continue;
  if(rnU===u&&S.side[f]===rnQ.side){runAI(u,foesU);yield u;continue}
  if(isCamp(u)){const far=h=>foesU.reduce((m,x)=>Math.min(m,M.dist(x.i,h)),99),d=far(u.i);if(!u.pk&&!u.fix&&d<=6&&awake()&&foesU.some(x=>!isNav(x))){packCamp(u);yield u}else if(u.pk&&d>9&&!u.folk)packCamp(u);if(u.pk&&u.mv>0&&awake()){const rl=S.scn&&SCN[S.scid].refuge&&u.ppl?S.cities.filter(c=>SCN[S.scid].refuge.includes(c.id)&&friendly(c.own,f)).flatMap(c=>c.hx.map(h=>[h,0])):[],Rf=rl.length?field(rl,false,f):null;const R=reach(u);let b=u.i,bv=Rf?-Rf[u.i]:far(u.i);for(const[h,q]of R){if(q.x||!M.ter[h])continue;const v=Rf?-Rf[h]:far(h)+(M.ter[h]===T.HILL||M.ter[h]===T.FOREST?.6:0);if(v>bv+.2){bv=v;b=h}}if(b!==u.i){moveUnit(u,b,R);yield u}}continue}
  // whoever stands on a bank of the stockade stays there
  if(dm&&S.side[f]===dm.side&&dm.b.includes(u.i)&&!isNav(u)){if(!u.act){let bt=-1,bb=3;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*.5;if(s>bb){bb=s;bt=x.i}}if(bt>=0){attack(u,bt);yield u}}continue}
  // the garrison comes home once the fields are empty, or too full
  if(gt&&!isNav(u)&&!CAT[u.i]&&u.f===gc.own&&(S.turn>=gt.home||!mine.some(v=>v.folk&&S.units.includes(v)))){const fn=fenceOf(gc);if(!fn.includes(u.i)){const D=field(gc.hx.concat(fn).filter(h=>!OCC[h]).map(h=>[h,CAT[h]?0:1]),false,f),R=reach(u);let b=u.i,bv=D[u.i];for(const[h,q]of R){if(q.x||!M.ter[h])continue;if(D[h]<bv){bv=D[h];b=h}}if(b!==u.i){moveUnit(u,b,R);yield u;if(!S.units.includes(u))continue}}if(!u.act){let bt=-1,bs=4;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*.6;if(s>bs){bs=s;bt=x.i}}if(bt>=0){attack(u,bt);yield u}}continue}
  if(worksOf()&&M.iso&&CAT[u.i]&&CAT[u.i].id===worksOf().c&&S.side[f]===worksOf().side&&!bk.has(u)&&!isNav(u)){let bt=-1,bs=isNav(u)?6:17;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)&&M.dist(x.i,u.i)<=1){const o=forecast(u,u.i,x.i),s=o.d-o.r*.5;if(s>bs){bs=s;bt=x.i}}if(bt>=0&&!u.act&&u.t!=='gast'){attack(u,bt);yield u}continue}
  if(patient&&!bk.has(u)&&!isNav(u)&&!foesU.some(x=>!isNav(x)&&!CAT[x.i]&&M.ter[x.i]&&M.dist(x.i,u.i)<=7)){const dc=h=>M.dist(h,blc.i);if(dc(u.i)<4||dc(u.i)>5){const R=reach(u);let b=u.i,bv=Math.abs(dc(u.i)-4.5);for(const[h,q]of R){if(q.x||!M.ter[h])continue;const v=Math.abs(dc(h)-4.5);if(v<bv-.1){bv=v;b=h}}if(b!==u.i){moveUnit(u,b,R);yield u}}continue}
  if(bk.has(u)){const D=bk.get(u),R=reach(u);let b=u.i,bv=D[u.i];for(const[h,q]of R){if(q.x||!M.ter[h]&&!wl)continue;if(D[h]<bv){bv=D[h];b=h}}if(b!==u.i){moveUnit(u,b,R);yield u;if(!S.units.includes(u))continue}if(!u.act){let bt=-1,bs=4;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*.6;if(s>bs){bs=s;bt=x.i}}if(bt>=0){attack(u,bt);yield u}}continue}
  if(dm&&S.side[f]!==dm.side&&isNav(u)&&(u.sup||(S.dam||0)>0)){const ft=S.cities.find(c=>c.id===dm.c),goal=u.sup&&!shutUp()?ft.hx.flatMap(h=>M.nb[h]).filter(n=>!M.ter[n]):dm.h.flatMap(h=>M.nb[h]).filter(n=>!M.ter[n]&&!dm.h.includes(n));if(goal.length){const D=field(goal.map(i=>[i,0]),true,f),R=reach(u);let b=u.i,bv=D[u.i];for(const[h,q]of R){if(q.x)continue;if(D[h]<bv){bv=D[h];b=h}}if(b!==u.i){moveUnit(u,b,R);yield u;if(!S.units.includes(u))continue}if(!u.act){let bt=-1,bb=4;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*.6+(dm.b.includes(x.i)?20:0);if(s>bb){bb=s;bt=x.i}}if(bt>=0){attack(u,bt);yield u}}continue}}
  if(u.cap&&drops(f)&&M.ter[u.i]){Hf=Hf||field(drops(f).map(i=>[i,0]),false,f);const R=reach(u);let b=u.i,bv=Hf[u.i];for(const[h,q]of R){if(q.x||!M.ter[h])continue;if(Hf[h]<bv){bv=Hf[h];b=h}}if(b!==u.i){moveUnit(u,b,R);yield u;if(!S.units.includes(u))continue}if(u.cap&&!u.act){let bt=-1,bb=4;for(const x of foesU)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*.9;if(s>bb){bb=s;bt=x.i}}if(bt>=0){attack(u,bt);yield u}}if(u.cap)continue}
  for(let rep=0;rep<2;rep++){
   const R=reach(u),r=UT[u.t].r,nav=isNav(u),lim=u.mv+r+1;const home=CAT[u.i]&&CAT[u.i].own===f;
   let near=99;const T1=[];for(const e of foesU){if(e.hp<=0||OCC[e.i]!==e)continue;const d=M.dist(u.i,e.i);if(M.ter[e.i]||nav||1)near=Math.min(near,d);if(d<=lim)T1.push(e.i)}for(const c of foesC){if(!atWar(c.own,f))continue;const d=M.dist(u.i,c.i);if(d<=lim+4&&c.w>0)for(const h of wallHx(c))if(!OCC[h])T1.push(h)}
   const pin=(home&&near<=4&&!nav)||u.hold&&near>lim+1||(u.block&&1);
   let best=null,bs=0;
   for(const[h,e]of R){if(e.x)continue;const c=CAT[h];if(c&&c.own!==f&&atWar(c.own,f)&&!nav){if(noAlg(f,c))continue;const s=h===c.i?170+c.tier*20:24;if(s>bs){bs=s;best=[h,-1]}continue}if(pin&&h!==u.i)continue;if(u.act)continue;
    for(const ti of T1){if(spared(f,ti)||!canHit(u,h,ti))continue;const o=forecast(u,h,ti);const tu=OCC[ti];let s=tu?o.d*(o.kill?1:.95)+(o.kill?45:0)+(tu.g?12:0)+(rnU===tu&&S.side[f]!==rnQ.side?40:0)+(isCamp(tu)?(drops(f)?45:14):0)+(tu.cap?25:0)+(UT[tu.t].cat==='art'?10:0):o.w*.55;const tc=wallAt(ti);if(tc){const pr=(prio.includes(tc.id)||prio.includes(tc.grp));s+=pr?22:6;s+=tu?o.w*.3:pr?o.w*.4:0;if(tc.w<=o.w&&!tu)s+=60}
     s-=o.r*(o.r>=u.hp?2.2:.6);if(M.ter[h])s+=(1-TDEF[M.ter[h]])*22;if(M.riv[h]===1)s-=3;if(r>1)s+=(M.dist(h,ti)-1)*7;if(c&&c.own===f)s+=10;if(!nav&&!M.ter[h])s-=99;if(s>bs){bs=s;best=[h,ti]}}}
   if(best&&bs>(u.hp<maxhp(u)*.3?22:5)){if(best[0]!==u.i){moveUnit(u,best[0],R);yield u;if(!S.units.includes(u))break}if(best[1]>=0&&!u.act){attack(u,best[1]);yield u}if(u.hp>0&&!u.act&&S.units.includes(u))continue;break}
   if(pin||u.act)break;
   // retreat when badly hurt
   if(u.hp<maxhp(u)*.35&&near<7&&own.length&&!nav){let b=null,bd=1e9;for(const[h,e]of R){if(e.x)continue;let d=1e9;for(const c of own)d=Math.min(d,M.dist(c.i,h));d-=OCC[h]?0:0;if(d<bd){bd=d;b=h}}if(b!==null&&b!==u.i){moveUnit(u,b,R);yield u}break}
   if(S.mode==='conquest'&&home&&!nav&&F(f).garr&&F(f).garr.has(u.id))break;
   if(!Df)Df=field(src,false,f);if(nav&&!Nf)Nf=field(nsrc,true,f);const Dd=nav?Nf:Df;if(Dd[u.i]>1e8&&!nav&&M.ter[u.i])break;if(S.mode==='conquest'&&Dd[u.i]>(nav?90:75)*(M.d.mz||1))break;
   let b=u.i,bv=Dd[u.i]+.01;for(const[h,e]of R){if(e.x||spared(f,h))continue;let v=Dd[h];if(!nav&&M.ter[h])v-=(1-TDEF[M.ter[h]])*.8;if(!nav&&!M.ter[h]&&M.ter[u.i])v+=.5;if(v<bv){bv=v;b=h}}
   if(b!==u.i){moveUnit(u,b,R);yield u;if(!S.units.includes(u)||u.act)break;
     // shoot after arriving
     let bt=-1,bb=5;for(const e of foesU)if(e.hp>0&&OCC[e.i]===e&&!spared(f,e.i)&&canHit(u,u.i,e.i)){const o=forecast(u,u.i,e.i),s=o.d-o.r*.6;if(s>bb){bb=s;bt=e.i}}if(bt>=0){attack(u,bt);yield u}}
   break}}}
function garrison(f,mine){const own=S.cities.filter(c=>c.own===f&&!c.raid&&!OCC[c.i]);for(const u of mine){if(isNav(u)||CAT[u.i]||!own.length)continue;own.sort((a,b)=>M.dist(a.i,u.i)-M.dist(b.i,u.i));if(M.dist(own[0].i,u.i)>40*(M.d.mz||1))continue;const R=reach(u);let b=u.i,bd=M.dist(u.i,own[0].i);for(const[h,e]of R){if(e.x)continue;const d=M.dist(h,own[0].i);if(d<bd){bd=d;b=h}}if(b!==u.i)moveUnit(u,b,R);if(b===own[0].i)own.shift()}}
// ---------- Battles (Campaign and Kings & Generals) ----------
const mapDef=sc=>({box:sc.box,step:sc.step,rivers:sc.rivers,nav:sc.nav,navw:sc.navw,major:sc.major,minor:sc.minor,bridges:sc.bridges,fewBridges:sc.fewBridges,inland:sc.inland,isles:sc.isles,woods:sc.woods,hills:sc.hills,cliffs:sc.cliffs});
// ---- a bridge walled up with timber and stone: sc.span={at,side: who built it,n: work to clear it}. The other side pulls it down by standing beside it
// ---- a river that rises: sc.flood={t,at: the ford that drowns,msg}. From turn t the ford is gone and the low ground is mud
const bspan=()=>S.mode==='battle'&&SCN[S.scid].span||null,floodOf=()=>S.mode==='battle'&&SCN[S.scid].flood||null,nearRiv=p=>{let b=-1,bd=1e18;const x=M.px(p[0]),y=M.py(p[1]);for(const q of M.bridges){const d=(M.cx(q.i)-x)**2+(M.cy(q.i)-y)**2;if(d<bd){bd=d;b=q.i}}return b};
const spanHex=()=>{const q=bspan();if(!q||!(S.span>0))return-1;return M._sp!=null?M._sp:(M._sp=nearRiv(q.at))},flooded=()=>{const q=floodOf();return!!q&&S.turn>=q.t},floodHex=()=>{const q=floodOf();return q?M._fl!=null?M._fl:(M._fl=nearRiv(q.at)):-1};
function rivers2(){if(bspan()){const h=spanHex();if(h>=0)M.riv[h]=2}if(flooded())M.riv[floodHex()]=2}
function spanTurn(f){const q=bspan();if(!q||!(S.span>0)||S.side[f]===q.side||S.order.find(x=>S.side[x]===S.side[f])!==f)return;const h=spanHex();const n=S.units.filter(u=>S.side[u.f]!==q.side&&!isNav(u)&&!isCamp(u)&&M.ter[u.i]&&M.dist(u.i,h)===1).length;if(!n)return;S.span=Math.max(0,S.span-Math.min(2,n));if(S.span>0)UI.fx('text',{i:h,s:`Barricade ${S.span}/${q.n}`,c:'#ffe08a'});else{M.riv[h]=3;UI.log(q.msg||'The barricade is down and the bridge is open',h,null,1);UI.fx('focus',{i:h});flag('span')}}
function startBattle(id,side,opt={}){const sc=SCN[id];M=new HexMap(mapDef(sc));CAT=new Array(M.N).fill(null);
 S={v:5,mp:sc.mp||0,mode:'battle',scid:id,pside:side,turn:1,uid:1,units:[],cities:[],facs:{},side:{},order:[],xg:{},gd:{},fallen:[],logs:[],opt,scn:{max:sc.max,obj:sc.obj,focus:sc.focus,dflt:sc.dflt,blockSide:sc.blockSide,land:sc.land||null,...(sc.lands?{lands:sc.lands}:{})},done:null};
 sc.sides.forEach((s,k)=>s.forEach(f=>{S.side[f]=k;S.order.push(f);S.facs[f]={gold:sc.gold?sc.gold[k]:120,lost:0,sunk:0}}));
 // you command one army. Allies fight beside you on their own, except troops in your own pay (sc.pay)
 const lead=opt.hero&&sc.units.concat(...(sc.reinf||[]).map(r=>r.u)).map(l=>l.split(' ')).find(a=>a.includes(opt.hero)&&sc.sides[side].includes(a[0]));
 S.player=lead?lead[0]:sc.sides[side][0];S.players=[S.player,...((sc.pay||{})[side]||[]).filter(f=>f!==S.player)];S.order.sort((a,b)=>(S.side[a]!==side)-(S.side[b]!==side)||S.players.includes(b)-S.players.includes(a));
 for(const g in(opt.gup||{}))if(GEN[g])S.xg[g]={...GEN[g],st:GEN[g].st.map((v,i)=>v+(opt.gup[g][i]||0))};
 for(const l of sc.cities.flatMap(l=>{const a=l.split(':');return a[0]==='fez'&&!sc.cities.some(x=>x.startsWith('fasjadid'))?[l,`fasjadid:${a[1]}:${Math.max(80,(a[2]||200)-20)}`]:[l]})){const a=l.split(':'),c=sc.extra[a[0]]||CBY[a[0]];const port=c.port;const pl=sc.kind&&sc.kind[a[0]]?{k:sc.kind[a[0]]}:PLACE(a[0]);if(pl.k==='mark'&&!sc.obj.some(o=>o.some(x=>x.c&&x.c.includes(a[0]))))continue;let i=siteCity(c.lon,c.lat,port);if(i<0){console.warn('no room for',a[0]);continue}{const m=c.grp&&pl.k==='fort'&&S.cities.find(q=>q.id===c.grp);if(m&&Math.min(...m.hx.map(h=>M.dist(h,i)))===2){CAT[i]=null;const j=sideFort(m,M.cx(i)-M.cx(m.i),M.cy(i)-M.cy(m.i));if(j>=0)i=j;CAT[i]=1}}const w=pl.k==='open'?0:pl.w||(a[2]?+a[2]:WMAX[c.tier]);const HX=heart(quarters(i,(sc.bld&&sc.bld[a[0]]?0:bldOf(a[0],sc,a[1]).length)+(c.q!=null?c.q:quartersOf(a[0],a[1]))));S.cities.push({id:a[0],n:sc.names&&sc.names[a[0]]||c.n,k:pl.k,i:HX[0],hx:HX,grp:c.grp||GRP[a[0]]||null,tier:c.tier,port:!!port,des:c.des,own:a[1],w,wm:w,fa:c.r||'M',...(sc.ruin&&sc.ruin.includes(a[0])?{ruin:1}:{}),...(sc.foot&&sc.foot[a[0]]?{foot:sc.foot[a[0]]}:{})})}
 const BL={...(sc.bld||{})};for(const c of S.cities)if(!BL[c.id]){const l=bldOf(c.id,sc,c.own);if(l.length)BL[c.id]=l}
 for(const id in BL){const t=S.cities.find(c=>c.id===id),l=BL[id];if(!t||!l.length)continue;const hs=t.hx.slice(1).slice(-l.length);t.hx=t.hx.filter(h=>!hs.includes(h));l.forEach((b,n)=>{if(hs[n]!=null)S.cities.push({id:id+b[0],n:b[1],k:'open',bld:b[0],i:hs[n],hx:[hs[n]],grp:id,tier:1,port:false,own:t.own,w:0,wm:0,fa:t.fa})})}
 M.setCoast();rebuild();
 S.scn.block=(sc.block||[]).map(b=>({c:b.c,dmg:b.dmg,at:b.at.map(p=>M.place(p[0],p[1]))}));
 S.scn.reinf=sc.reinf||[];if(sc.turn)S.idle=sc.turn.f; // allies who will not lift a hand for either side, until they do
 if(sc.dam){const q=sc.dam;S.scn.dam={c:q.c,side:q.side,need:q.need,starve:q.starve,...damAt(q.h)}}
 if(sc.works){const q=sc.works,c=S.cities.find(c=>c.id===q.c);S.scn.works=q;if(q.max)c.wm=q.max;c.w=q.start}
 if(sc.gate)S.scn.gate=sc.gate;
 if(sc.well){const q=sc.well;S.scn.well={c:q.c,side:q.side,casks:q.casks,dmg:q.dmg,i:M.place(q.at[0],q.at[1],{no:i=>CAT[i]||M.riv[i]===2||M.iso&&M.iso[i]})};S.casks=q.casks}
 if(sc.haul){const at=[];for(const id of sc.haul.at){const c=S.cities.find(c=>c.id===id);if(c)at.push(...c.hx)}S.scn.haul={side:sc.haul.side,at,c:sc.haul.at}}
 addUnits(sc.units);if(opt.extra)addUnits(opt.extra);if(opt.gold)F(S.player).gold=Math.max(0,F(S.player).gold+opt.gold);
 if(bspan())S.span=bspan().n;rivers2();foodStart();
 const hard=[.9,1,1.15][opt.diff==null?1:opt.diff];for(const f in S.facs)if(S.side[f]!==side)F(f).mul=hard;else if(opt.mul)F(f).mul=opt.mul;if(sc.mul)for(const f in S.facs)F(f).mul=(F(f).mul||1)*sc.mul[S.side[f]];
 for(const c of S.cities)if(c.bld&&FAC[c.own].r==='C'){c.cf=1;if(c.bld==='mosque')c.ch=1}
 S.start=[0,1].map(k=>strength(k));S.cur=0;beginFaction();for(const f of S.players.slice(1))startTurn(f)}
function addUnits(ls){for(const l of ls){const a=l.split(' '),nav=ucat(a[1])==='nav'||a.includes('sea');const at=a[2][0]==='@'&&S.cities.find(c=>c.id===a[2].slice(1));const[lo,la]=at?[M.lon(M.cx(at.i)),M.lat(M.cy(at.i))]:a[2].split(',').map(Number);const n=+(a.find(x=>/^x\d/.test(x))||'x1').slice(1);let g=a.find(x=>GEN[x]);const spl=a.includes('sup'),hp=a.find(x=>/^%/.test(x)),lv=a.find(x=>/^v\d/.test(x));for(let k=0;k<n;k++){const i=at&&at.hx.find(h=>!OCC[h])||M.place(lo,la,{sea:nav,no:i=>OCC[i]||(CAT[i]&&!friendly(CAT[i].own,a[0]))||M.riv[i]===2});if(i>=0){const w=mk(a[0],a[1],i,{g:k?null:g,hold:a.includes('h'),hp:hp?+hp.slice(1)/100:1,lv:lv?+lv.slice(1):0});if(spl)w.sup=1;if(a.includes('sea')||a.includes('kit'))w.kit=1;{const ds=a.find(x=>/^des\d$/.test(x));if(ds)w.des=+ds[3]}if(isCamp(w)){const q=a.find(x=>/^p\d/.test(x)),nm=a.find(x=>/^n=/.test(x));w.ppl=q?+q.slice(1):0;if(a.includes('fix'))w.fix=1;if(a.includes('walk')){w.pk=1;w.folk=1;const lt=a.find(x=>/^late\d/.test(x));if(lt)w.late=+lt.slice(4)}if(nm)w.nm=nm.slice(2).replace(/_/g,' ')}}}}}
const flag=k=>{S.flag=S.flag||{};if(!S.flag[k]){S.flag[k]=S.turn;talkAt(k)}};
const talkAt=k=>{const m=SCN[S.scid].mid;S.said=S.said||{};if(m&&m[k]&&!S.said[k]&&!S.opt.sim){S.said[k]=1;S.say=(S.say||[]).concat(m[k].filter(l=>!S.fallen.includes(l[0])))}};
const haulTo=sc=>sc.haul&&sc.haul.to||'the ships';
const strength=k=>S.units.reduce((s,u)=>s+(S.side[u.f]===k?maxhp(u)+(u.brd?maxhp(u.brd):0):0),0);
const lostPct=k=>{let l=0;for(const f in S.side)if(S.side[f]===k)l+=F(f).lost||0;return l/Math.max(1,S.start[k])};
// the share of everyone who served: the army that marched, its reinforcements and those raised on the way
const lossOf=k=>{let l=0,n=S.start[k];for(const f in S.side)if(S.side[f]===k){l+=F(f).lost||0;n+=F(f).raised||0}return Math.min(1,l/Math.max(1,n))};
function objState(o,k){const part=id=>S.cities.filter(c=>c.id===id||!o.x&&!c.bld&&c.grp===id);const own=id=>{const p=part(id);return p.length>0&&(o.k==='hold'?p.some(c=>S.side[c.own]===k):p.every(c=>S.side[c.own]===k))};
 switch(o.k){case'take':{const n=o.c.filter(own).length;return{ok:n>=(o.n||o.c.length),t:o.l?`Take ${o.l} (${o.c.flatMap(part).filter(c=>S.side[c.own]===k).length}/${o.c.flatMap(part).length})`:`Take ${o.n&&o.n<o.c.length?o.n+' of ':''}${o.c.map(cn).join(', ')} (${n}/${o.n||o.c.length})`}}
 case'hold':{const n=o.c.filter(own).length,need=o.n||o.c.length;return{ok:S.turn>S.scn.max&&n>=need,fail:n<need,t:`Hold ${need<o.c.length?need+' of ':''}${o.c.map(cn).join(', ')} until ${o.u||'turn '+S.scn.max}`}}
 case'kill':return{ok:S.fallen.includes(o.g),t:`Defeat ${GEN[o.g].n}`};
 case'rout':{const p=lostPct(1-k);return{ok:p>=o.p&&!(S.turn<o.t),t:`Destroy ${o.p*100|0}% of the enemy host (${Math.min(99,p*100|0)}%)${S.turn<o.t?`, from turn ${o.t} on`:''}`}}
 case'sink':{let n=0;for(const f in S.side)if(S.side[f]!==k)n+=F(f).sunk||0;return{ok:n>=o.n,t:`Sink ${o.n} ships (${n}/${o.n})`}}
 case'afloat':{let n=0;for(const f in S.side)if(S.side[f]===k)n+=F(f).sunk||0;return{ok:S.turn>S.scn.max&&n<o.n,fail:n>=o.n,t:`Lose fewer than ${o.n} ships before turn ${S.scn.max} ends (${n} lost)`}}
 case'haul':return{ok:(S.haul||0)>=o.n,t:`Bring ${o.n} captives to ${haulTo(SCN[S.scid])} (${S.haul||0}/${o.n})`};
 case'guard':return{ok:S.turn>S.scn.max&&(S.haul||0)<o.n,fail:(S.haul||0)>=o.n,t:`Lose fewer than ${o.n} people to ${SCN[S.scid].haul.to?'the raiders':'the ships'} before turn ${S.scn.max} ends (${S.haul||0} lost)`};
 case'starve':{const d=damOf(),c=S.cities.find(c=>c.id===d.c),mine=S.side[c.own]===k;return{ok:mine||(S.shut||0)>=d.starve,t:`Keep ${c.n} cut off for ${d.starve} turns (${S.shut||0}/${d.starve}), or storm it`}}
 case'outlast':{const d=damOf(),c=S.cities.find(c=>c.id===d.c),lost=S.side[c.own]!==k||(S.shut||0)>=d.starve;return{ok:!lost&&S.turn>S.scn.max,fail:lost,t:`Hold ${c.n} until turn ${S.scn.max}, and never be cut off for ${d.starve} turns (${S.shut||0}/${d.starve})`}}
 case'endure':{const p=lostPct(k);return{ok:S.turn>S.scn.max&&p<o.p,fail:p>=o.p,t:`Keep the column together until ${o.u||'turn '+S.scn.max+' ends'}, and lose less than ${o.p*100|0}% of it (${Math.min(99,p*100|0)}% lost)`}}
 case'reach':return{ok:!!S.safe,t:`Bring ${GEN[runOf().g].n} to ${runOf().n}${viaOpen()?`, by way of ${cn(runOf().via)}`:''}`};
 case'trap':{const p=o.p?lostPct(1-k):0,c=o.c&&o.c.every(own);return{ok:!S.safe&&(S.fallen.includes(runOf().g)||!!c||!!o.p&&p>=o.p),t:`${o.t} (${o.p?`${Math.min(99,p*100|0)}% of his host destroyed`:`${o.c.flatMap(part).filter(c=>S.side[c.own]===k).length}/${o.c.flatMap(part).length} towns`})`}}
 case'keep':return{ok:true,fail:S.fallen.includes(o.g),t:`${GEN[o.g].n} must survive`}}}
const cn=id=>id==='fez'?'Fez':(S.cities.find(c=>c.id===id)||{n:id}).n;
function checkBattle(){if(S.done)return;runNow();const win=[0,1].map(k=>{const o=S.scn.obj[k].map(x=>objState(x,k));return{ok:o.every(x=>x.ok),fail:o.some(x=>x.fail&&x.t.includes('survive')),hf:o.some(x=>x.fail&&!x.t.includes('survive'))}});let w=null;for(const k of[0,1]){if(win[k].ok)w=k;if(win[k].fail)w=1-k}
 for(const k of[0,1])if(w===null&&!S.units.some(u=>S.side[u.f]===k)&&!S.scn.reinf.some(r=>r.t>S.turn&&r.side===k))w=1-k;
 if(w===null&&S.turn>S.scn.max){w=S.scn.dflt}
 if(w!==null){S.done={w,turn:Math.min(S.turn,S.scn.max)};UI.done&&UI.done()}}
function beginFaction(){const f=S.order[S.cur];startTurn(f)}
// a town divided against itself: from a given turn, friends inside open the gates to a besieger who stands under them
function treason(){for(const q of SCN[S.scid].treason||[]){const c=S.cities.find(c=>c.id===q.c);if(!c||S.turn<q.t||S.side[c.own]===q.side||!(c.w>0))continue;const n=S.units.filter(u=>S.side[u.f]===q.side&&!isNav(u)&&!isCamp(u)&&wallHx(c).some(h=>M.dist(h,u.i)<=1)).length;if(n<(q.n||2))continue;c.w=0;S.flag=S.flag||{};UI.log(`${q.msg||'Townsmen open the gates of '+c.n}`,c.i,null,1);UI.fx('focus',{i:c.i});flag('treason')}}
// companies that go over to the enemy on a given turn: sc.desert=[{t,n: the group marked desN in the army line,to,msg}]. Those who have already fallen stay where they are
function deserters(){for(const q of SCN[S.scid].desert||[]){if(q.t!==S.turn)continue;let h=0,i=null,k=null;for(const u of S.units)if(u.des===q.n){k=S.side[u.f];h+=maxhp(u);u.f=q.to;u.hold=0;u.mv=0;u.act=1;delete u.go;delete u.des;if(u.g||i==null)i=u.i}if(!h)continue;S.start[k]=Math.max(1,S.start[k]-h);S.start[S.side[q.to]]+=h;UI.log(q.msg,i,null,1);UI.fx('focus',{i});flag('desert'+q.n);UI.dirty()}}
// a man on the run: sc.run={g: who,side,at: where he is safe,n: its name,via: a town he must pass first}. The other side has to catch him
const runOf=()=>S&&S.mode==='battle'&&SCN[S.scid].run||null,runHex=()=>{const q=runOf();return q?M._rn!=null?M._rn:(M._rn=M.place(q.at[0],q.at[1],{no:i=>CAT[i]||M.riv[i]===2})):-1},runner=()=>{const q=runOf();return q&&S.units.find(u=>u.g===q.g)},viaOpen=()=>{const q=runOf();return!!(q&&q.via&&!(S.flag&&S.flag.via))},viaHx=()=>{const q=runOf(),c=S.cities.find(c=>c.id===q.via);return c?c.hx:[]};
function runNow(){const q=runOf(),u=q&&runner();if(!u)return;if(viaOpen()&&viaHx().some(h=>M.dist(h,u.i)<=1)){flag('via');UI.log(q.vmsg||'He has what he came for',u.i,null,1)}if(!viaOpen()&&M.dist(u.i,runHex())<=1)S.safe=1}
// the computer's fugitive keeps to his road, and fights only when he cannot ride
function runAI(u,foes){const goal=viaOpen()?viaHx().flatMap(h=>[h,...M.nb[h]]).filter(h=>M.ter[h]&&!(CAT[h]&&atWar(CAT[h].own,u.f))):[runHex()],D=field(goal.map(h=>[h,0]),false,u.f),R=reach(u),dg=h=>foes.reduce((s,x)=>s+(x.hp>0&&!isNav(x)&&M.dist(x.i,h)<=1?1.4:0),0);let b=u.i,bv=D[u.i]+dg(u.i);for(const[h,e]of R){if(e.x||!M.ter[h])continue;const v=D[h]+dg(h);if(v<bv-.05){bv=v;b=h}}if(b!==u.i)moveUnit(u,b,R);runNow();if(!u.act&&S.units.includes(u)){let bt=-1,bs=8;for(const x of foes)if(x.hp>0&&OCC[x.i]===x&&canHit(u,u.i,x.i)){const o=forecast(u,u.i,x.i),s=o.d-o.r*1.2;if(s>bs){bs=s;bt=x.i}}if(bt>=0)attack(u,bt)}}
// allies who change sides: sc.turn={f,to,g the captain whose fall decides it,msg}. Their numbers count for their new friends from then on
function turncoats(){const q=SCN[S.scid].turn;if(!q||!S.idle||!S.fallen.includes(q.g))return;S.idle=null;let h=0;for(const u of S.units)if(u.f===q.f){h+=maxhp(u);u.f=q.to;u.hold=0;u.mv=0;u.act=1}const k=S.side[q.f];S.start[k]=Math.max(1,S.start[k]-h);S.start[S.side[q.to]]+=h;UI.log(q.msg,null,null,1);flag('turn');UI.dirty()}
function newRound(){turncoats();S.turn++;deserters();if(floodOf()&&S.turn===floodOf().t){rivers2();UI.log(floodOf().msg,floodHex(),null,1);UI.fx('focus',{i:floodHex()});flag('flood')}talkAt('t'+S.turn);if(SCN[S.scid].treason)treason();S.scn.reinf.forEach((r,ri)=>{if(r.on){S.flag=S.flag||{};if(S.flag['r'+ri]||!S.flag[r.on]&&S.turn<r.t)return;S.flag['r'+ri]=1}else if(r.t!==S.turn)return;const n=S.units.length;addUnits(r.u);let h=0;for(const u of S.units.slice(n)){h+=maxhp(u);if(F(u.f)&&F(u.f).food!=null)F(u.f).food+=eats(u)*6}S.start[r.side]+=h;UI.log(r.msg,S.units[n]&&S.units[n].i,null,1);UI.fx('focus',{i:S.units[n]&&S.units[n].i})});checkBattle()}
function nextFaction(){endUnits(S.order[S.cur]);S.cur++;if(S.cur>=S.order.length){S.cur=0;newRound()}if(!S.done)beginFaction()}
function battleShop(f){for(const c of S.cities.concat(S.units.filter(u=>isCamp(u)&&u.f===f&&!u.pk).map(campPlace)))if(c.own===f&&!c.rec&&F(f).gold>=75&&!aside(c.i)){const o=canRecruit(c).filter(t=>UT[t].cat!=='nav'&&UT[t].ro!=='sap'&&F(f).gold>=UT[t].g).sort((a,b)=>UT[a].g-UT[b].g);if(o.length)recruit(c,o[o.length-1-(rnd()*Math.min(3,o.length)|0)])}}

// ---------- Save and restore (the map is rebuilt from geography) ----------
const packGame=()=>JSON.stringify(S,(k,v)=>k[0]==='_'?undefined:v&&v instanceof Set?undefined:v);
function unpackGame(t){const o=typeof t==='string'?JSON.parse(t):t;const sc=o.mode==='battle'?SCN[o.scid]:null;M=sc?new HexMap(mapDef(sc)):new BigMap(worldBig(o.player,o.date,o.east||0,!o.naf,!o.isl,o.isl===1));S=o;dropNew();if(!sc)for(const k in o.xf||{})FAC[k]=o.xf[k];if(!sc){for(const h of o.ferry||[])M.riv[h]=3;hidePir()}for(const c of S.cities){if(c.prov==='Habat')c.prov='Habt';if(c.prov==='Kart')c.prov='Gart';const t=M.ter[c.i];if(t===T.MOUNT||t===T.MARSH)M.ter[c.i]=T.HILL}rebuild();M.setCoast();if(sc)rivers2();TERR=null;if(!sc&&typeof menUp==='function')menUp();return S}
