// ---------- Causes of war, war aims, terms of peace, and what vassals take ----------
// S.cb[pair]={a who declared, k cause, t towns aimed at, y turn}. S.jw[pair]=the lord whose war a vassal is fighting
const same=(a,b)=>FAC[a].r===FAC[b].r;
const tv=c=>c.lv*c.lv+4;                                    // what a town weighs in a war
const isRaid=c=>!!c.raid;                                   // Andalusia as Morocco and the Turks see it: a coast to land on, never a land to keep
// the four sacred months: Dhu al-Qada, Dhu al-Hijja, Muharram, Rajab
const SACR=[0,6,10,11],sacred=t=>SACR.includes(turnH(t||S.turn)%12);
const CBN={recover:'Take back what was ours',jihad:'Jihad for the coast',bull:'The conquest that Rome has granted',title:'Make good a title',suz:'Call him back to obedience',ally:'Come to the help of a friend',raid:'Punish the raiders',none:'No cause at all'};
const farT=(c,f)=>{let d=1e9;for(const q of S.cities)if(!q.grp&&!q.raid&&(q.own===f||S.ov[q.own]===f)){const v=M.dist(q.i,c.i);if(v<d)d=v}return d};
const pay=(p,a)=>{const L=[];if(p)L.push(`${p<0?'−':'+'}${Math.abs(p)} piety`);if(a)L.push(`${a<0?'−':'+'}${Math.abs(a)} authority`);return L.join(', ')};
// every cause a has for a war on b, best first
function listCB(a,b){const out=[],N=(M.d.mz||1),add=(k,d,t,p,au)=>out.push({k,n:CBN[k],d,t:t.map(c=>c.id),p,a:au}),bc=cities(b),nr=L=>L.slice().sort((x,y)=>farT(x,a)-farT(y,a)),s=same(a,b),M_=FAC[a].r==='M';
 const rec=bc.filter(c=>c.orig===a&&!c.raid);if(rec.length)add('recover',`${rec.slice(0,4).map(c=>c.n).join(', ')}${rec.length>4?' and more':''} belonged to us`,rec,s?-1:0,0);
 const fr=Object.keys(S.facs).find(x=>x!==a&&x!==b&&x!=='REB'&&alive(x)&&dip(x,b)==='war'&&(S.ov[x]===a||S.ov[a]===x||dip(x,a)==='ally'));if(fr)add('ally',`${thef(fr,1)} ${vb(fr,'')?'is':'are'} already fighting them`,nr(bc).slice(0,1),s?-1:2,2);
 const fv=S.fv&&S.fv[b];if(fv&&fv.o===a&&!S.ov[b]&&S.turn-fv.t<120)add('suz','He swore to us and broke his oath',[],s?-2:0,0);
 if(!s&&M_&&FAC[b].r==='C'){const L=nr(bc.filter(c=>M.lat(M.cy(c.i))<36)).slice(0,3);if(L.length)add('jihad',`Unbelievers hold ${L.map(c=>c.n).join(', ')}`,L,4,2)}
 if(!s&&FAC[a].r==='C'&&FAC[b].r==='M'){const L=nr(bc.filter(c=>c.port)).slice(0,2);add('bull','Popes have granted the crown whatever it can take in Africa',L.length?L:nr(bc).slice(0,1),3,2)}
 if(S.kind!=='s'&&canTtl(a)){const P=provCount(a),r=rankOfT(a),t=ttlOf(a),kg=t&&t!=='K'&&t[0]!=='%'?(t[1]==='M'?'M':'F'):t==='K'?'*':null,L=nr(bc.filter(c=>{const p=provOf(c);if(!p)return false;return P[p].f>=.34&&P[p].f<1||r>2&&(kg==='*'||P16[p].k===kg)})).filter(c=>farT(c,a)<60*N).slice(0,3);if(L.length)add('title',`${t&&t[0]!=='%'?`The ${tName(a)} includes`:'Most of the province is ours already. It includes'} ${L.map(c=>c.n).join(', ')}`,L,s?-5:0,-1)}
 if(RELAT(a,b)<-28&&bc.length){const L=nr(bc).filter(c=>farT(c,a)<46*N).slice(0,1);if(L.length)add('raid',`Their horsemen have been in our fields. ${L[0].n} is the nearest nest`,L,s?-5:0,-2)}
 return out}
