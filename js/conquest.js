// small places of the Sudan: they stand on the map for their own sake, and weigh little in the strength of a realm
const MINOR=new Set(MINOR91.concat('wanzagha jinjo kobi ankaba bara kiso tawta binka alfakunku hawki amadagha ankanda karabara kabenka tawsa sankiya kulen sikiya birnay kirao danka tinfina nemtanako zobanko shini kukiri konti madinak zula fala futina tonko timitama taba kikin keren tirmisi tazakht shibi wulki shawe bodo mani rann ndufu maltam saoc midige mara mdaga kabe kalakafra tilde jilbe logonegana zgage zige waza damasak wudi dulo gasabi aney segedin agadem santolo gano debbi gunduawa gwangwan tariwa fagam maska kogo gozaki kusheyki durbi bugaji kargi wuciciri gadas dutsiz kiyawa togai jata gungu kazura gatarwa fagi dawah amsaka tadeliza lamossi mane temam rissiam zitenga kugupela pusiga tunuma daboya yagbum rufisque guindim gomar ganjal balangar culaoula malor jagrancura jaroale bichangor jugo pecixe biguba balola bixiloli degola tumbere horewendu anyamgodo walalde siby krina nupeko bida jimanp mokwa kishi saki kusuo gambaru zamtam ghotuwa ruwaya milu multik beri ghatigha ghayawa roro siki ririkmi gharnikiyala mao wasami delli leba iwana tusa daghelu aghafi ikerima yitukurma agho ghamazan binawa womdiu kopchi keyla figuera narena tabon banan balama djelibakoro sansando kamaro selefou tigan dunukolo bine dafolo kankelefa'.split(' '))),cW=c=>c.mn?.2:1;
// ---------- Conquest mode: realm, court, diplomacy ----------
const RELAT=(a,b)=>S.rel[key2(a,b)]||0;
const addRel=(a,b,v)=>{const k=key2(a,b);S.rel[k]=clamp((S.rel[k]||0)+v,-100,100)};
const dip=(a,b)=>S.dip[key2(a,b)]||'peace';
const cities=f=>S.cities.filter(c=>c.own===f&&!c.grp&&!c.raid);const armies=f=>S.units.filter(u=>u.f===f&&!u.gz);
const alive=f=>S.facs[f]&&f!=='REB'&&(f==='OTT'&&S.ov.OTT==='OSM'&&S.units.some(u=>u.f==='OTT')||S.home&&S.home[f]||S.cities.some(c=>c.own===f&&!c.grp&&!c.raid));
const vassals=f=>Object.keys(S.ov).filter(v=>S.ov[v]===f&&alive(v)&&!isOath(v));
const might=f=>armies(f).reduce((s,u)=>s+parts(u).reduce((a,p)=>a+UT[p.t].a,0)*u.hp/maxhp(u),0)+cities(f).reduce((s,c)=>s+c.lv*8,0)+10+(S.home&&S.home[f]||0);
// each turn is one Islamic month, shown with the Gregorian month in which its first day falls
const turnH=t=>START5[S.date]+t-1,greg=t=>jd2(hjd(turnH(t)));
const yr=()=>greg(S.turn).y;
const monthsOf=t=>{const h=turnH(t),g=greg(t);return{g:MONTHS[g.m-1],y:g.y,h:HJM[h%12],ah:Math.floor(h/12)}};
const fullYear=t=>{const m=monthsOf(t||S.turn);return`${m.g} ${m.y} / ${m.h} ${m.ah} AH`};
const isWinter=t=>{const m=greg(t).m;return m>=11||m<=3};
const RT=.3; // what a month yields against the old half-year turn
const YRS=k=>k===4?100:50;
// how many turns until the same month so many years on
const spanOf=k=>{const g=jd2(hjd(START5[k])),e=hjd(START5[k]);let n=Math.floor(YRS(k)*365.25/29.530588);while(true){const q=jd2(hjd(START5[k]+n));if(q.y>g.y+YRS(k)||q.y===g.y+YRS(k)&&q.m>=g.m)return n;n++}};
// puts one town on the map as it stood at start k
// on which side of its city each fort stands (x to the east, y to the south): the kasbah of Marrakesh to the south, the fort of Agadir on the peak to the north, the castle of Asilah by the sea
const FDIR={marrakesh:[0,1],agadir:[0,-1],asilah:[-1,1],meknes:[-1,1],tadnast:[1,0],sijilmasa:[0,1],tuat:[1,0]};
function addTown(c,k,kind){if(!onMap(c,kind,k)||c.fort&&(FFROM[c.grp]>k||!S.cities.some(q=>q.id===c.grp)))return null;const lv=lv5(c,k);if(!lv||M.hid&&M.d.hide&&M.hid(c.lon,c.lat))return null;const pk=PLC[c.id]&&PLC[c.id].k;if(pk==='mark'&&!Object.values(FAC).some(f=>f.cap===c.id))return null;
 const own=own5(c,k),t=LVT[lv];let i=-1;if(c.fort){const d=FDIR[c.grp]||[1,1];i=sideFort(S.cities.find(q=>q.id===c.grp),d[0],d[1]);if(i>=0)CAT[i]=1}if(i<0)i=siteCity(c.lon,c.lat,c.port);if(i<0)return null;let f=c.r;if(k>0&&FAC[own].r==='C'&&f==='M'&&['CAS','POR'].includes(own)&&c.lat>36)f='C';if(['laspalmas','tenerife'].includes(c.id)&&k>0)f='C';
 const q={id:c.id,n:c.n5?c.n5[k]:c.n,i,hx:quarters(i,c.fort?0:quartersOf(c.id,own)+(!c.grp&&lv>4&&!QUART[c.id]?1:0)),grp:c.grp||null,k:c.fort?'fort':c.open?'open':'wall',lv,max:FAC[own].cap===c.id?6:5,prov:c.prov,seat:c.seat,tier:t,port:c.port&&M.coast[i]?true:false,des:c.des,own,orig:own,...(isAnd(c)&&kind[0]==='m'?{raid:1}:{}),b:{},bl:c.fort?[]:bld5(c.id,k),un:10,fa:f,q:null,rec:0,occ:0,w:0,wm:0,cv:0,...(c.rough?{rough:1}:{}),...(c.hm?{hm:1}:{}),...(MINOR.has(c.id)?{mn:1}:{}),...(['CAS','POR'].includes(own)&&c.lat<36&&c.lon>-11?{foot:5}:{})};S.cities.push(q);calcB(q);return q}
// what a town's buildings are worth. The first figures are what a town of its size has anyway
const BKIND={walls:'K',souk:'STX',farm:'A',foun:'F',port:'H',madr:'DL',shri:'MZI',barr:'BP'},BOF={walls:'K',souk:'S',farm:'A',foun:'F',port:'H',madr:'D',shri:'M',barr:'B'};
function calcB(c){const n=k=>(c.bl||[]).filter(x=>BKIND[k].includes(x.k)).reduce((s,x)=>s+(x.l||1),0),t=c.tier,m=Math.max;c.b={walls:Math.min(3,n('walls')),souk:Math.min(3,n('souk')),farm:Math.min(3,n('farm')),barr:Math.min(3,m(n('barr'),t>3?2:t>2?1:0)),foun:Math.min(3,m(n('foun'),t>3&&S.date>0?1:0)),port:c.port?Math.min(3,m(n('port'),t>2?2:1)):0,madr:Math.min(3,n('madr')),shri:Math.min(3,n('shri'))}}
const MAXB=8;
function landqAll(){const g=new Float64Array(S.cities.length),n=new Int32Array(S.cities.length),V=[0,1,1.6,.6,.25,.7,.6,.1,1.4,.7,1,0,0];for(let i=0;i<M.N;i++){const k=TERR[i];if(k<0||M.dist(i,S.cities[k].i)>8*(M.d.mz||1))continue;n[k]++;g[k]+=V[M.ter[i]]}S.cities.forEach((c,j)=>{c.lq=n[j]?clamp(.45+g[j]/n[j]*.75,.4,1.6):.6})}
const FIRST=['rabat','sale','almamura'];// placed first, so the crowded coast keeps its order
function startConquest(k,player,diff){const kind=mapKind(player,k);M=new BigMap(worldBig(player,k));const ea=k===2&&kind!=='s',nf=k===4&&kind!=='s';CAT=new Array(M.N).fill(null);dropNew();S={v:16,...(nf?{naf:1}:{}),...(kind==='i'?{isl:2}:{}),home:{...(kind==='i4'?{OSM:420}:kind[0]==='i'?{}:kind==='s'?k===4?{CAS:90,SAA:300}:{POR:60}:k===4?{CAS:480,...(kind==='o4'?{SAA:260}:{OSM:420})}:{POR:[150,170,150,150][k],CAS:[240,330,360,380][k]}),...(k>1&&k<4&&kind!=='s'?{OSM:260}:{}),...(k===2&&kind!=='s'&&!ea?{OTT:110}:{}),...(k===0&&kind==='m'?{GRA:90}:{})},mode:'conquest',date:k,y0:DATES[k].y,turn:1,uid:1,units:[],cities:[],facs:{},order:[],xg:{},gd:k===3?{sebastian:9999}:{},fallen:[],logs:[],rel:{},dip:{},ov:{},tr:{},ev:{},wt:{},player,players:[player],diff,glory:0,...(ea?{east:1}:{}),goals:[],news:[],done:null,max:spanOf(k),ext:{},kind};
 S.year=yr();S.winter=isWinter(1);
 for(const c of CONQ5.slice().sort((a,b)=>FIRST.indexOf(b.id)-FIRST.indexOf(a.id)||(!!a.grp-!!b.grp)||lv5(b,k)-lv5(a,k)))addTown(c,k,kind);
 if(kind==='i4')for(const c of S.cities)if(c.own==='CAS'&&(IBER.has(c.id)||ISLW.has(c.id)||isAnd(c)||M.lat(M.cy(c.i))>37.3))c.hm=1;if(kind==='i4'||kind==='o4')S.hmk=kind==='o4'?.2:.3;for(const c of S.cities){c.wm=wmax(c);c.w=c.wm}M.setCoast();rebuild();terr();landqAll();rebuild();
 const own=[...new Set(S.cities.map(c=>c.own).concat(Object.keys(S.home)))];for(const f of own.concat('REB'))S.facs[f]={...(n=>({gold:Math.round(220+n*25),grain:Math.round(120+n*15),arms:Math.round(30+n*4)}))(cities(f).reduce((s,c)=>s+cW(c),0)),baraka:FAC[f].r==='M'?30:35,auth:60,learn:0,tech:{},res:null,tax:1,pol:0,cd:{},won:{},wfx:{},alive:1,jihad:0,mods:[]};
 hidePir();S.order=[player].concat(own.filter(f=>f!==player));
 const hard=[.88,1,1.12][diff];for(const f of own)if(f!==player)F(f).mul=hard;for(const f in SHAKEN[k])if(F(f)&&!(f==='SHB'&&f===player&&diff>1))F(f).mul=(F(f).mul||1)*SHAKEN[k][f];
 // garrisons and field armies
 for(const f of own){if(!cities(f).length)continue;const cs=cities(f).sort((a,b)=>b.tier-a.tier),cu=FAC[f].cult,gun=k>0&&cu!=='so'&&cu!=='gu'&&cu!=='de';
  for(const c of cs){if(c.hm?!c.mn&&c.tier>2&&rnd()<.55:!c.mn&&(c.tier>1||rnd()<.25||cs.length<3))mk(f,c.tier>2?'spear':gun&&c.port&&c.tier>1?'arq':'levy',c.i)}
  const n=Math.min(16,1+Math.round(cs.reduce((s,c)=>s+c.lv*cW(c),0)*.14));const comp=cu==='so'?['hcav','spear','ljin','arq','levy']:cu==='de'?['camel','ljin','levy','camel']:cu==='gu'?['levy','levy']:cu==='ib'?['hcav','spear','arq','ljin','fgun','spear']:cu==='ot'?['elite','arq','fgun','ljin','elite']:['hcav','ljin','spear','ljin',gun?'arq':'levy',gun?'fgun':'spear'];
  for(let j=0;j<n;j++){const c=cs[j%Math.min(5,cs.length)];const h=spawnHex(c,comp[j%comp.length]);if(h>=0)mk(f,comp[j%comp.length],h)}
  let sh=0;for(const c of cs)if(c.port&&c.tier>1&&sh<4){const h=spawnHex(c,'xebec');if(h>=0){mk(f,cu==='ib'&&c.tier>2?'carav':'xebec',h);sh++}}}
 for(const c of S.cities)if(c.raid&&!OCC[c.i])mk(c.own,c.tier>1?'spear':'levy',c.i,{hold:1}).gz=1;
 setupDip(k);if(kind==='i4'){const q=key2('CAS','OTT'),r=key2('CAS','OSM');S.dip[q]=S.dip[r]='truce';S.wt[q]=S.wt[r]=10}trbStart(k);setupStart(k);start16(k);placeMen(k);S.goals=makeGoals(k,player);if(k===3&&['SAB','MUT','POR'].includes(player)&&S.kind!=='s'){const g=GO('Win the Battle of the Three Kings','k3',player==='SAB'?'SAB':'POR',150);if(S.goals.length>4)S.goals[S.goals.length-1]=g;else S.goals.push(g)}S.mis=makeMissions(player);S.cur=0;startTurn(player);F(player).inc=income(player);
 const l=F(player);l.gold+=[150,60,0][diff];return S}
