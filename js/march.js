// ---------- Long marches, marching together, and soldiers aboard warships ----------
// A long march is an order kept over several turns. Units sent together keep the pace of the slowest and stop together.
let marchM=null;
const foesNear=u=>S.units.filter(e=>atWar(e.f,u.f)&&(typeof vis!=='function'||vis(e))&&isNav(e)===isNav(u)&&M.dist(e.i,u.i)<=5).map(e=>e.id);
const goodGoal=(u,h)=>isNav(u)?wetU(u,h):!!M.ter[h]&&M.riv[h]!==2&&!(CAT[h]&&!friendly(CAT[h].own,u.f)&&CAT[h].w>0);
function orderMarch(us,goal){const lead=us[0],Q=[goal],seen=new Set(Q),slots=[];for(let k=0;k<Q.length&&slots.length<us.length&&k<400;k++){const h=Q[k];if(us.every(u=>goodGoal(u,h)))slots.push(h);for(const n of M.nb[h])if(!seen.has(n)){seen.add(n);Q.push(n)}}
 if(slots.length<us.length)return null;const id=(S.gid=(S.gid||0)+1),pace=Math.min(...us.map(moves)),left=slots.slice();const out=[];
 for(const u of us){const D=field([[goal,0]],isNav(u),u.f);if(D[u.i]>1e8){out.push(u);continue}left.sort((a,b)=>M.dist(a,u.i)-M.dist(b,u.i));const h=us.length===1?goal:left.pop();u.go={h,id,pace,n:us.length,seen:foesNear(u)}}
 if(out.length){for(const u of us)delete u.go;return null}return lead.go}
function marchTurns(u){const D=field([[u.go.h,0]],isNav(u),u.f)[u.i];return Math.max(1,Math.ceil(D/Math.max(1,u.go.pace)))}
// one turn of marching for every unit under orders. Returns what to tell the player
function marchOn(fs){const msg=[],G={};for(const u of S.units)if(u.go&&fs.includes(u.f)&&!u.moved&&!u.act&&u.mv>0)(G[u.go.id]=G[u.go.id]||[]).push(u);
 for(const id in G){const L=G[id],nm=L.length>1?`The column of ${L.length}`:`The ${lname(L[0].t)}`;const spot=L.find(u=>foesNear(u).some(e=>!u.go.seen.includes(e)));if(spot){for(const u of L)delete u.go;msg.push([`${nm} halts: the enemy is in sight`,spot.i]);continue}
  L.sort((a,b)=>M.dist(a.i,a.go.h)-M.dist(b.i,b.go.h));let any=0;for(const u of L){if(step1(u))any=1}
  if(!any){for(const u of L){if(!u.go)continue;u.go.stuck=(u.go.stuck||0)+1;if(u.go.stuck>1){delete u.go;msg.push([`${nm} finds the way blocked and halts`,u.i])}}}
  else if(L.every(u=>!u.go))msg.push([`${nm} has arrived`,L[0].i])}
 return msg}
function step1(u){const g=u.go;if(OCC[g.h]&&OCC[g.h]!==u){const n=M.nb[g.h].find(h=>goodGoal(u,h)&&!OCC[h]);if(n==null&&M.dist(u.i,g.h)<=2){delete u.go;return 1}if(n!=null&&M.dist(u.i,g.h)<=g.pace)g.h=n}
 const D=field([[g.h,0]],isNav(u),u.f);if(D[u.i]>1e8)return 0;const full=u.mv;u.mv=Math.min(full,g.pace);const R=reach(u);let b=u.i,bv=D[u.i]-.01;for(const[h,e]of R){if(e.x||D[h]>=bv)continue;bv=D[h];b=h}
 if(b===u.i){u.mv=full;return 0}const keep=u.go;moveUnit(u,b,R);u.go=keep;keep.stuck=0;if(u.i===g.h)delete u.go;return 1}
// ---- soldiers aboard warships: the larger ships carry one company or group and can still fight ----
const HOLDS=new Set(['nau','nao','galeao','caravp','caras','galp','gals','galley','kadir','mavna','bast','goke','cwar','ccarry','malib','kotb']);
const canCarry=u=>isNav(u)&&parts(u).some(p=>HOLDS.has(p.t))&&!u.brd;
const shipsFor=u=>isNav(u)||isCamp(u)||u.act||u.cap?[]:M.nb[u.i].concat(CAT[u.i]?wallHx(rootOf(CAT[u.i])).flatMap(h=>M.nb[h]):[]).map(h=>OCC[h]).filter((o,i,A)=>o&&o.f===u.f&&canCarry(o)&&(!M.ter[u.i]||rcr(o)||CAT[u.i]&&CAT[u.i].port&&friendly(CAT[u.i].own,u.f))&&A.indexOf(o)===i);
function goAboard(u,s){const k=S.units.indexOf(u);if(k<0||s.brd)return false;S.units.splice(k,1);if(OCC[u.i]===u)OCC[u.i]=null;delete u.go;delete u._p;s.brd=u;u.kit=0;return true}
const shoreFor=s=>s.brd&&!s.act?M.nb[s.i].filter(h=>M.ter[h]&&!OCC[h]&&M.riv[h]!==2&&!(CAT[h]&&atWar(CAT[h].own,s.f)&&(CAT[h].w>0||locked(CAT[h],s.f)))):[];
function putAshore(s,h){const u=s.brd;if(!u||!shoreFor(s).includes(h))return false;delete s.brd;u.i=h;OCC[h]=u;S.units.push(u);u.mv=0;u.act=1;u.moved=1;u.still=0;const c=CAT[h];if(c&&c.i===h&&atWar(c.own,u.f))capture(c,u.f,u);return true}
const seaKind=u=>!isNav(u)?(!M.ter[u.i]?'carry':null):u.brd||u.sup||u.cap?'both':'war';