const NOCB={k:'none',n:CBN.none,d:'Neither the jurists nor the neighbors will understand it',t:[],p:-14,a:-10};
// the price of declaring war, with everything that weighs on it
function warPrice(a,b,q){let p=q.p,au=q.a;const L=[];if(same(a,b)&&q.k!=='none')L.push(FAC[a].r==='M'?'they are Muslims':'they are Christians');if(dip(a,b)==='truce'){p-=10;au-=15;L.push('a truce is broken')}if(FAC[a].r==='M'&&sacred()&&!['recover','ally'].includes(q.k)){p-=10;au-=4;L.push(`${monthsOf(S.turn).h} is a sacred month`)}return{p,a:au,why:L}}
function declare(a,b,q,quiet){q=q||NOCB;const c=warPrice(a,b,q),f=F(a);f.baraka=clamp(f.baraka+c.p,0,100);f.auth=clamp(f.auth+c.a,0,100);if(q.k==='none'){for(const g of Object.keys(S.facs))if(g!==a&&g!==b&&g!=='REB'&&alive(g)&&same(a,g))addRel(a,g,-8)}else if(same(a,b))for(const g of neigh(a))if(g!==b&&same(a,g))addRel(a,g,-3);
 setWar(a,b,quiet,q);if(a!==S.player&&(b===S.player||S.ov[b]===S.player))news(`${thef(a,1)} ${vb(a,'name')} a cause: “${q.n}”.`)}
const _setWar=setWar;
setWar=function(a,b,quiet,q){if(a===b||!F(a)||!F(b)||dip(a,b)==='war')return;const was={};for(const x in S.facs)for(const y of[a,b])if(x!==y)was[x+y]=dip(x,y)==='war';_setWar(a,b,quiet);const k=key2(a,b);if(!q){const L=listCB(a,b);q=L[0]||NOCB}S.cb=S.cb||{};S.jw=S.jw||{};S.cb[k]={a,k:q.k,t:q.t||[],y:S.turn};
 for(const[l,e]of[[a,b],[b,a]])for(const v of vassals(l))if(!was[v+e]&&dip(v,e)==='war')S.jw[key2(v,e)]=l};
const cbOf=(a,b)=>S.cb&&S.cb[key2(a,b)]||null;
// ---- how a war stands, from −100 to 100, as a sees it ----
function warScore(a,b){const sd=x=>new Set([x,...Object.keys(S.ov).filter(v=>S.ov[v]===x&&!isOath(v))]),A=sd(a),B=sd(b),t0=S.wt[key2(a,b)]||0;let ga=0,gb=0,ta=(S.home&&S.home[a]||0)/3,tb=(S.home&&S.home[b]||0)/3;for(const c of S.cities){if(c.grp||c.raid)continue;const v=tv(c),fr=c.from&&c.from.t>=t0?c.from.f:null;if(A.has(fr||c.own))ta+=v;else if(B.has(fr||c.own))tb+=v;if(fr&&B.has(fr)&&A.has(c.own))ga+=v;if(fr&&A.has(fr)&&B.has(c.own))gb+=v}
 let s=110*ga/Math.max(28,tb)-110*gb/Math.max(28,ta);const w=cbOf(a,b);if(w&&w.t.length){const L=w.t.map(id=>S.cities.find(c=>c.id===id)).filter(Boolean),h=L.filter(c=>(w.a===a?A:B).has(c.own)).length/Math.max(1,L.length);s+=(w.a===a?1:-1)*h*18}
 s+=clamp((might(a)/Math.max(1,might(b))-1)*9,-16,16);s+=(S.ws&&S.ws[key2(a,b)]||0)*(a<b?1:-1);return Math.round(clamp(s,-100,100))}