// a fortress town of Portugal or Spain has new walls, guns and the sea behind it
const wmax=c=>{const p=PLC[c.id]||{};return(c.foot&&S.home&&S.home[c.own]?(S.date===1?150:90):0)+(p.k==='open'?0:c.k==='open'?LVW[c.lv]*.3|0:p.w||LVW[c.lv])+(c.b.walls||0)*45+(F(c.own)&&F(c.own).tech.bastion?40:0)};
// a European trading fort in the Sudan holds its own beach and no more
const footR=c=>c.foot||((c.id==='cacheu'||c.id==='argin')&&FAC[c.own]&&FAC[c.own].r==='C'?4:0);
function terr(){TERR=new Int16Array(M.N).fill(-1);const D=new Float64Array(M.N).fill(99),B=[],big=!!M.d.big,put=(v,i,k)=>{const z=v*4|0;(B[z]=B[z]||[]).push([v,i,k])},es=big&&S.mode==='conquest'?M._es||(M._es=Int8Array.from({length:M.N},(_,i)=>eastOf(M.lon(M.cx(i)),M.lat(M.cy(i))))):null,cs=es&&S.cities.map(c=>es[c.i]);S.cities.forEach(c=>{const k=S.cities.indexOf(rootOf(c));for(const h of c.hx){TERR[h]=k;D[h]=0;put(0,h,k)}});for(let z=0;z<B.length;z++){const L=B[z];if(!L)continue;for(let q=0;q<L.length;q++){const[d,i,k]=L[q];if(d>D[i]||TERR[i]!==k)continue;const c=S.cities[k];for(const n of M.nb[i]){const t=M.ter[n];if(!t||es&&es[n]*cs[k]===-1||CAT[n]&&rootOf(CAT[n])!==c||footR(c)&&M.dist(n,c.i)>footR(c))continue;const v=d+(t===T.PEAK?2.2:t===T.WASTE?2.4:TC[t]*.6+.4)*(big?.72+.56*((Math.imul(n+7,2654435761)>>>8)%1000)/1000:1),lim=S.mode==='battle'?99:big?(t===T.WASTE?22:t===T.DESERT?26:S.kind==='s'||S.kind==='m4'&&M.lat(M.cy(n))<21?29:38):t===T.DESERT?5:8;if(v<D[n]&&v<lim+c.tier*(big?2.4:.5)){D[n]=v;TERR[n]=k;put(v,n,k)}}}}if(big&&S.mode==='conquest')joinUp()}
// A realm whose land is cut by a neck of someone else's country a few hexes wide gets a corridor through it. Two claims that meet in empty mountains should not split a third.
// Only the border of the start counts here, and the forts of Portugal and Castile join only when they stand close together, as Tangier and Asilah do
function joinUp(){const own=i=>TERR[i]>=0?S.cities[TERR[i]].orig:null,ib=f=>!!FAC[f]&&FAC[f].cult==='ib',sk=f=>!FAC[f]||f==='REB'||FAC[f].cult==='ot';for(let pass=0;pass<8;pass++){const C=new Int32Array(M.N).fill(-1),by={};let nc=0;
  for(let i=0;i<M.N;i++){const f=own(i);if(f==null||C[i]>=0||sk(f))continue;const q=[i];C[i]=nc;for(let z=0;z<q.length;z++)for(const n of M.nb[q[z]])if(C[n]<0&&own(n)===f){C[n]=nc;q.push(n)}(by[f]=by[f]||[]).push({id:nc++,q})}
  let did=0;for(const f in by){const L=by[f].sort((a,b)=>b.q.length-a.q.length);if(L.length<2)continue;for(const k of L.slice(1)){if(k.q.length<12)continue;const P=new Map(k.q.map(i=>[i,-1]));let Q=k.q.slice(),hit=-1;
    for(let d=0;d<(ib(f)?4:5)&&hit<0;d++){const N=[];for(const i of Q){for(const n of M.nb[i]){if(P.has(n)||!M.ter[n]||CAT[n]||TERR[n]<0)continue;if(own(n)!==f&&(sk(own(n))||ib(own(n))||M.riv[n]===2))continue;P.set(n,i);if(own(n)===f){hit=n;break}N.push(n)}if(hit>=0)break}Q=N}
    if(hit<0)continue;const kk=TERR[hit];for(let i=P.get(hit);i>=0&&P.get(i)!==-1;i=P.get(i))for(const n of[i,...M.nb[i]])if(M.ter[n]&&!CAT[n]&&TERR[n]>=0&&own(n)!==f&&!sk(own(n))&&!ib(own(n)))TERR[n]=kk;did=1}}
  if(!did){// scraps cut off from any town go to whoever lies around them
    for(const f in by)for(const k of by[f]){if(k.q.length>11||by[f].length<2||k.q.some(i=>CAT[i]))continue;const n={};for(const i of k.q)for(const m of M.nb[i])if(TERR[m]>=0&&own(m)!==f)n[TERR[m]]=(n[TERR[m]]||0)+1;const w=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];if(w!=null)for(const i of k.q)TERR[i]=+w}break}}}
function landq(c){const k=S.cities.indexOf(c);let g=0,n=0;for(let i=0;i<M.N;i++)if(TERR[i]===k&&M.dist(i,c.i)<6){n++;g+=[0,1,1.6,.6,.25,.7,.6,.1,1.4,.7,1][M.ter[i]]}return n?clamp(.45+g/n*.75,.4,1.6):.6}
function setupDip(k){const B=BOND[k],on=(a,b)=>F(a)&&F(b);
 const fs=Object.keys(S.facs).filter(f=>f!=='REB');for(const a of fs)for(const b of fs)if(a<b){let v=(rnd()*20-10)|0;v+=FAC[a].r===FAC[b].r?10:-18;S.rel[key2(a,b)]=v}
 for(const[a,b]of B.war)if(on(a,b)){S.dip[key2(a,b)]='war';S.wt[key2(a,b)]=0;addRel(a,b,-60)}
 for(const[a,b,t]of B.truce)if(on(a,b)){S.dip[key2(a,b)]='truce';S.wt[key2(a,b)]=t*6}
 for(const[v,o]of B.vas)if(on(v,o)){S.ov[v]=o;addRel(v,o,45);if(S.dip[key2(v,o)]==='war')delete S.dip[key2(v,o)]}
 for(const[a,b]of B.tr)if(on(a,b))S.tr[key2(a,b)]=1;
 for(const[a,b,v]of B.rel)if(on(a,b))addRel(a,b,v)}
// purses, known troops and governors of the chosen start
function setupStart(k){for(const f in PURSE[k]){const p=F(f),a=PURSE[k][f];if(!p)continue;p.gold=Math.max(20,p.gold+a[0]);p.grain=Math.max(20,p.grain+a[1]);p.arms=Math.max(0,p.arms+a[2]);p.auth=clamp(p.auth+a[3],15,100);p.baraka=clamp(p.baraka+a[4],0,100)}
 for(const l of HOST[k]){const a=l.split(' '),c=S.cities.find(c=>c.id===a[1]);if(!c||c.own!==a[0])continue;for(const t of a.slice(2,-1)){const h=spawnHex(c,t);if(h>=0)mk(a[0],t,h,{lv:+a[a.length-1]})}}
 S.gov={};for(const[id,g,loy,am,to,note]of GOVS[k]){const c=S.cities.find(c=>c.id===id);if(!c)continue;S.gov[id]={...(GEN[g]?{g}:{n:g}),loy,am,to:to||'',note:note||'',f:c.own}}govFill()}