// battles count a little: every company destroyed
const _kill=kill;
kill=function(u){const had=S.units.includes(u);if(had&&S.mode==='conquest'&&ATT&&ATT.f!==u.f&&dip(ATT.f,u.f)==='war'&&u.f!=='REB'&&ATT.f!=='REB'){const k=key2(ATT.f,u.f);S.ws=S.ws||{};S.ws[k]=clamp((S.ws[k]||0)+(ATT.f<u.f?1.5:-1.5),-22,22)}const g=had&&S.mode==='conquest'?u.g||(u.brd&&u.brd.g):null;_kill(u);if(g&&typeof fellMan==='function')fellMan(g,u.f)};
let ATT=null;const _attack=attack;
attack=function(u,ti){if(S.mode!=='conquest')return _attack(u,ti);const t=OCC[ti]&&atWar(OCC[ti].f,u.f)?OCC[ti].f:CAT[ti]?CAT[ti].own:null;ATT=u;const r=_attack(u,ti);ATT=null;
 if(r!==false&&t&&FAC[u.f].r==='M'&&u.f!=='REB'&&t!=='REB'&&sacred()){const w=cbOf(u.f,t);if(w&&w.a===u.f&&!['recover','ally'].includes(w.k)){S.sm=S.sm||{};const z=S.sm[u.f]&&S.sm[u.f].t===S.turn?S.sm[u.f]:S.sm[u.f]={t:S.turn,n:0};if(z.n++<3){F(u.f).baraka=clamp(F(u.f).baraka-2,0,100);if(z.n===1&&u.f===S.player){news(`Blood in ${monthsOf(S.turn).h}, a sacred month, and in a war we began. −2 piety for each attack this month, up to three.`);if(typeof hud==='function')hud()}}}}return r};
// ---- terms ----
const reasonable=(c,to)=>!c.grp&&!c.raid&&c.lv<=5&&(farT(c,to)<=40*(M.d.mz||1)||(cbOf(to,c.own)||{t:[]}).t.includes(c.id)||c.orig===to||FAC[to].cult==='ib'&&c.port&&farT(c,to)<=90*(M.d.mz||1));
function townPrice(c,to){const w=cbOf(to,c.own);let v=9+c.lv*c.lv*1.5;if(w&&w.a===to&&w.t.includes(c.id))v*=.55;else if(c.orig===to)v*=.6;if(FAC[c.own].cap===c.id)v*=1.6;if(c.fa===FAC[to].r&&!same(to,c.own))v*=.85;if(S.home&&S.home[c.own])v*=1.9;return Math.round(v)}
const GP=n=>n/12;                                           // twelve pieces of gold weigh as much as one point of war
const vasPrice=(to,f)=>{if(S.home&&S.home[f]||f==='OSM'||S.ov[f]&&S.ov[f]!==to||S.ov[to]===f)return null;const w=cbOf(to,f);return Math.max(18,42+cities(f).length*4-(w&&w.a===to&&w.k==='suz'?26:0)-(FAC[to].r!==FAC[f].r?-12:0))};
// what the other side has to be brought to: the war as it stands, and how tired they are of it
function willing(a,b){const p=peaceScore(a,b);if(p<-90)return-999;return warScore(a,b)+clamp(p,-30,34)*.55}
function termSum(a,b,t){let s=GP(t.gold||0)-GP(t.give||0);for(const id of t.towns||[]){const c=S.cities.find(q=>q.id===id);if(c)s+=townPrice(c,a)}for(const id of t.cede||[]){const c=S.cities.find(q=>q.id===id);if(c)s-=townPrice(c,b)*.85}if(t.vas)s+=vasPrice(a,b)||999;return Math.round(s)}
const askable=(a,b)=>cities(b).filter(c=>reasonable(c,a)).sort((x,y)=>townPrice(x,a)-townPrice(y,a)||farT(x,a)-farT(y,a));
const maxAsk=(a,b)=>S.home&&S.home[b]?cities(b).length:Math.max(0,cities(b).length-(warScore(a,b)>=85?0:1));
// nobody signs away a town only because he is tired: the war itself has to be going against him
const townRoom=(a,b)=>Math.max(0,warScore(a,b))*1.35;
const townSum=(a,t)=>(t.towns||[]).reduce((s,id)=>{const c=S.cities.find(q=>q.id===id);return s+(c?townPrice(c,a):0)},0);
const termOk=(a,b,t)=>(t.towns||[]).length<=maxAsk(a,b)&&townSum(a,t)<=townRoom(a,b)+GP(t.give||0)*1.2+(t.cede||[]).reduce((s,id)=>{const c=S.cities.find(q=>q.id===id);return s+(c?townPrice(c,b)*.85:0)},0)&&termSum(a,b,t)<=willing(a,b)+(termSum(a,b,t)<=0?14:0);
// a garrison walks out with its arms
function walkOut(c){for(const h of c.hx){const o=OCC[h];if(!o||isNav(o))continue;const q=cities(o.f).filter(x=>x!==c&&!x.raid).sort((x,y)=>M.dist(x.i,c.i)-M.dist(y.i,c.i))[0];const n=q?spawnHex(q,o.t):-1;OCC[h]=null;if(n>=0){o.i=n;OCC[n]=o}else S.units.splice(S.units.indexOf(o),1)}}
function cede(c,to){const f=c.own;walkOut(c);for(const q of S.cities)if(q.grp===c.id&&q.own===f)walkOut(q);const w=c.w;give(c.id,to);c.w=w;c.un=30;c.occ=8;delete c.from;delete c.vf;const h=c.i;if(!OCC[h])mk(to,'spear',h)}
function doTerms(a,b,t){const A=F(a),B=F(b),g=Math.min(t.gold||0,Math.max(0,B.gold));A.gold+=g;B.gold-=g;const r=Math.min(t.give||0,Math.max(0,A.gold));A.gold-=r;B.gold+=r;setPeace(a,b);const L=[];for(const id of t.towns||[]){const c=S.cities.find(q=>q.id===id);if(c&&c.own===b&&!(a!==S.player&&b!==S.player&&noAlg(a,c))){L.push(c.n);cede(c,a)}}for(const id of t.cede||[]){const c=S.cities.find(q=>q.id===id);if(c&&c.own===a&&!(a!==S.player&&b!==S.player&&noAlg(b,c))){L.push(c.n);cede(c,b)}}if(t.vas&&alive(b)){delete S.dip[key2(a,b)];S.ov[b]=a;S.vt=S.vt||{};S.vt[b]=S.turn;setOb(b,45);addRel(a,b,5)}
 if(S.player===a||S.player===b)S.glory+=S.player===a?Math.max(0,Math.round(termSum(a,b,{...t,towns:[],cede:[]})/6)):0;UI.log(`${thef(a,1)} and ${thef(b)} make peace${L.length?`. ${L.join(', ')} change${L.length>1?'':'s'} hands`:''}${t.vas?`. ${thef(b,1)} ${vb(b,'swear')} obedience`:''}`,null,[a,b],1);chkDead(b,a);chkDead(a,b);TERR=null;UI.dirty()}