// Posts without a name. A governor whose name is lost stands on the map under his title only if a source knows the post.
// Each line: town | title | first year | last year | realms | where the post is known from. A town that is not here, and has no named man in starts.js, has no governor.
const LEO='Leo Africanus knew a governor here around 1510';
const OFFICE=`meknes|Qaid of Meknes|1471|1603|WAT,SAB,SAA|${LEO}
sale|Qaid of Salé|1471|1603|WAT,SAB,MUT,SAA|Leo Africanus says the town answered to governors set over it from Fez
taza|Qaid of Taza|1471|1603|WAT,SAB,SAA|${LEO}, living in the castle
ksar|Qaid of Ksar el-Kebir|1471|1603|WAT,SAB,SAA|${LEO}, who rode against Asilah with 300 horsemen
azaggan|Qaid of Azaggan|1471|1550|WAT|${LEO}, who kept 400 horsemen out of the taxes of the country
larache|Qaid of Larache|1491|1603|WAT,SAB,SAA|The Portuguese of Asilah dealt with the qaids of Larache by name in the 1510s
badis|Lord of Badis|1471|1550|WAT,BAD|${LEO}, with a castle and a palace beside it
tetouan|Qaid of Tetouan|1492|1603|WAT,CHE,SAB,SAA|Spanish and English letters mention the alcaide of Tetouan in the 1560s and again under Al-Mansur
chaouen|Qaid of Chefchaouen|1471|1603|WAT,SAB,SAA|Leo Africanus tells how the king of Fez made its lord governor of the town
majjuja|Qaid of Majjuja|1506|1550|WAT,MJJ|${LEO}, who held the castle against the Castilians of Melilla
tazuta|Qaid of Tazuta|1506|1550|WAT,MJJ|${LEO}. A captain from Granada had rebuilt the town for the king of Fez
safru|Lord of Safru|1505|1530|WAT|A brother of the sultan held the town, says Leo Africanus, and let much of it fall into ruin. He gives no name
tafza|Qaid of Tadla|1505|1603|WAT,SAA,SAB,MUT|Leo Africanus knew the governors of Tafza, and the Saadians gave Tadla to their sons
taroudant|Governor of the Sous|1520|1603|SAA,SAB,MUT|The Saadians kept a prince or a lieutenant here
agadir|Qaid of Agadir|1541|1603|SAA,SAB,MUT|A son of Mohammed al-Shaykh was given the town after 1541. Who held it later is not known to us
sijilmasa|Governor of Tafilalt|1537|1603|SAA,SAB,MUT|A son of Ahmad al-Araj governed here in the 1540s. Who held it later is not known to us
tagawust|Governor of Tagawust|1530|1603|SAA,SAB,MUT|A son of Mohammed al-Shaykh governed here in the 1540s. Who held it later is not known to us
safi|Qaid of Safi|1541|1603|SAA,SAB,MUT|English merchants of the 1580s write of the alcaide of Safi
tagmadert|Captain of the Draa|1500|1550|SAA|Leo Africanus says the Draa was split in two, each half with its own captain
matghara|Governor of Matghara|1500|1550|SAA|Leo Africanus knew an Arab governor of the whole district, whose soldiers lived in tents
garsalwin|Captain of the Bani Husayn|1500|1550|SAA|Leo Africanus says their captain usually lived at Garsalwin
oran|Magistrate of Oran|1471|1508|ZAY|Leo Africanus says the townsmen took no governor from Tlemcen, only the king’s tax collector, and chose a magistrate from among themselves
nedroma|Governor of Nadruma|1471|1550|ZAY|Leo Africanus says the townsmen chose their own governors
mascara|Lieutenant of the Bani Rashid|1471|1550|ZAY|Leo Africanus names Mascara as the seat of the king’s lieutenant for this country
hunayn|Captain of Hunayn|1509|1550|ZAY|After the loss of Oran the king of Tlemcen kept a garrison of foot here, says Leo Africanus
tenes|Governor of Tinas|1471|1516|ZAY|${LEO}, whom Medea also obeyed
tlemcen|Qaid of Tlemcen|1550|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
mostaganem|Qaid of Mostaganem|1540|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
tenes|Qaid of Tinas|1517|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
miliana|Qaid of Miliana|1530|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
medea|Qaid of Medea|1530|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
cherchell|Qaid of Sharshal|1530|1603|OTT|Algiers sent qaids with Turkish garrisons to its larger towns
bara|Bara-koi|1460|1603|SON|Governor of the province of Bara, an office known from the chronicles of Timbuktu
hombori|Hombori-koi|1460|1603|SON|Governor of the Hombori country, an office known from the chronicles of Timbuktu
aribinda|Arabinda-farma|1460|1603|SON|Governor of the country south of the river, an office known from the chronicles of Timbuktu
kabara|Kabara-farma|1493|1603|SON|Master of the harbor of Timbuktu, an office known from the chronicles of Timbuktu
walata|Walata-mondzo|1493|1603|SON|The askia’s officer at Walata, an office known from the chronicles of Timbuktu
kukiri|Kukiri-koi|1460|1603|KLA,SON,MAL|One of the twelve chiefs listed in the Tarikh al-Sudan
machina|Chief of Machina|1460|1603|KAN|The Kano Chronicle mentions the chief of Machina
miga|Sarkin Miga|1460|1603|DUT,KNO|The Kano Chronicle mentions the sarki of Miga
joal|Governor of Joal|1560|1603|SIN|Almada wrote in 1594 that the king kept a governor at this port
portale|Governor of the port of Ale|1560|1603|CAY,SIN|Almada wrote in 1594 that the keeper of the king’s treasury governed this port
lambaye|Captain of Lambaye|1560|1603|CAY|Almada wrote in 1594 that the king had sent a captain here`.split('\n').map(l=>{const a=l.split('|');return{id:a[0],n:a[1],y0:+a[2],y1:+a[3],f:a[4].split(','),src:a[5]}});
// every Iberian fortress in Africa had a captain. In Spanish service he was the alcaide
const IBF='tangier asilah ceuta ksarseghir safi azammur mazagan agadir mogador aguz mahdiya melilla oran mersalkabir badis argin'.split(' ');
function officeOf(c,f){if(FAC[f].cult==='ib'){const o=S.naf&&f==='CAS'&&OFFICE91.find(o=>o[0]===c.id&&o[4]==='CAS');if(o)return{n:o[1],src:o[5]}}if(FAC[f].cult==='ib')return IBF.includes(c.id)?{n:(f==='CAS'&&!(S.date===4&&!['melilla','oran','mersalkabir','badis'].includes(c.id))?'Alcaide of ':'Captain of ')+c.n,src:'Every fortress of the crown in Africa had its captain'}:null;const y=S.y0||S.year;if(S.naf){const o=OFFICE91.find(o=>o[0]===c.id&&o[4].split(',').includes(f));if(o)return{n:o[1],src:o[5]}}return OFFICE.find(o=>o.id===c.id&&o.f.includes(f)&&y>=o.y0&&y<=o.y1)||null}
function govFill(){for(const f of Object.keys(S.facs)){if(['REB','PIR'].includes(f)||!FAC[f])continue;const sit=f==='MUT'?'marrakesh':f==='SAB'?'fez':'';for(const c of cities(f)){if(c.grp||c.raid||S.gov[c.id]||c.id===FAC[f].cap||c.id===sit||typeof trbOf==='function'&&trbOf(c))continue;const o=officeOf(c,f);if(!o)continue;const h=c.id.charCodeAt(0)*7+c.id.charCodeAt(1)*3;S.gov[c.id]={n:o.n,loy:54+h%22,am:.15+(h%5)*.07,to:'',note:'',f}}}}
// an earlier version put a qaid or a chief in towns where no source knows of one
function govPrune(){for(const id in S.gov){const g=S.gov[id],c=S.cities.find(c=>c.id===id);if(!c||g.g||!g.n)continue;const o=FAC[g.f]&&FAC[g.f].cap!==id&&officeOf(c,g.f);if(o){if(g.n!==o.n)g.n=o.n}else if(/^(Qaid|Chief|Farba|Captain|Alcaide|Jenne-koi)\b/.test(g.n)&&g.n!=='Captain of Santa Cruz')delete S.gov[id]}}
// ---- governors: men with towns, tempers and cousins ----
const govOf=c=>{const g=S.gov&&S.gov[c.id];return g&&g.f===c.own?g:null};
const govN=g=>g.g&&GEN[g.g]?GEN[g.g].n:g.n;
const loyN=v=>v<20?'About to break':v<40?'Restless':v<60?'Watchful':v<80?'Loyal':'Devoted';
function govTurn(f){if(!S.gov)return;const p=F(f),me=f===S.player;for(const id in S.gov){const g=S.gov[id],c=S.cities.find(c=>c.id===id);if(!c||g.f!==f)continue;if(c.own!==f){delete S.gov[id];continue}
  const cap=FAC[f].cap===id,d=(p.tech.post?1.5:0)+(p.auth-52)/16+(p.baraka-35)/45+[1.2,0,-1.2,-3][p.tax]-g.am*1.6-(p.gold<0?3:0)-(enemies(f).length>1?.4:0);g.loy=clamp(g.loy+d*.15,0,100);if(!me&&g.loy<26)g.loy=g.am>=.8?g.loy:26;
  if(me&&g.loy<34&&!g.warn){g.warn=1;news(`${govN(g)} in ${c.n} has stopped sending his accounts. See to your governors in the Court.`,1);if(g.g)(S.say=S.say||[]).push([g.g,(FAC[f].r==='M'?'Mulay':'Your Highness')+' will forgive the delay. The roads are bad this year, and so is the mood here.'])}
  if(g.loy>=45)g.warn=0;
  if(g.loy<14&&!cap&&rnd()<.07)breakAway(c,g)}}
function newFac(f,from){if(F(f)&&F(f).alive!==0)return;if(!S.facs[f]){S.facs[f]={gold:200,grain:120,arms:30,baraka:35,auth:55,learn:0,tech:{},res:null,tax:1,pol:0,cd:{},won:{},wfx:{},alive:1,jihad:0,mods:[]};if(from&&F(from))S.facs[f].tech={...F(from).tech};S.order.push(f);for(const g in S.facs)if(g!==f&&g!=='REB')addRel(f,g,FAC[g].r===FAC[f].r?0:-25)}S.facs[f].alive=1}
function breakAway(c,g){const f=c.own,me=f===S.player,fresh=g.to&&!alive(g.to);let to=g.to&&FAC[g.to]?g.to:'REB';if(to!=='REB'){if(!alive(to)&&['POR','CAS'].includes(to))to='REB';else newFac(to,f)}const o=OCC[c.i];if(o&&o.f===f){OCC[c.i]=null;S.units.splice(S.units.indexOf(o),1)}for(const q of S.cities)if(q===c||q.grp===c.id){q.own=to;q.q=null}c.un=20;delete S.gov[c.id];F(f).auth=clamp(F(f).auth-6,0,100);mk(to,'spear',c.i);if(to!=='REB'&&!atWar(to,f))setWar(to,f,1);UI.dirty();UI.log(`${govN(g)} takes ${c.n} away from ${thef(f)}`,c.i,[f,to],1);news(me?`${govN(g)} has shut the gates of ${c.n} against you${to==='REB'?'':fresh?' and calls himself its master':` and gone over to ${thef(to)}`}.`:`${govN(g)} of ${c.n} breaks with ${thef(f)}.`,me);chkDead(f)}
const GACT={gift:{n:'Send a robe of honor',d:'60 gold. +16 loyalty',ok:p=>p.gold>=60,f:(p,g)=>{p.gold-=60;g.loy+=16}},kin:{n:'Marry him into the family',d:'140 gold, once. +34 loyalty',ok:(p,g)=>p.gold>=140&&!g.kin,f:(p,g)=>{p.gold-=140;g.kin=1;g.loy+=34;g.am*=.7}},sack:{n:'Recall him',d:'10 authority. A plain captain takes over at 60 loyalty',ok:p=>p.auth>=20,f:(p,g,c)=>{p.auth-=10;S.gov[c.id]={n:`${isC()?'Captain':'Qaid'} of ${c.n}`,loy:60,am:.25,to:'',note:'',f:c.own}}}};
function govAct(id,k){const c=S.cities.find(c=>c.id===id),g=c&&govOf(c),p=F(S.player);if(!g||!GACT[k].ok(p,g))return;GACT[k].f(p,g,c);g.loy=clamp(g.loy,0,100)}
// ---- economy ----
const TAXN=['Light','Customary','Heavy','Crushing'],TAXM=[.62,1,1.35,1.7],TAXU=[-4,-1,4,10];
const POLN=['Tolerate','Favor the faith','Enforce'];
function cityYield(c){const f=F(c.own);if(!f)return{g:0,gr:0};const t=f.tech||{};const tm=(c.mn?.25:1)*trbM(c);let g=LVG[c.lv]*RT*.8*tm*(1+.3*c.b.souk+.15*(c.b.port||0)+(t.corsairs&&c.port?.1:0))*TAXM[f.tax]*(1-c.un/140)*(.75+f.auth/240)*(t.register?1.12:1);if(c.fa!==FAC[c.own].r)g*=f.pol===0?.95:.75;if(c.occ>0)g*=.6;if(S.cities.some(q=>q.grp===c.id&&!friendly(q.own,c.own)))g*=.35;if(c.bl&&c.bl.some(x=>x.k==='X'))g+=2;if(c.des&&t.caravan)g+=3;if(c.bl&&c.bl.length){if(t.sugar)g+=1.5*c.bl.filter(x=>x.k==='A').length;if(t.guilds)g+=1.5*c.bl.filter(x=>'TX'.includes(x.k)).length}if(t.consul&&c.port)g*=1.15;if(t.coin)g*=1.07;if(c.port)g*=1-pirLoss(c);let gr=LVR[c.lv]*RT*.8*tm*(1+.4*c.b.farm)*c.lq*(t.khettara?1.2:1)*harvest();if(c.occ>0)gr*=.7;return{g:Math.round(g*10)/10,gr:Math.round(gr*10)/10}}
// barley is cut in May, wheat in June and July. In the Sudan the millet comes in after the rains
const harvest=()=>{const m=greg(S.turn).m;return S.kind==='s'?(m>=10&&m<=11?3:.65):m>=5&&m<=7?2.6:m<=3||m>=11?.5:.8}
function income(f){const hm=S.home&&S.home[f]?1:0;const o={g:(20+hm*(f==='CAS'?80:f==='OSM'?95:70))*RT,gr:(10+hm*60)*RT,ar:(2+hm*7)*RT,le:4*RT,ug:0,ur:0,vas:0,tr:0,wo:0};const p=F(f),t=p.tech;for(const c of cities(f)){const y=cityYield(c);if(c.hm){const z=S.hmk||.38;y.g*=z;y.gr*=z}o.g+=y.g;o.gr+=y.gr;o.ar+=((c.tier>2?1.5:0)+(c.b.foun||0)*6)*RT;o.le+=((c.b.madr||0)*2.5+(c.tier>3?1:0))*RT}
 for(const v of vassals(f)){let s=0;for(const c of cities(v))s+=cityYield(c).g;o.vas+=Math.round(s*[0,.125,.25][obK(v)]*(ttlOf(f)==='K'?1.25:1))}if(f==='SAA')o.vas+=oathGift();if(isOath(f))o.vas-=oathGift();else if(S.ov[f]){let s=0;for(const c of cities(f))s+=cityYield(c).g;o.vas-=Math.round(s*(S.ov[f]==='OSM'?.2:[0,.1,.2][obK(f)]))}
 for(const k in S.tr)if(S.tr[k]&&k.includes(f)&&alive(k.slice(0,3))&&alive(k.slice(3)))o.tr+=t.caravan?6:4;
 o.wo=(p.wfx.gold||0)*RT;o.le+=(p.wfx.learn||0)*RT;if(t.scribes)o.le+=1;if(t.printing)o.le+=1;if(t.consul&&cities(f).some(c=>c.port))o.ar+=4;o.g*=1+(p.mg||0);for(const u of armies(f)){if(u.k3)continue;const m=t.makhzen?.75:1;const up=parts(u).reduce((a,p)=>a+UT[p.t].up,0);o.ug+=up*.9*m*RT;o.ur+=up*.75*m*RT;if(skill(u,'gold'))o.wo+=6}o.ug=Math.round(o.ug);o.ur=Math.round(o.ur);
 const nc=cities(f).length;for(const k of['g','gr','ar','le','vas','wo'])o[k]=Math.round(o[k]);o.ad=Math.round(o.g*clamp((nc-20)*(t.dawawin?.0025:.0036),0,.4)+Math.max(0,p.gold-1500)*.012);o.net=o.g+o.vas+o.tr+o.wo-o.ug-o.ad;o.gnet=o.gr-o.ur;return o}
function econTurn(f){const p=F(f),me=f===S.player,y=income(f);govTurn(f);trbTurn(f);p.gold+=y.net;p.grain=Math.min((600+cities(f).length*60)*(p.tech.granary?1.5:1),p.grain+y.gnet);p.arms+=y.ar;p.learn+=y.le;const t=p.tech;if(!me){p.gold+=[1,4,8][S.diff];p.grain=Math.max(p.grain,0)}
 if(p.res){const c=TE[p.res].c;if(p.learn>=c){p.learn-=c;gainTech(f,p.res);p.res=null}}
 if(t.patron&&S.turn%4===0){p.baraka++;if(me)S.glory+=2}
 if(p.mods)p.mods=p.mods.filter(m=>m.t>S.turn);p.mg=(p.mods||[]).reduce((a,m)=>a+(m.g||0),0);const mu=(p.mods||[]).reduce((a,m)=>a+(m.u||0),0);
 if(p.jihad>0)p.jihad--;for(const k in p.cd)if(p.cd[k]>0)p.cd[k]--;
 if(p.gold<0){for(const u of armies(f).filter(u=>tq(u,'merc')))kill(u);for(const u of armies(f))u.hp=Math.max(10,u.hp*.94|0);p.auth-=1.5;p.gold=Math.max(p.gold,-120);if(me)news('The treasury is empty. Soldiers are deserting and authority is slipping.',1)}
 const hungry=p.grain<0;if(p.grain<0){for(const u of armies(f))u.hp=Math.max(10,u.hp*(t.granary?.98:.95)|0);for(const c of cities(f))c.un+=2;p.grain=0;if(me)news('Granaries are empty. Hunger spreads through towns and army.',1)}
 p.fl=hungry?0:foodL(Math.max(0,p.grain),y.gnet)||1;if(!me&&p.fl<2)p.fl=2;if(p.fl===1)for(const c of cities(f))c.un+=1;else if(p.fl===3&&me)for(const c of cities(f))c.un=Math.max(0,c.un-.5);if(S.turn%4===0)p.auth=clamp(p.auth+(p.auth<55+[0,0,0,0,3,8][rankOfT(f)]?1:p.auth>75?-1:0),0,100);if(S.turn%12===0)p.baraka=clamp(p.baraka-(p.baraka>60?1:0),0,100);
 const wn=enemies(f).length;
 for(const c of cities(f)){if(c.occ>0)c.occ--;let d=TAXU[p.tax]+(c.fa!==FAC[f].r?[2,5,9][p.pol]:p.pol?-1:0)+(c.occ>0?4:0)-(c.b.shri||0)*1.5-(p.auth-50)/14-(p.baraka-40)/25-(t.orders?1.5:0)+Math.min(3,wn)*.7;const o=OCC[c.i];if(o&&o.f===f)d-=anyT(o,'police')?10:4;if(!me)d-=(c.occ>0||c.orig!==f)?0:3;if(cities(f).length>70&&c.orig!==f)d+=1;d+=mu;c.un=clamp(c.un+d*.35,0,100);
  if(c.fa!==FAC[f].r&&p.pol>0){c.cv+=p.pol*.9+(c.b.shri||0)*.6;if(c.cv>=100){c.cv=0;c.fa=FAC[f].r;if(me){news(`${c.n} now mostly follows ${RELN[c.fa]}.`);S.glory+=8}}}
  if(c.un>=95&&rnd()<(o?.04:.12))revolt(c,f);
  if(c.gq&&--c.gq.t<=0)castDone(c);if(c.q){c.q.t--;if(c.q.t<=0){finish(c);}}
  const wm=wmax(c);if(wm!==c.wm){c.w+=Math.max(0,wm-c.wm);c.wm=wm}}
 if(p.wfx.badi&&S.turn%6===0)for(const g in S.facs)if(g!==f&&g!=='REB')addRel(f,g,1)}