const _setPeace=setPeace;setPeace=function(a,b){_setPeace(a,b);const k=key2(a,b);for(const o of['cb','jw','ws'])if(S[o])delete S[o][k];if(S.dip[k]==='truce')for(const c of S.cities)if(c.from&&(c.from.f===a||c.from.f===b)&&(c.own===a||c.own===b)){delete c.from;delete c.vf}for(const v of vassals(a).concat(vassals(b)))for(const e of[a,b])if(S.jw&&dip(v,e)!=='war')delete S.jw[key2(v,e)]};
// what the computer asks for when it has the upper hand
function aiAsk(a,b){let w=willing(a,b);const t={towns:[],gold:0},q=cbOf(a,b);if(w<8)return t;if(q&&q.a===a&&q.k==='suz'){const v=vasPrice(a,b);if(v!=null&&v<=w){t.vas=1;w-=v}}for(const c of askable(a,b).filter(c=>q&&q.a===a&&q.t.includes(c.id)||c.orig===a)){const v=townPrice(c,a);if(v<=w*.9&&v+townSum(a,t)<=townRoom(a,b)&&t.towns.length<Math.min(3,maxAsk(a,b))){t.towns.push(c.id);w-=v}}t.gold=clamp(Math.floor(Math.min(w*8,F(b).gold*.4,240)/10)*10,0,240);return t}
function aiPeace(a,b){const s=warScore(a,b);const[x,y]=s>=0?[a,b]:[b,a];doTerms(x,y,Math.abs(s)>14?aiAsk(x,y):{})}
// ---- whose town is it? ----
// tribes and lords of one town keep nothing they take in their lord's war. Greater vassals keep it, but can be asked for it
const smallV=v=>cities(v).length<=5&&rankOfT(v)<3&&!(S.home&&S.home[v])&&!['OTT','TET','CHE'].includes(v);
const lordWar=(v,e)=>{const o=S.ov[v];return!!o&&!isOath(v)&&dip(o,e)==='war'&&(!(S.jw&&S.jw[key2(v,e)])||S.jw[key2(v,e)]===o)};
const _onCap=onCapture;
onCapture=function(c,f,old,u){
 if(c.raid&&FAC[f].cult!=='ib'&&f!=='GRA'){sackTown(c,f,old,u);return}
 const back=c.vf&&S.ov[c.vf.v]===f?c.vf.v:null;
 if(!c.grp){const o=S.ov[old];if(c.from&&c.from.f===f)delete c.from;else if(!c.from||dip(f,c.from.f)!=='war')c.from={f:old,t:S.turn};if(o&&o!==f&&!isOath(old))c.vf={v:old,o};else if(c.vf&&(f===c.vf.v))delete c.vf}
 _onCap(c,f,old,u);if(c.grp||f==='REB')return;
 if(c.own===f&&S.ov[f]&&c.orig!==f&&f!==S.player&&lordWar(f,old)){const o=S.ov[f];c.wf=o;if(back==null&&smallV(f)&&!(c.vf&&c.vf.v===f)){handTo(c,o,f);if(o===S.player)news(`${thef(f,1)} took ${c.n} in your war and ${vb(f,'hand')} the keys to you.`,1);UI.log(`${thef(f,1)} ${vb(f,'hand')} ${c.n} over to ${thef(o)}`,c.i,[f,o],1)}}
 // a lord wins back what his vassal lost
 const v=c.vf&&c.vf.o===c.own&&c.vf.v!==c.own?c.vf.v:null;if(v&&(S.ov[v]===c.own||!alive(v))){if(c.own===S.player){(S.pend=S.pend||[]).push({k:'back',f:v,c:c.id});UI.pend&&UI.pend()}else giveBack(c,v)}};