// ---- cannon works: a town with a gun foundry casts one piece at a time, beside whatever else is being built or raised ----
const isGun=t=>UT[t].ro==='fgun'||UT[t].ro==='bomb';
// before field guns were cast in Morocco a foundry made the only thing it knew: bombards
const castList=c=>{if(c.grp||!(c.b.foun>0))return[];const L=canRecruit(c).filter(isGun);return L.length?L:canRecruit({...c,b:{...c.b,foun:2}}).filter(isGun)};
const castT=t=>UT[t].T.breach||UT[t].a>60?4:UT[t].g>170?3:2;
function castGun(c,t){const f=F(c.own),[g,a]=unitCost(t,c.own);if(c.gq||f.gold<g||f.arms<a||besieged(c))return false;f.gold-=g;f.arms-=a;c.gq={u:t,t:castT(t)};return true}
function castDone(c){const t=c.gq.u,h=spawnHex(c,t);if(h<0){c.gq.t=1;return}c.gq=null;mk(c.own,t,h,{lv:c.b.foun>2?1:0});if(c.own===S.player)news(`The foundry of ${c.n} has finished: ${uname(t)}.`)}
function finish(c){const f=c.own,p=F(f),me=f===S.player;if(c.q.k==='w'){const w=WON[c.q.id];if(S.ext['w_'+c.q.id]){c.q=null;return}S.ext['w_'+c.q.id]=f;p.won[c.q.id]=1;const x=w.fx;if(x.baraka)p.baraka=clamp(p.baraka+x.baraka,0,100);if(x.auth)p.auth=clamp(p.auth+x.auth,0,100);if(x.gold)p.wfx.gold=(p.wfx.gold||0)+x.gold;if(x.learn)p.wfx.learn=(p.wfx.learn||0)+x.learn;if(x.wall)p.wfx.wall=1;if(c.q.id==='badi')p.wfx.badi=1;if(me){S.glory+=50;news(`${w.n} is finished at ${c.n}. Poets are already exaggerating. +50 glory`,1)}else UI.log(`${thef(f,1)} ${vb(f,'complete')} ${w.n}`,c.i,[f])}else{c.bl=c.bl||[];c.bl.push({k:BOF[c.q.id],n:FAC[f].r==='C'&&BD[c.q.id].nc||BD[c.q.id].n});calcB(c);if(me)UI.log(`${BD[c.q.id].n} finished in ${c.n}`,c.i,[f])}c.q=null}
function revolt(c,f){if(c.fa!=='G'&&rebel(c,f))return;const me=f===S.player;const h=S.ov[f];c.un=35;F(f).auth=clamp(F(f).auth-5,0,100);if(OCC[c.i]){let n=0;for(const x of M.nb[c.i])if(M.ter[x]&&M.riv[x]!==2&&!OCC[x]&&n<2){mk('REB',n?'ljin':'levy',x);n++}UI.log(`Revolt around ${c.n}`,c.i,[f],1);if(me)news(`Rebels gather outside ${c.n}. The garrison holds, for now.`,1)}else{const to=c.orig!==f&&F(c.orig)&&c.orig!=='REB'?c.orig:'REB';c.own=to;c.w=c.wm*.5|0;c.q=null;TERR0();const u=mk(to,'spear',c.i);if(to!=='REB'&&!atWar(to,f))setWar(to,f,1);UI.log(`${c.n} throws out ${thef(f)}`,c.i,[f,to],1);if(me)news(`${c.n} has risen and thrown out your governor.`,1);chkDead(f)}}
const TERR0=()=>{UI.dirty()};
// enlarge a town into a city, a city into a great city
function growCost(c){return c.lv*170+40}
function canGrow(c){return !c.grp&&c.lv<c.max&&!c.q&&(c.b.souk||0)>=growNeed(c)[0]&&(c.bl||[]).length>=growNeed(c)[1]&&S.turn-(c.gt||-99)>=60}
function growNeed(c){return[c.lv>1?1:0,Math.min(6,c.lv+1)]}
function addQuarter(c,n){const add=quarters(c.i,n,c.hx).filter(h=>!c.hx.includes(h));for(const h of add){c.hx.push(h);CAT[h]=c}UI.dirty()}
function grow(c){const p=F(c.own);if(!canGrow(c)||p.gold<growCost(c))return false;p.gold-=growCost(c);c.gt=S.turn;c.lv++;c.tier=LVT[c.lv];calcB(c);c.wm=wmax(c);if(c.lv>=5)addQuarter(c,c.hx.length);if(c.own===S.player)S.glory+=12;return true}
function gainTech(f,k){F(f).tech[k]=1;const me=f===S.player;if(k==='caliph'){F(f).auth=clamp(F(f).auth+15,0,100);F(f).baraka=clamp(F(f).baraka+25,0,100);if(me)S.glory+=60}if(me){S.glory+=6;news(`Learning rewarded: ${teN(k,f)}. ${TE[k].d}.`)}}
const techOk=(f,k)=>!F(f).tech[k]&&(!TE[k].q||F(f).tech[TE[k].q]);
function buildCost(c,k){const l=c.b[k]||0;const ms=F(c.own).tech.masonry;return[Math.round(BD[k].g*(l+1)*(1+c.tier*.08)*(ms?.8:1)),BD[k].ar*(l+1),(4+l*3)*(ms?.7:1)|0]}
function canBuild(c,k){return!c.q&&!c.grp&&(c.bl||[]).length<MAXB&&(c.b[k]||0)<3&&(!BD[k].port||c.port)}
function build(c,k){const f=F(c.own),[g,a,t]=buildCost(c,k);if(!canBuild(c,k)||f.gold<g||f.arms<a)return false;f.gold-=g;f.arms-=a;c.q={k:'b',id:k,t};return true}
function wonderOk(f,k){const w=WON[k];const c=S.cities.find(c=>c.id===w.c);return !S.ext['w_'+k]&&c&&c.own===f&&FAC[f].r===w.r&&!c.q}
function buildWonder(f,k){const w=WON[k],c=S.cities.find(c=>c.id===w.c);if(!wonderOk(f,k)||F(f).gold<w.g)return false;F(f).gold-=w.g;c.q={k:'w',id:k,t:w.t*9};return true}
// ---- war and peace ----
const enemies=f=>Object.keys(S.facs).filter(g=>g!==f&&g!=='REB'&&alive(g)&&dip(f,g)==='war');
function setWar(a,b,quiet){if(a===b||!F(a)||!F(b)||dip(a,b)==='war')return;const k=key2(a,b);if(S.ov[a]===b){delete S.ov[a]}if(S.ov[b]===a){delete S.ov[b]}S.dip[k]='war';S.wt[k]=S.turn;delete S.tr[k];addRel(a,b,-45);UI.log(`${thef(a,1)} ${vb(a,'declare')} war on ${thef(b)}`,null,[a,b],1);if(b===S.player&&!quiet){news(`${fname(a)} has declared war on us.`,1);S.say=(S.say||[]).concat([[sayLead(a),warLine(a,b)]])}
 const join=(x,y)=>{if(x!==y&&F(x)&&alive(x)&&dip(x,y)!=='war'&&!friendly(x,y)){S.dip[key2(x,y)]='war';S.wt[key2(x,y)]=S.turn;addRel(x,y,-25);if(x===S.player||y===S.player)news((t=>t[0].toUpperCase()+t.slice(1))(`${thef(x)} ${x===S.player?'must join the war against':'joins the war against'} ${thef(y)}.`),1);if(S.ov.OTT==='OSM'){if(x==='OSM')join('OTT',y);if(x==='OTT')join('OSM',y)}}};
 const goes=v=>obK(v)>0||rnd()<.35;for(const v of vassals(a))if(v!==b&&goes(v))join(v,b);for(const v of vassals(b))if(v!==a&&goes(v))join(v,a);if(S.ov[b]&&S.ov[b]!==a&&!isOath(b))join(S.ov[b],a);if(S.ov[a]&&S.ov[a]!==b&&S.ov[a]!==S.player&&!isOath(a))join(S.ov[a],b);
 // an ally by oath and his caliph each decide for themselves
 for(const[l,e]of[[a,b],[b,a]]){for(const v of oathers(l))if(v!==e&&v!==S.player&&RELAT(v,l)>=OATHW&&neigh(v).includes(e)&&rnd()<.5)join(v,e);if(isOath(l)&&S.ov[l]!==e&&alive(S.ov[l])&&dip(S.ov[l],e)!=='war'){if(S.ov[l]===S.player)news(`${thef(l,1)} ${vb(l,'')?'is':'are'} at war with ${thef(e)}. The oath does not bind you to help, but you may.`,1);else if(RELAT(l,S.ov[l])>=OATHW&&neigh(S.ov[l]).includes(e)&&rnd()<.3)join(S.ov[l],e)}}
 for(const g in S.facs)if(g!==a&&g!==b&&g!=='REB'&&dip(g,b)==='ally'&&g!==S.player&&rnd()<.5&&!friendly(g,a))join(g,a)}
const WARL={C:{M:['For the faith and the crown, your harbors will be ours before the year turns, Moor.','We come with ships, guns and the blessing of Rome. Open your gates, Mahometans.'],C:['You have mistaken our patience for fear.','The crown has claims, and now it has an army beside them.']},M:{C:['You Franks built your towers on our shore. We are coming to see how well.','God has made war on the Franks a duty, and we intend to perform it.'],M:['There cannot be two sultans under one sky.','The jurists have spoken against you. I bring their ruling with cavalry.']},G:{C:['You came from the sea. Go back into it.'],M:['These valleys were ours before your prayers.']}};
const PLEA={peace:['Enough men have died between us. My envoys carry terms.','This war feeds our enemies more than either of us. Let it end.'],ally:['We have the same enemies. Let us have the same friends.','Alone we are two targets. Together we are a wall.']},LOSS=['You hold my city. You do not hold my people.','Enjoy its walls. I know every weak stone in them.','So it has come to this. The war is not over.'];
const warLine=(a,b)=>pick((WARL[FAC[a].r][FAC[b].r]||WARL.M.M));
function setPeace(a,b){const k=key2(a,b);if(S.dip[k]!=='war')return;S.dip[k]='truce';S.wt[k]=S.turn+48;addRel(a,b,18);for(const[x,y]of[[a,b],[b,a]])if(x==='OTT'&&S.ov.OTT==='OSM'&&dip('OSM',y)==='war')setPeace('OSM',y);UI.log(`${fname(a,1)} and ${fname(b,1)} make peace`,null,[a,b],1);eject(a,b);eject(b,a);for(const v of vassals(a))if(dip(v,b)==='war'){S.dip[key2(v,b)]='truce';S.wt[key2(v,b)]=S.turn+48}for(const v of vassals(b))if(dip(v,a)==='war'){S.dip[key2(v,a)]='truce';S.wt[key2(v,a)]=S.turn+48}}
function eject(f,g){}// armies may walk home
function peaceScore(a,b){// how much b wants peace with a (>0 accepts)
 const k=key2(a,b),t=S.turn-(S.wt[k]||0);const rv=RIVALS[S.date].find(q=>key2(q[0],q[1])===k);if(rv&&S.turn<rv[2]*6&&cities(b).length>6)return-99;const r=might(a)/might(b);const lost=S.cities.filter(c=>c.orig===b&&c.own===a).length,won=S.cities.filter(c=>c.orig===a&&c.own===b).length;return(r-1)*28+t*.6+lost*7-won*3+RELAT(a,b)*.12+(enemies(b).length-1)*9-14+(F(a).tech.envoys?8:0)}
const goldFor=(a,b)=>Math.max(0,Math.round(-peaceScore(a,b)*14/10)*10);
function vassalScore(a,b){return (S.home&&S.home[b]?-200:0)+might(a)/might(b)*13-46+RELAT(a,b)*.35-cities(b).length*3+(S.ov[b]?-90:0)+F(a).baraka*.12+(dip(a,b)==='war'?14:0)+(FAC[a].r!==FAC[b].r?-14:0)+(FAC[a].r==='M'?[0,0,0,2,5,12][rankOfT(a)]-[0,0,0,8,22,60][rankOfT(b)]:0)}
function allyScore(a,b){let v=RELAT(a,b)-38+(F(a).tech.envoys?8:0);for(const e of enemies(a))if(dip(b,e)==='war'||RELAT(b,e)<-40)v+=14;if(FAC[a].r!==FAC[b].r)v-=15;if(enemies(a).length&&v<30)v-=8;return v}
function onCapture(c,f,old,u){sudCap(c,f);if(FAC[f].cult!=='ib')delete c.foot;if(c.grp){const m=S.cities.find(q=>q.id===c.grp);if(f===S.player)news(m.own===f?`${c.n} has fallen too. ${m.n.split(',')[0]} is wholly ours.`:`${c.n} is ours. The older city still holds out.`);UI.dirty();return}if(f===S.player&&FAC[old]&&FAC[old].cap===c.id&&old!=='REB'&&FAC[old].r!=='G')(S.say=S.say||[]).push([sayLead(old),pick(LOSS)]);c.occ=c.orig===f?0:24;c.un=c.orig===f?25:clamp(45+(c.fa!==FAC[f].r?15:0),0,90);c.q=null;c.gq=null;c.cv=0;const p=F(f),o=F(old);if(c.orig===old&&old!=='REB'&&f!=='REB'){}const loot=25*c.tier;p.gold+=loot;o.gold=Math.max(0,o.gold-loot);o.auth=clamp(o.auth-3*c.tier,0,100);p.auth=clamp(p.auth+2,0,100);if(FAC[f].r!==FAC[old].r)p.baraka=clamp(p.baraka+4*c.tier,0,100);
 if(f===S.player){S.glory+=6*c.tier;const nj=c.id==='fez'&&S.cities.find(q=>q.id==='fasjadid'&&q.own!==f);news(nj?`Fas al-Bali is ours, with ${loot} gold in spoils. Fas al-Jadid still holds out.`:`${c.n} is ours. ${loot} gold in spoils.`)}if(old===S.player)news(`${c.n} has fallen to ${thef(f)}.`,1);if(f!=='REB'&&S.turn-(c.capT||-99)<0)c.capT=S.turn;chkDead(old,f);UI.dirty()}
function chkDead(f,by){if(f==='REB'||cities(f).length||f!==S.player&&S.home&&S.home[f]||k3exile(f))return;for(const q of S.cities)if(q.grp&&q.own===f)q.own=S.cities.find(m=>m.id===q.grp).own;for(const u of armies(f))kill(u);F(f).alive=0;delete S.ov[f];for(const v in S.ov)if(S.ov[v]===f)delete S.ov[v];UI.log(`${thef(f,1)} ${vb(f,'')?'is':'are'} no more`,null,[f],1);if(by===S.player){S.glory+=30;news(`${thef(f,1)} ${vb(f,'')?'is':'are'} no more. +30 glory`,1)}if(f===S.player){S.done={lose:1};UI.done&&UI.done()}}
// ---- generals ----
const leadOf=(f,y)=>S&&S.lead&&S.lead[f]||(LEAD[DATES.findIndex(d=>d.y===y)]||{})[f]||Object.keys(GEN).find(k=>GEN[k].f[0]===f&&GEN[k].y0<=y&&GEN[k].y1>=y)||pool(f)[0];
function pool(f){const y=S.year||yr();const used=new Set(S.units.map(u=>u.g).filter(Boolean));const out=[];for(const k in GEN){const g=GEN[k];const only=S.date!=null&&ONLYF[S.date][k];if((only?only===f:g.f.includes(f))&&g.y0<=y&&g.y1>=y&&!used.has(k)&&!(S.gd[k]>S.turn)&&!(f==='OSM'&&S.kind!=='o4'&&COURT91.has(k)))out.push(k)}
 const ld=S.date!=null&&(S.lead&&S.lead[f]||LEAD[S.date][f]);if(ld&&out.includes(ld)){out.splice(out.indexOf(ld),1);out.unshift(ld)}
 const nn=out.length;for(let j=0;j<3;j++){const k=`cap_${f}_${j}`;if(!S.xg[k]){const cu=FAC[f].cult,n=capPool[cu]||capPool.ma,sk=Object.keys(SK),h=(f.charCodeAt(0)*7+f.charCodeAt(1)*3+j*5);const st=[0,0,0,0,0].map((_,i)=>1+((h>>i)+i*j)%2);st[j===0?0:j===1?1:h%2?2:4]+=1;S.xg[k]={k,n:n[j%n.length],cu,f:[f],st,sk:sk[(h*3+j)%8],note:'A captain without a name. The sources name nobody else for this realm in these years, so he carries only his office',cap:1}}if(nn<6&&!used.has(k)&&!(S.gd[k]>S.turn))out.push(k)}
 for(const k of trbMen(f))if(!used.has(k)&&!(S.gd[k]>S.turn)&&!out.includes(k))out.push(k);return out}