function handTo(c,o,f){for(const q of S.cities)if(q===c||q.grp===c.id)if(q.own===f)q.own=o;const n=OCC[c.i];if(n&&n.f===f){/* the vassal's men stay as a friendly garrison until they march on */}chkDead(f,o);TERR=null;UI.dirty()}
function giveBack(c,v){const o=c.own;if(!alive(v)){newFac(v,o);F(v).alive=1;S.ov[v]=o;setOb(v,70)}const g=OCC[c.i];for(const q of S.cities)if(q===c||q.grp===c.id)q.own=v;delete c.vf;delete c.from;if(!g)mk(v,'levy',c.i);addRel(o,v,18);setOb(v,obOf(v)+12);for(const e of enemies(o))if(dip(v,e)!=='war'){S.dip[key2(v,e)]='war';S.wt[key2(v,e)]=S.turn;S.jw=S.jw||{};S.jw[key2(v,e)]=o}UI.log(`${thef(o,1)} ${vb(o,'give')} ${c.n} back to ${thef(v)}`,c.i,[o,v],1);TERR=null;UI.dirty()}
const askTowns=v=>cities(v).filter(c=>c.wf===S.ov[v]&&c.orig!==v&&S.ov[v]),willGive=v=>RELAT(v,S.ov[v])>-25;
function takeFrom(v,c){const o=S.ov[v];if(!willGive(v)){addRel(o,v,-4);return false}for(const q of S.cities)if(q===c||q.grp===c.id)q.own=o;delete c.wf;addRel(o,v,-6);setOb(v,obOf(v)-4);UI.log(`${thef(v,1)} ${vb(v,'hand')} ${c.n} over to ${thef(o)}`,c.i,[v,o],1);chkDead(v,o);TERR=null;UI.dirty();return true}
// ---- the coast across the strait ----
function sackTown(c,f,old,u){const last=c.sk||-99,fresh=S.turn-last>30,g=Math.round((45+38*c.lv)*(fresh?1:.35)),p=F(f),o=F(old),me=f===S.player;c.own=old;c.sk=S.turn;c.w=Math.round(c.wm*.15);p.gold+=g;o.gold=Math.max(0,o.gold-g);o.auth=clamp(o.auth-3,0,100);if(!same(f,old))p.baraka=clamp(p.baraka+(fresh?6:1),0,100);addRel(f,old,-10);if(S.home&&S.home[old]&&S.ext['ex'+old]!=null)S.ext['ex'+old]-=10;
 if(u){OCC[u.i]=null;let b=-1,bd=1e9;for(let r=0,Q=[u.i],seen=new Set(Q);r<7&&Q.length;r++){const N=[];for(const i of Q)for(const n of M.nb[i]){if(seen.has(n))continue;seen.add(n);N.push(n);if(!M.ter[n]&&!(M.off&&M.off[n])&&!OCC[n]&&r<bd){bd=r;b=n}}if(b>=0)break;Q=N}if(b>=0)u.i=b;OCC[u.i]=u;u.kit=1;u.mv=0}
 UI.log(`${thef(f,1)} ${vb(f,'sack')} ${c.n} and ${vb(f,'sail')} away`,c.i,[f,old],1);if(me){S.glory+=(fresh?8:2)*c.tier;news(`${c.n} is sacked. ${g} gold and many captives go aboard with your men, who cannot stay: the whole of Andalusia is on the road.`,1)}TERR=null;UI.dirty()}