const gcost=g=>Math.round(40+G(g).st.reduce((a,b)=>a+b)*14);
function autoGen(f,n){const p=pool(f).filter(k=>GEN[k]||/^(shk|cap)_/.test(k));const us=armies(f).filter(u=>!u.g).sort((a,b)=>UT[b.t].a*b.hp-UT[a.t].a*a.hp);for(const k of p.slice(0,n)){const st=G(k).st;let b=null,bs=-1;for(const u of us)if(!u.g){const s=st[CATI[UT[u.t].cat]]*10+UT[u.t].a*.2;if(s>bs){bs=s;b=u}}if(b)b.g=k}}
// ---- the computer's court ----
const sayLead=f=>armies(f).filter(u=>u.g&&!u.g.startsWith('cap')).map(u=>u.g).sort((a,b)=>G(b).st.reduce((x,y)=>x+y)-G(a).st.reduce((x,y)=>x+y))[0]||leadOf(f,S.y0);
// powers whose homeland is off the map send their armies by sea
// fleets from beyond the map. Constantinople's sail for, and serve, the Regency of Algiers
function expedition(f){if(f==='GRA'||f==='MUT'||S.date===3&&f==='POR'&&S.turn<40&&!k3dead())return;const p=F(f),o4=f==='OSM'&&cities('OSM').length>0,os=f==='OSM'&&!o4,to=os?'OTT':f;if(os&&(!F('OTT')||S.ov.OTT!=='OSM'||cities('OTT').length>12||S.player==='OTT'&&rnd()<.5))return;const en=enemies(f).filter(e=>S.cities.some(c=>c.own===e&&c.port));if(!en.length||p.gold<240||(S.ext['ex'+f]||-99)>S.turn-26||armies(to).length>9+cities(to).length*1.2)return;const at=o4?pick([[10.7,36.95],[13.25,33.15]]):os?[3.4,36.98]:f==='POR'?[-9.4,35.9]:pick([[-2.6,36.0],[-7.2,35.95]]);let n=0;F(to).alive=1;for(const t of os||o4?['gall','elite','elite','arq','fgun']:['carav','spear','arq','hcav','fgun']){if(t==='arq'&&S.date===0)continue;const h=M.place(at[0],at[1],{sea:1,no:i=>OCC[i]||M.riv[i]===2});if(h>=0){mk(to,t,h,os||o4?{as:'OSM'}:{});n++}}if(n){p.gold-=200;S.ext['ex'+f]=S.turn;autoGen(to,1);if(en.includes(S.player)||S.player===to)news(`A fleet from ${os||o4?'Constantinople':f==='POR'?'Lisbon':'Seville'} is at sea${S.player===to?', and its captains are yours to command':''}.`,1)}}
// the empire joins the board when its Regency is founded
function addOsm(){if(F('OSM'))return;S.home.OSM=260;S.facs.OSM={...JSON.parse(JSON.stringify(F(S.player))),gold:300,arms:60,tech:{},won:{},wfx:{},res:null,alive:1,cd:{},mul:1};S.order.push('OSM');for(const g in S.facs)if(g!=='OSM'&&g!=='REB')addRel('OSM',g,FAC[g].r==='M'?10:-40)}
// what the sultan can be asked for
const PORTE={
jan:{n:'Ask for janissaries',d:'200 gold. Two units of janissaries and a field gun land at your best city. Needs warm relations. Once in four years',g:200,cd:48,ok:f=>FAC[f].r==='M'&&RELAT(f,'OSM')>25,no:f=>FAC[f].r!=='M'?'The sultan does not arm the enemies of his faith':'',run:f=>{const c=cities(f).sort((a,b)=>b.lv-a.lv)[0];for(const t of['janm','janm','darb']){const h=spawnHex(c,t);if(h>=0)mk(f,t,h)}addRel(f,'OSM',-10)}},
foun:{n:'Hire Turkish gun founders',d:'90 gold for 45 arms. Once in two years',g:90,cd:24,ok:f=>FAC[f].r==='M'&&RELAT(f,'OSM')>-5,run:f=>{F(f).arms+=45}},
hold:{n:'Ask him to hold Algiers back',d:'120 gold. Ends any war with the Regency and binds it to a truce for five years. Needs neutral relations',g:120,cd:60,ok:f=>!!F('OTT')&&S.ov.OTT==='OSM'&&f!=='OTT'&&S.ov.OTT!==f&&RELAT(f,'OSM')>-15,run:f=>{setPeace(f,'OTT');const k=key2(f,'OTT');if(S.dip[k]!=='ally'){S.dip[k]='truce';S.wt[k]=S.turn+60}addRel(f,'OTT',8)}},
swear:{n:'Name him in coin and Friday prayer',d:'You become his vassal beside Algiers: a fifth of city income as tribute, +40 relations, −12 authority, and Algiers and his fleet join your wars when you are attacked',g:0,cd:0,ok:f=>FAC[f].r==='M'&&!S.ov[f]&&RELAT(f,'OSM')>-10,run:f=>{S.ov[f]='OSM';addRel(f,'OSM',40);F(f).auth=clamp(F(f).auth-12,0,100);if(F('OTT')&&dip(f,'OTT')==='war')setPeace(f,'OTT')}}};
const porteOk=(f,k)=>{const a=PORTE[k];return dip(f,'OSM')!=='war'&&F(f).gold>=a.g&&(S.ext['pt'+k]||-99)+a.cd<=S.turn&&a.ok(f)&&(k==='swear'||cities(f).length>0)};
function porte(f,k){if(!porteOk(f,k))return false;F(f).gold-=PORTE[k].g;S.ext['pt'+k]=S.turn;PORTE[k].run(f);return true}
function aiRealm(f){const p=F(f),cs=cities(f);if(S.home&&S.home[f]&&rnd()<.15)expedition(f);if(!cs.length)return;const en=enemies(f),me=S.player;
 const cap=Math.ceil((3+cs.reduce((s,c)=>s+c.lv*cW(c),0)*.2)*(en.length?1.35:.95));const n=armies(f).reduce((a,u)=>a+parts(u).length,0);p.garr=new Set();const y=income(f);
 const thr=c=>S.units.some(u=>atWar(u.f,f)&&M.dist(u.i,c.i)<12*(M.d.mz||1));
 for(const u of armies(f)){const c=CAT[u.i];if(c&&c.own===f&&!isNav(u)&&(c.tier>2||thr(c)||c.occ>0))p.garr.add(u.id)}
 if(p.gold>650&&rnd()<.12){const g=cs.filter(c=>canGrow(c)&&!c.occ).sort((a,b)=>b.lv-a.lv)[0];if(g&&p.gold>growCost(g)+300)grow(g)}let k=0;while(n+k<cap&&k<(en.length?2:1)&&p.gold>90&&(y.net-k*4>-12||p.gold>400)){const near=cs.filter(c=>!c.rec).sort((a,b)=>(thr(b)?10:0)+b.tier-(thr(a)?10:0)-a.tier)[0];if(!near)break;const o=canRecruit(near).filter(t=>{const[g,a]=unitCost(t,f);return g<=p.gold&&a<=p.arms});if(!o.length)break;const wt=t=>['sap','scout','eng','boat'].includes(UT[t].ro)?.12:UT[t].cat==='nav'?((near.port||near.rp)&&armies(f).filter(isNav).length<(cs.some(c=>c.port)?2:1)+cs.filter(c=>c.port).length*.5+cs.filter(c=>c.rp&&!c.mn).length*.12?.8:0):UT[t].ro==='levy'?.3:UT[t].cat==='art'?(armies(f).filter(u=>UT[u.t].cat==='art').length*4<n?1.4:.2):1+UT[t].a/50;let tot=o.reduce((s,t)=>s+wt(t),0)*rnd(),t=o[0];for(const x of o){tot-=wt(x);if(tot<=0){t=x;break}}if(!recruit(near,t))break;k++}
 for(const u of armies(f)){if(rnd()<.06){const n=refits(u)[0];if(n&&p.gold>refitCost(u,n)[0]+150)refit(u,n.id)}}
 if(p.gold>(en.length?210:130)&&rnd()<.2){const c=pick(cs);const o=Object.keys(BD).filter(b=>canBuild(c,b)&&buildCost(c,b)[0]<p.gold*.75);if(o.length)build(c,pick(o))}
 if(p.gold>650)for(const w in WON)if(wonderOk(f,w)&&rnd()<.04)buildWonder(f,w);
 if(!p.res){const o=Object.keys(TE).filter(x=>techOk(f,x));if(o.length)p.res=pick(o)}
 if(S.turn%7===0)autoGen(f,1);
 p.tax=p.gold<60?2:p.auth<40?0:1;
 // diplomacy
 const near=neigh(f);
 for(const g of en){if(g===me)continue;if(f<g&&peaceScore(f,g)>0&&peaceScore(g,f)>-6&&rnd()<.12||(S.turn-(S.wt[key2(f,g)]||0)>54&&rnd()<.06&&peaceScore(g,f)>-90))aiPeace(f,g)}
 if(en.includes(me))aiTermsTo(f);
 if(en.includes(me)&&!S.ext['po'+f]&&peaceScore(me,f)>12&&rnd()<.15){S.ext['po'+f]=S.turn;S.pend=S.pend||[];S.pend.push({k:'peace',f,g:clamp(Math.round((might(me)/might(f)-1)*8)*10,0,250)})}else if(S.ext['po'+f]&&S.turn-S.ext['po'+f]>18)delete S.ext['po'+f];
 if(!en.length&&S.turn>9&&(!S.ov[f]||f==='OTT'||isOath(f))){for(const g of near){if(g===f||friendly(f,g)||g==='OSM'||f==='OSM'&&!['SHB','FZN','GHD','NFS','TUN'].includes(g)||f==='OTT'&&S.ov[g]==='OSM'||dip(f,g)!=='peace'&&dip(f,g)!=='ally')continue;if(S.ov[g]&&(S.ov[g]===f||dip(f,S.ov[g])==='truce'))continue;const target=S.ov[g]&&!isOath(g)?might(g)+might(S.ov[g])*.7:might(g);const r=might(f)/target,rel=RELAT(f,g);const inv=S.cities.some(c=>c.orig===f&&c.own===g)?16:0,cb0=listCB(f,g)[0];const w=-rel+inv+(cb0?cb0.k==='recover'||cb0.k==='jihad'||cb0.k==='bull'?14:9:0)+Math.min(1,r-1)*16+(g===me?S.diff*5-3:0)-44;if(w>0&&r>.95&&rnd()<Math.min(.026,w/1500)){const q=cb0;if(!q&&rnd()<.8)continue;if(FAC[f].r==='M'&&sacred()&&(!q||!['recover','ally'].includes(q.k))&&rnd()<.85)continue;declare(f,g,q);break}}}
 if(f==='OTT'&&S.ov.OTT==='OSM'&&!S.naf&&rnd()<.025){const v=near.find(g=>g!==me&&g!=='PRE'&&!S.ov[g]&&FAC[g].r==='M'&&!vassals(g).length&&dip(f,g)!=='war'&&cities(g).length<9&&(might(f)+60)/might(g)*13-34+RELAT(f,g)*.35>0);if(v){S.ov[v]='OTT';addRel(v,'OTT',30);UI.log(`${fname(v)} accept the suzerainty of Algiers`,null,[v,f],1);news(`${fname(v)} now ${fname(v).endsWith('s')?'pay':'pays'} homage to the Regency of Algiers.`,1)}}
 if(f!=='OTT'&&!isOath(f)&&S.ov[f]&&RELAT(f,S.ov[f])<-25&&might(f)>might(S.ov[f])*.55&&rnd()<.03){const o=S.ov[f];delete S.ov[f];if(o===me)news(`${fname(f)} throws off our overlordship.`,1);setWar(f,o)}
 for(const g of near)if(rnd()<.025)addRel(f,g,FAC[f].r===FAC[g].r?(rnd()<.5?2:-2):-2);
 if(near.includes(me)&&!en.includes(me)&&RELAT(f,me)>42&&dip(f,me)==='peace'&&!S.ov[f]&&S.ov[me]!==f&&rnd()<.012){S.pend=S.pend||[];S.pend.push({k:'ally',f})}}
function neigh(f){const o=new Set(),cs=cities(f),nv=cs.some(c=>c.port&&c.tier>1)&&['ib','ot'].includes(FAC[f].cult);for(const c of cs)for(const d of S.cities)if(d.own!==f&&d.own!=='REB'&&!d.raid&&M.dist(c.i,d.i)<=(nv&&c.port&&d.port?70:46)*(M.d.mz||1))o.add(d.own);return[...o]}
// ---- season change ----
function newSeason(){S.turn++;S.year=yr();S.winter=isWinter(S.turn);for(const k in S.dip)if(S.dip[k]==='truce'&&S.turn>S.wt[k])delete S.dip[k];
 for(const k in S.rel){const a=k.slice(0,3),b=k.slice(3);if((S.ov[a]===b||S.ov[b]===a)&&!isOath(a)&&!isOath(b))S.rel[k]=clamp(S.rel[k]+(S.rel[k]<30&&S.turn%5===0?1:0),-100,100);else if(S.turn%14===0&&dip(a,b)!=='war')S.rel[k]+=S.rel[k]>12?-1:S.rel[k]<-22?1:0}
 month16();for(const u of S.units.filter(u=>u.f==='REB'&&!u.rv)){if(rnd()<.03)kill(u)}
 checkGoals();if(S.turn>S.max&&!S.ended){S.ended=1;S.done={end:1};UI.done&&UI.done()}}