// garrisons of that coast fill up again, and Granada shrinks as it did
const GRAF=[[1485,['ronda','marbella']],[1487,['velezmalaga','malaga']],[1489,['almeria','almunecar']],[1492,['alhama']]];
function andTurn(){const R=S.cities.filter(c=>c.raid);if(!R.length)return;if(F('GRA'))for(const[y,L]of GRAF)if(S.year>=y)for(const id of L){const c=R.find(c=>c.id===id);if(c&&c.own==='GRA'){for(const h of c.hx)if(OCC[h]&&OCC[h].f==='GRA'){const o=OCC[h];OCC[h]=null;S.units.splice(S.units.indexOf(o),1)}c.own=c.orig='CAS';c.fa='C';news(`${c.n} has fallen to Castile.`);TERR=null;UI.dirty()}}
 if(F('GRA')&&S.home.GRA&&S.year>=1492){delete S.home.GRA;for(const u of S.units.filter(u=>u.f==='GRA'))_kill(u);F('GRA').alive=0;for(const k in S.dip)if(k.includes('GRA'))delete S.dip[k];news('Granada has surrendered. There is no Muslim ruler left across the strait.',1)}
 for(const c of R)if(!OCC[c.i]&&S.turn-(c.sk||-99)>3&&F(c.own)&&!S.units.some(o=>M.dist(o.i,c.i)<4&&atWar(o.f,c.own))){const u=mk(c.own,c.tier>1?'spear':'levy',c.i,{hold:1});u.gz=1}}
const _newSeason=newSeason;
newSeason=function(){_newSeason();if(S.done&&S.done.lose)return;S.fv=S.fv||{};for(const v in S.ov)if(!isOath(v))S.fv[v]={o:S.ov[v],t:S.turn};andTurn();
 // a long war against one's own faith wears a ruler's name away
 if(S.turn%4===0&&S.cb)for(const k in S.cb){const w=S.cb[k];if(S.dip[k]!=='war'){delete S.cb[k];continue}const b=w.a===k.slice(0,3)?k.slice(3):k.slice(0,3);if(FAC[w.a]&&FAC[b]&&same(w.a,b)&&!['recover','suz','ally'].includes(w.k)&&F(w.a))F(w.a).baraka=clamp(F(w.a).baraka-1,0,100)}
 if(typeof lifeTurn==='function')lifeTurn()};
// an enemy who is winning, or losing, sends his own terms to the player
function aiTermsTo(f){const me=S.player;if(S.ext['pt_'+f]>S.turn-14||S.turn-(S.wt[key2(me,f)]||0)<9)return;const s=warScore(f,me);if(s>26&&rnd()<.14){const t=aiAsk(f,me);if(t.towns.length||t.gold>=40||t.vas){S.ext['pt_'+f]=S.turn;(S.pend=S.pend||[]).push({k:'terms',f,t})}}}
// the wars that are already being fought when the game opens have causes too
const _start16=start16;
start16=function(k){_start16(k);S.cb={};S.jw={};for(const[a,b]of BOND[k].war){if(!F(a)||!F(b)||dip(a,b)!=='war')continue;const nx=(x,y)=>listCB(x,y).find(q=>q.k!=='ally'),q=nx(a,b)||nx(b,a)||{k:'raid',t:[]};S.cb[key2(a,b)]={a,k:q.k,t:q.t||[],y:1}}};