// ---- objectives of glory ----
const own=(f,...c)=>c.every(i=>{const x=S.cities.filter(q=>q.id===i||q.grp===i);return x.length&&x.every(x=>x.own===f||S.ov[x.own]===f&&!isOath(x.own))});
const GT={tie:(f,a)=>S.ov[a[0]]===f&&obOf(a[0])>=a[1],k3:(f,a)=>!!S.k3&&S.k3.out===a,own:(f,a)=>own(f,...a),count:(f,a)=>cities(f).length>=a,gone:(f,a)=>!alive(a),won:(f,a)=>!!F(f).won[a],gold:(f,a)=>F(f).gold>=a,vas:(f,a)=>vassals(f).length>=a,bar:(f,a)=>F(f).baraka>=a,tech:(f,a)=>Object.keys(F(f).tech).length>=a,keep:(f,a)=>S.turn>=a[0]*6&&own(f,...a.slice(1)),free:(f,a)=>(!S.ov[f]||isOath(f))&&S.turn>=a*6};
const GO=(n,k,a,p)=>({n,k,a,p,done:0});
function makeGoals(d,f){if(!F(f)||!cities(f).length)return[];const L={
WAT:[GO('Restore the capital: rule Fez and Meknes','own',['fez','meknes'],60),GO('Drive the crosses from the strait: Asilah, Tangier, Ceuta','own',['asilah','tangier','ceuta'],110),GO('Reunite the two capitals: Fez and Marrakesh','own',['fez','marrakesh'],100),GO('Lords of the far west: rule 30 cities','count',30,120),GO('Build the pavilions in the courtyard of the Qarawiyin','won','karaouine',70)],
ARJ:[GO('One house, one emir: Taroudant and Agadir','own',['taroudant','agadir'],110),GO('Clear Dukkala: Safi, Azammur, Mazagan','own',['safi','azammur','mazagan'],110),GO('The border of 1527 is a line on paper: take Tafza','own',['tafza'],60),GO('Enter Fez','own',['fez'],120),GO('Ibn Yusuf made new','won','benyoussef',70)],
SAB:[GO('Finish it: take Marrakesh','own',['marrakesh'],90),GO('One kingdom again: Taroudant, Sijilmasa, Safi','own',['taroudant','sijilmasa','safi'],110),GO('Your own master: free of the sultan’s name after 8 years','free',16,80),GO('The last Portuguese towns: Mazagan, Tangier, Ceuta','own',['mazagan','tangier','ceuta'],130),GO('A treasury of 2,000 gold','gold',2000,70)],
MUT:[GO('Back to Fez','own',['fez'],120),GO('The north: Tetouan, Ksar el-Kebir, Taza','own',['tetouan','ksar','taza'],100),GO('Hold Marrakesh for 8 years','keep',[16,'marrakesh'],80),GO('Piety of 70, whatever they say of you','bar',70,70),GO('Rule 40 cities','count',40,100)],
SAA:[GO('The red city: Marrakesh','own',['marrakesh'],50),GO('End the forts: Agadir, Safi, Azammur, Mazagan','own',['agadir','safi','azammur','mazagan'],110),GO('Enter Fez','own',['fez'],80),GO('The gold road: Taghaza, Timbuktu and Gao','own',['taghaza','timbuktu','gao'],160),GO('Raise Al-Badi, the Incomparable','won','badi',110),GO('A treasury of 2,500 gold','gold',2500,70)],
POR:[GO('The kingdom of the Algarves beyond the sea: Asilah, Tangier, Ceuta','own',['asilah','tangier','ceuta'],70),GO('Masters of the Atlantic coast: Safi, Azammur, Mazagan, Agadir','own',['safi','azammur','mazagan','agadir'],110),GO('Sebastian’s dream: take Fez','own',['fez'],150),GO('Finish the Jerónimos','won','jeronimos',90),GO('Two Moroccan vassals','vas',2,70)],
CAS:[GO('Finish the Reconquista: Granada, Málaga, Almería','own',['granada','malaga','almeria'],90),GO('Presidios: Melilla, Badis, Oran','own',['melilla','badis','oran'],90),GO('The Fortunate Isles','own',['laspalmas','tenerife','lanzarote'],60),GO('Clear the corsairs: take Algiers','own',['algiers'],120),GO('Master of Iberia: hold Lisbon','own',['lisbon'],140)],
GRA:[GO('Outlast the prophecy: hold Granada past 1492','keep',[43,'granada'],150),GO('Retake Cordoba','own',['cordoba'],110),GO('Retake Seville','own',['sevilla'],140),GO('Restore the Alhambra','won','alhambra',70),GO('Piety of 80','bar',80,50)],
OTT:[GO('Tlemcen for the Porte','own',['tlemcen','oujda'],60),GO('Throw Spain out of Oran and Melilla','own',['oran','melilla'],100),GO('The Friday prayer in Fez, in the sultan’s name','own',['fez'],130),GO('Arsenal of Algiers','won','penon',70),GO('The Porte’s peace: three vassals','vas',3,100)],
SON:[GO('Masters of the salt: Taghaza and Walata','own',['taghaza','walata'],60),GO('Hold the Niger bend for 20 years','keep',[40,'gao','timbuktu'],100),GO('The library of Sankoré','won','sankore',80),GO('Break the Tuareg of the north','gone','TUA',80),GO('A foothold in the north: Tagmadart or beyond','own',['tagmadert'],120)],
ZAY:[GO('Clear the coast: Oran and Mostaganem','own',['oran','mostaganem'],80),GO('Bow to no one: free of any overlord after 15 years','free',30,80),GO('Take Fez, as your ancestors swore','own',['fez'],130),GO('Restore the Great Mosque','won','mansourah',70),GO('Hold Algiers','own',['algiers'],90)],
TET:[GO('Hold Tetouan for 15 years','keep',[30,'tetouan'],70),GO('Queen of the strait: Ceuta and Tangier','own',['ceuta','tangier'],130),GO('A treasury of 1,200 gold','gold',1200,60),GO('Bow to no one after 12 years','free',24,60),GO('The whole Rif coast: Badis and Melilla','own',['badis','melilla'],130)],
HIN:[GO('Keep Marrakesh for 15 years','keep',[30,'marrakesh'],80),GO('The southern road: Taroudant and Tagmadart','own',['taroudant','tagmadert'],90),GO('Safi and Azammur','own',['safi','azammur'],90),GO('A Masmuda sultan in Fez','own',['fez'],140),GO('Rule 14 cities','count',14,80)],
IDR:[GO('Survive: hold Fez for 10 years','keep',[20,'fez'],90),GO('End the Wattasid claim','gone','WAT',110),GO('Piety of 80','bar',80,60),GO('Two emirates swear to the sharif','vas',2,90),GO('Pavilions of the Qarawiyin','won','karaouine',70)],
GUA:[GO('Hold Gran Canaria for 13 years','keep',[26,'laspalmas'],140),GO('Every island free: take Lanzarote','own',['lanzarote'],90),GO('Learn 3 crafts','tech',3,60),GO('Bow to no one after 20 years','free',40,80)]};
 if(d===4&&f==='SAA')L.SAA=[GO('The bend of the Niger: Timbuktu and Gao','own',['timbuktu','gao'],110),GO('Break the house of the Askias','gone','SON',100),GO('Raise Al-Badi, the Incomparable','won','badi',90),GO('The last Christian towns: Mazagan, Tangier, Ceuta, Melilla','own',['mazagan','tangier','ceuta','melilla'],140),GO('A treasury of 3,500 gold','gold',3500,80)];if(d===1&&f==='SAA')L.SAA.unshift(GO('A harbor of our own: Agadir','own',['agadir'],70));
 if(d===4&&(GOAL91(f)||GOAL91B(f)))L[f]=GOAL91(f)||GOAL91B(f);const on=c=>S.cities.some(x=>x.id===c);if(L[f])return L[f].filter(q=>!GT[q.k](f,q.a)||['gold','bar','count','free'].includes(q.k)).filter(q=>q.k==='own'?q.a.every(on):q.k==='keep'?q.a.slice(1).every(on):q.k==='won'?on(WON[q.a].c):q.k==='gone'?!!F(q.a):q.k==='tie'?!!F(q.a[0]):true);
 const cap=FAC[f].cap,cs=cities(f),c0=S.cities.find(c=>c.id===cap)||cs[0];const nv=S.cities.filter(c=>c.own!==f&&!c.raid&&S.ov[c.own]!==f),nb=(nv.length>1?nv:S.cities.filter(c=>c.own!==f)).sort((a,b)=>M.dist(a.i,c0.i)-M.dist(b.i,c0.i));const big=nb.find(c=>c.tier>=3)||nb[4];
 return[GO(`Hold ${c0.n} for 15 years`,'keep',[30,c0.id],80),GO(`Take ${nb[0].n} and ${nb[1].n}`,'own',[nb[0].id,nb[1].id],80),GO(`Seize ${big.n}`,'own',[big.id],120),GO(`Rule ${cs.length+5} cities`,'count',cs.length+5,90),GO('Bow to no one after 12 years','free',24,60),GO('Piety of 75','bar',75,50)]}
function checkGoals(){for(const q of S.goals)if(!q.done&&GT[q.k](S.player,q.a)){q.done=S.turn;S.glory+=q.p;news(`Objective of glory achieved: ${q.n}. +${q.p} glory`,1)}
 const n=S.goals.filter(q=>q.done).length;if(n>=3&&!S.tri){S.tri=1;S.done={win:1};UI.done&&UI.done()}}
const RANK=[[0,'Forgotten'],[60,'Remembered locally'],[150,'Respected'],[280,'Renowned'],[420,'Glorious'],[600,'Golden Age']];
const rankOf=g=>RANK.filter(r=>g>=r[0]).pop()[1];
function news(t,big){S.news.push({t,big:big?1:0,y:fullYear()});UI.news&&UI.news()}
// ---- court actions ----
const isC=()=>FAC[S.player].r==='C';
const ACT={
zaw:{n:()=>isC()?'Endow the monasteries':'Patronize the zawiyas',g:80,cd:18,d:'+10 piety, less unrest everywhere',f:p=>{p.baraka+=10;for(const c of cities(S.player))if(c.fa===FAC[S.player].r)c.un-=10}},
feast:{n:()=>isC()?'Hold a royal festival':'Celebrate the Mawlid in state',g:110,cd:24,d:'+8 authority, −12 unrest, friends remember it',f:p=>{p.auth+=8;for(const c of cities(S.player))c.un-=12;for(const g of neigh(S.player))if(FAC[g].r===FAC[S.player].r)addRel(S.player,g,5)}},
jihad:{n:()=>isC()?'Seek a crusading bull':'Proclaim the jihad',b:25,cd:48,d:()=>isC()?'A year of +20% attack against rulers of another faith. Two levies answer':'The word means struggle, and here it is the struggle in arms. A year of +20% attack against rulers of another faith. Two levies answer',f:p=>{p.jihad=12;let n=0;for(const c of cities(S.player)){const h=spawnHex(c,'levy');if(h>=0&&n<2){mk(S.player,n?'ljin':'levy',h);n++}}for(const g in S.facs)if(g!=='REB'&&g!==S.player)addRel(S.player,g,FAC[g].r===FAC[S.player].r?4:-12)}},
harka:{n:()=>isC()?'Royal progress':'Lead a harka through the provinces',gr:60,cd:24,d:'+10 authority, −15 unrest, +60 gold in arrears',f:p=>{p.auth+=10;p.gold+=60;for(const c of cities(S.player))c.un-=15}},
iqta:{n:()=>isC()?'Grant lands to the orders':'Grant lands to the tribes',a:8,cd:30,d:'Costs 8 authority. Two veteran horse join you',f:p=>{let n=0;for(const c of cities(S.player).sort((a,b)=>b.tier-a.tier)){const h=spawnHex(c,'ljin');if(h>=0&&n<2){mk(S.player,'ljin',h,{lv:1});n++}}}},
debase:{n:()=>'Debase the coinage',g:-220,cd:48,d:'+220 gold now, +14 unrest, −6 authority',f:p=>{p.auth-=6;for(const c of cities(S.player))c.un+=14}},
schol:{n:()=>'Invite scholars and poets',g:120,cd:24,d:'+30 learning, +5 glory',f:p=>{p.learn+=30;S.glory+=5}},
guns:{n:()=>'Buy arms from foreign merchants',g:140,cd:18,d:'+45 arms, no questions asked',f:p=>{p.arms+=45}},
relief:{n:()=>'Open the granaries to the poor',gr:90,cd:18,d:'+8 piety, −14 unrest',f:p=>{p.baraka+=8;for(const c of cities(S.player))c.un-=14}}};
function actOk(k){const a=ACT[k],p=F(S.player);return!(p.cd[k]>0)&&p.gold>=(a.g>0?a.g:0)&&p.grain>=(a.gr||0)&&p.baraka>=(a.b||0)&&p.auth>=(a.a||0)+5}
function act(k){const a=ACT[k],p=F(S.player);if(!actOk(k))return;p.gold-=a.g||0;p.grain-=a.gr||0;p.baraka-=a.b||0;p.auth-=a.a||0;a.f(p);p.baraka=clamp(p.baraka,0,100);p.auth=clamp(p.auth,0,100);for(const c of cities(S.player))c.un=clamp(c.un,0,100);p.cd[k]=a.cd;UI.dirty()}
