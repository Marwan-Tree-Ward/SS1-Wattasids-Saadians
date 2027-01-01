// ---------- The unit system: every unit on the board comes from the four trees in utree.js ----------
// special rules: what the player reads. The engine applies each one by its key.
const TRT={
ambush:['Ambush','+20% attack from hills, mountains or forest'],
banner:['Banner','friendly units beside it attack 8% harder'],
breach:['Wall breaker','far more damage to walls than any other weapon'],
broad:['Broadside','also hits a second enemy next to its target'],
charge:['Charge','+25% attack after covering three hexes in the same turn, except into hills, forest, marsh or walls'],
convoy:['Supply train','units beside it recover a little each turn and lose nothing in the desert'],
deploy:['Slow to set up','cannot move and shoot in the same turn'],
desert:['Desert-born','crosses desert at full speed and loses nothing there'],
dismay:['Dismay','enemies next to it attack 10% weaker'],
drill:['Gun drill','units with firearms beside it hit 10% harder'],
faithwar:['Called by faith','comes only when you are at war with a ruler of another religion'],
firm:['Steadfast','fights as well surrounded as in the open'],
flank:['Flanker','gains twice as much from friends around the enemy'],
frugal:['Cheap to keep','half the upkeep'],
fury:['Fury','losses hardly weaken its attack'],
guard:['Bodyguard','a commander who leads it, and his men, take 25% less damage'],
guide:['Guides','units that start a turn beside it move one hex further'],
hail:['Hail of shot','+30% attack against infantry'],
hedge:['Wall of points','takes 30% less from cavalry and strikes it 35% harder'],
hills:['Hill-born','not slowed or weakened by hills, forest or mountains'],
hitrun:['Hit and ride','keeps half of its remaining moves after an attack'],
holy:['Jihad','+15% attack against another religion'],cross:['Crusade','+15% attack against another religion'],
laager:['Barricade','units beside it take 15% less from cavalry'],
learn:['Quick to learn','gains experience twice as fast'],
lob:['Over the wall','walls protect its targets only half as well'],
merc:['Hired','costs half again as much to keep, and leaves if your treasury runs dry'],
pierce:['Armor-piercing','ignores half of the target’s defense'],
poison:['Poisoned arrows','the target loses more strength on its next turn'],
police:['Keeps order','calms unrest in the city where it is posted'],
raid:['Raider','brings in gold with each attack, and more for each enemy destroyed'],
ram:['Ram','+25% attack against ships beside it'],
raw:['Untried','weaker once it has lost half its strength'],
sapper:['Sappers','enemy walls beside it crumble at the start of each of your turns'],
shelter:['Shield wall','friendly units beside it take 10% less damage'],
shore:['Shore guns','+40% against units and walls on land'],
sole:['One of a kind','only one can serve at a time'],
storm:['Stormers','+25% against walls and against troops behind them'],
tower:['Over the parapet','units beside it do 25% more damage to walls'],
trample:['Stampede','+40% against infantry, but every attack costs it a fifth of its strength'],
volley:['Steady volleys','answers attacks 30% harder'],
wallguard:['Garrison troops','+25% attack from behind standing walls']};
// troops raised only where there is a castle or a fort. Their pictures are borrowed from the nearest unit already drawn
Object.assign(USRC,{pash:['Wikipedia: Pashalik of Timbuktu','https://en.wikipedia.org/wiki/Pashalik_of_Timbuktu'],meli:['El Gran Capitán, Melilla 1497 (II), on the contract and muster of 1498','https://www.elgrancapitan.org/portal/index.php/articulos3/figuras-historicas/1602-melilla-1497-ii-la-toma-y-el-precio-de-conservarla'],meli2:['El Debate, on the contract of April 1498 for Melilla','https://www.eldebate.com/historia/20261014/melilla-espanola-desde-1497-historia-desmonta-reivindicacion-marruecos_469124.html'],heg:['Klára Hegyi, The Ottoman Military Organization in Hungary','https://ia800606.us.archive.org/8/items/ottoman-military-organization-in-hungary/Hegyi.%20The%20Ottoman%20Military%20Organization%20in%20Hungary.pdf']});
{const F=(cu,o)=>UTREE[cu].push({b:'inf',gp:'Castle and fort garrisons',col:0,mv:3,r:1,ar:4,ev:2,ro:'fort',tr:[],up:null,...o});
F('ma',{id:'kasbg',pic:16,n:'Kasbah guard',y:'from 1471',who:'Every Moroccan ruler',from:'The kasbahs',a:34,d:20,hp:125,g:105,tr:['firm','wallguard'],y0:1471,y1:1650,fx:['*'],s:['leo'],h:'Paid men who lived in the kasbah with the governor, held its gate against enemies and against the town itself.'});
F('ma',{id:'kasbt',b:'art',pic:42,n:'Kasbah gunners',y:'from about 1500',who:'Every Moroccan ruler',from:'The kasbahs of the coast and the capitals',a:37,d:6,hp:85,mv:2,r:3,g:120,ar:8,tr:['wallguard','deploy'],y0:1500,y1:1650,fx:['*'],s:['cook','leo'],h:'Gunners posted on the towers with small cannon and heavy handguns. Leo describes gunners in the castles of mountain lords.'});
F('ma',{id:'arma',cou:'',pic:UTREE.ma.find(u=>u.id==='reneg').pic,n:'Arma garrison',nat:'Al-ruma, “the shooters”',y:'from 1592',who:'The Pashalik of Timbuktu, for the Saadians',from:'Timbuktu, Gao, Jenne',a:41,d:15,hp:116,r:2,g:135,ar:12,ro:'arq',fire:1,tr:['volley','wallguard'],y0:1592,y1:1650,fx:['S'],loc:'sudan',s:['ton','pash'],ev:3,h:'The arquebusiers who stayed. They married on the Niger, kept their guns and their ranks, and within a generation they were choosing the pashas themselves. Their descendants are still called Arma.'});
F('ib',{id:'alcm',cou:'P',pic:79,n:'Castle squires',nat:'Escudeiros',y:'from 1471',who:'Portugal',from:'The castles of the Portuguese towns',a:36,d:20,hp:122,g:115,tr:['firm','wallguard'],y0:1471,y1:1650,fx:['P'],s:['rod'],h:'Squires made up a large part of the Portuguese garrisons, 1,150 of them at Ceuta alone. That a company of them belonged to the castle rather than the town is our assumption.'});
F('ib',{id:'bombn',b:'art',cou:'P',pic:57,n:'Fortress gunners',nat:'Bombardeiros',y:'from 1471',who:'Portugal',from:'The castles of the Portuguese towns',a:38,d:7,hp:86,mv:2,r:3,g:125,ar:8,tr:['wallguard','volley'],y0:1471,y1:1650,fx:['P'],s:['rod','azam'],h:'Gunners carried on the rolls of every Portuguese fortress in Morocco, working light cannon from the towers.'});
F('ib',{id:'alcc',cou:'S',pic:24,n:'Garrison squires',nat:'Escuderos a pie',y:'from 1471',who:'Castile and Spain',from:'Castles and African strongholds',a:37,d:19,hp:120,g:115,tr:['firm','wallguard'],y0:1471,y1:1650,fx:['C'],s:['meli'],h:'Squires who served on foot in the strongholds. The muster of Melilla in 1498 counted 276 of them, beside 77 horsemen, 342 crossbowmen and 170 handgunners.'});
F('ib',{id:'artc',b:'art',cou:'S',pic:62,n:'Fortress artillerymen',nat:'Artilleros',y:'from 1480',who:'Castile and Spain',from:'Castles and African strongholds',a:40,d:6,hp:84,mv:2,r:3,g:135,ar:8,tr:['wallguard','deploy'],y0:1480,y1:1650,fx:['C'],s:['meli2','med'],h:'Gunners left with a few pieces in each captured stronghold. The contract of 1498 for Melilla names them beside the crossbowmen and handgunners.'});
F('ot',{id:'musta',pic:2,n:'Fortress guards',nat:'Mustahfız',y:'from 1471',who:'The Ottoman Empire and Algiers',from:'Fortresses',a:33,d:20,hp:120,g:100,tr:['firm','wallguard'],y0:1471,y1:1650,fx:['OTT','OSM'],s:['heg'],h:'The standing garrison of an Ottoman fortress, paid from land or in cash and bound to its walls.'});
F('ot',{id:'kalet',b:'art',pic:25,n:'Gunners of the fortress',nat:'Kale topçuları',y:'from 1490',who:'The Ottoman Empire and Algiers',from:'Fortresses',a:39,d:6,hp:82,mv:2,r:3,g:130,ar:8,tr:['wallguard','deploy'],y0:1490,y1:1650,fx:['OTT','OSM'],s:['heg'],h:'Local gunners who served the pieces on the walls, separate from the field gunners of Constantinople.'})}
const UT={};
for(const cu in UTREE)for(const u of UTREE[cu])u.par=u.up||null;
for(const cu in UTREE)for(const u of UTREE[cu]){u.cu=cu;u.cat=u.b;u.T={};if(cu==='ib')u.tr=u.tr.map(t=>t==='holy'?'cross':t);for(const t of u.tr)u.T[t]=1;if(u.T.cross)u.T.holy=1;u.up=Math.max(1,Math.round((u.g/25+(u.cat==='cav'?.5:0))*(u.T.frugal?.5:u.T.merc?1.5:1)));u.vis=({inf:3,cav:4,art:2,nav:4}[u.cat])+(u.ro==='scout'?2:0)+(u.T.guide||u.T.hills?1:0);UT[u.id]=u}
// Units known from a single source are raised only where that source places them. mob = once raised they marched with armies, so battles may field them elsewhere
const NIB=[[-5.5,38.6,480],[-1.5,38.4,330],[-16.95,32.72,90]];
const ONLY={spearm:[[-5.2,34.0,70]],mkh:[[-5.2,34.0,75],[-6.15,35.19,40],[-7.99,31.63,70]],harat:[[-6,30.3,430]],biyak:[[-7.99,31.63,70]],squad:[[-7.99,31.63,70],[-4.95,34.06,60]],bombm:[[-4.95,34.06,70],[-7.99,31.63,70]],maym:[[-7.99,31.63,70]],mortar:[[-7.99,31.63,70]],mule:[[-7.99,31.63,70]],esping:[[-6.2,30.3,290]],galley:[[-6.8,34.04,45],[-6.15,35.19,45],[3.05,36.77,90]],brig:[[-.64,35.7,95]],
atir:[...NIB,[-5.81,35.78,30]],tangf:[[-5.81,35.78,30]],halb:[...NIB,[-6.03,35.47,30]],ital:NIB,burg:NIB,swiss:NIB,engl:NIB,lancs:NIB,strad:NIB,herr:NIB,mosq:'port',kingb:NIB,fields:NIB,cart:NIB,carro:NIB,peao:'port',hda:'port',bombp:'port',engen:'port',berco:'port',falcao:'port',camelo:'port',esmer:'port',escu:'port',provm:NIB,
volun:[[3.05,36.77,110]],lagim:[[3.05,36.77,110]],darb:[[3.05,36.77,110]],humb:[[3.05,36.77,110]],frig:[[3.05,36.77,120]],galiot:[[3.05,36.77,90]]};
for(const k in ONLY)if(UT[k]){UT[k].loc=ONLY[k];UT[k].mob=1}
for(const u of UTREE.so)if(!u.loc){u.loc='sudan';u.mob=1}
const ones=u=>u.s.length===1;
// A vassal state far from its patron's country, or a conqueror who has gone to live in the land he took, raises the people of that land.
// Iberian and Turkish powers in the Maghreb gain Maghrebi troops, Moroccan powers on the Niger gain West African ones, and the other way round.
const LOCALS={ma:['foot','lance','ziz','sling','segg','hanch','ruha','wadras','bowm','hahag','hasc','shaw','khlut','maqil','zwawa','anda','fusta'],so:['koyra','arch','spea','shorse','tuareg','cwar','ccarry']};
const zone=i=>{const la=M.lat(M.cy(i)),lo=M.lon(M.cx(i));return la<21.5?'so':la<35.97&&lo>-12.5||la<37.4&&lo>-.9&&lo<11&&la<37.2&&M.ter[i]?'ma':'ib'};
function blend(f){if(S.mode!=='conquest'||!FAC[f])return null;const cu=FAC[f].cult,home=cu==='so'?'so':cu==='ma'||cu==='de'?'ma':cu;if(!['ib','ot','ma','so'].includes(home))return null;const own=S.cities.filter(c=>c.own===f&&!c.bld);if(!own.length)return null;const n={ma:0,so:0,ib:0};let inl=0;for(const c of own){const z=zone(c.i);n[z]++;if(z==='ma'&&!c.port)inl++}
 if(home==='ot')return n.ma>=own.length*.6?'ma':null;
 if(home==='ib')return S.ov[f]&&n.ma>=own.length*.6||n.ma>=8&&inl>=3?'ma':null;
 const o=home==='ma'?'so':'ma';return n[o]>=own.length*.4&&n[o]>=2?o:null}
const localTo=(u,f,i)=>{const b=blend(f);return!!b&&zone(i)===b&&LOCALS[b].includes(u.id)};
// a tribal or royal encampment. It is not a town: tents, families and herds that can be struck, moved and pitched again
UT.douar={id:'douar',cu:'ma',cat:'inf',b:'inf',ro:'camp',n:'Encampment',a:8,d:8,hp:150,mv:3,r:1,vis:4,g:0,ar:0,up:0,T:{},tr:[],fx:[],y0:1471,y1:1650,pic:0};
// battlefield roles: battle plans and events ask for a role, and the roster finds who filled it there and then
const ROLE={levy:'inf',spear:'inf',arq:'inf',elite:'inf',sap:'inf',fort:'inf',ljin:'cav',hcav:'cav',camel:'cav',mgun:'cav',scout:'cav',fgun:'art',bomb:'art',eng:'art',xebec:'nav',carav:'nav',gall:'nav',boat:'nav'};
const FBACK={elite:'spear',spear:'levy',arq:'levy',levy:'spear',hcav:'ljin',camel:'ljin',mgun:'ljin',scout:'ljin',ljin:'hcav',fgun:'bomb',bomb:'fgun',gall:'carav',carav:'xebec',xebec:'carav',boat:'xebec',sap:'levy',eng:'fgun'};
const ucat=t=>UT[t]?UT[t].cat:ROLE[t];
const uname=t=>UT[t].n;
const PROPN=/^(Maqil|Jazula|Ahl|Ziz|Siksawa|Tadla|Hanshisa|Ruha|Wad|High|Haha|Draa|Zwawa|Atlas|Makhzen|Andalusi|Haratin|Sudanese|Christian|Saadian|Biyak|Khlut|Shawiya|Sharaga|Granadan|Badis|Berber|Portuguese|Hermandad|Canary|Castilian|Spanish|Swiss|English|German|Turkish|Songhai|Mandinka|Bamana|Jolof|Serer|Fulani|Mossi|Hausa|Kotoko|Arma|Askia|Tuareg|Mali|Tangier|Stukley|Old|Azabs|Anatolian|Janissar|Horsemen of|Mencey|Mogataces|Timariot|Horon|Farari|Holy|Exiled)/;
const lname=t=>{const n=UT[t].n;if(t==='douar')return'encampment';return PROPN.test(n)&&!/^(Horsemen|Old|Holy|Exiled|Horon|Farari|Janissar|Azabs|Mencey)/.test(n)?n:n[0].toLowerCase()+n.slice(1)};
// who raises what: groups of realms
const GRPF={W:['WAT','IDR','CHE','TET','DEB','BAD','MUY','AZM','GHU','TFZ','SAF'],S:['SAA','ARJ','SAB','PRE','MUT'],P:['POR'],C:['CAS','ARA']};
const EVERY=f=>(FAC[f].cult==='ma'||FAC[f].cult==='de');
const fits=(u,f)=>u.fx.some(x=>x===f||x==='*'&&EVERY(f)||GRPF[x]&&GRPF[x].includes(f));
const yearNow=()=>S.mode==='battle'?parseInt(SCN[S.scid].y):Math.min(1603,S.year||S.y0);
const inYear=(u,y)=>u.y0<=y&&u.y1>=y;
// distance in km between a hex and the home of a tribe
function nearHome(u,i){const l=u.loc;if(!l)return true;const la=M.lat(M.cy(i)),lo=M.lon(M.cx(i));if(l==='africa')return la<35.97&&lo>-12;if(l==='sudan')return la<21.5;const nr=l=>Math.hypot((lo-l[0])*111*Math.cos(la*Math.PI/180),(la-l[1])*111)<=l[2];if(l==='port'){const c=CAT[i];return NIB.some(nr)||!!(c&&(c.port||rootOf(c).port))}if(Array.isArray(l[0]))return l.some(nr);return Math.hypot((lo-l[0])*111*Math.cos(la*Math.PI/180),(la-l[1])*111)<=l[2]}
const serving=(f,t)=>S.units.some(u=>u.f===f&&parts(u).some(p=>p.t===t));
// choose the unit that fills a role for a realm at a place and date
function cast(role,f,i,as){if(UT[role])return role;if(ROLE[role]==='nav'&&i>=0&&S.mode==='conquest'&&S.date===4&&M.ter[i]&&(navR(i)||CAT[i]&&CAT[i].rp)){const L=Object.values(UT).filter(u=>RCRAFT.has(u.id)&&fits(u,as||f));const w=L.find(u=>u.ro===(role==='boat'?'boat':'xebec'))||L[0];return w?w.id:role==='boat'?'ccarry':'cwar'}const g=as||f,y=yearNow(),B=S.mode==='battle';let r=role;const seen={};
 while(r&&!seen[r]){seen[r]=1;const all=Object.values(UT).filter(u=>u.ro===r&&fits(u,g)&&!(u.T.sole&&serving(f,u.id))&&!u.T.faithwar&&(nearHome(u,i)||B&&(u.mob||Array.isArray(u.loc)&&u.loc[3])||as&&!u.loc));
  let L=all.filter(u=>inYear(u,y));if(!L.length)L=all.filter(u=>Math.min(Math.abs(u.y0-y),Math.abs(u.y1-y))<=16);
  if(r==='ljin'&&L.length){const m=Object.values(UT).filter(u=>u.ro==='mgun'&&!u.T.sole&&u.g<200&&fits(u,g)&&inYear(u,y));if(m.length)L=[...L,...(L.length<3?L:[]),...m]}
  if(L.length){S.rot=S.rot||{};const k=f+r,n=S.rot[k]=(S.rot[k]==null?hashN(k+y):S.rot[k])+1;return L[n%L.length].id}
  r=FBACK[r]}
 const any=Object.values(UT).find(u=>fits(u,g)&&u.cat===ROLE[role]);return any?any.id:ROLE[role]==='nav'?'fusta':FAC[f].r==='C'?'peao':'foot'}
const hashN=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%997;return h};
// special rules around a hex
const tq=(u,k)=>!!UT[u.t].T[k];
const anyT=(u,k)=>parts(u).some(p=>UT[p.t].T[k]);
function aura(u,i,k){if(u.sub&&anyT(u,k)&&!tq(u,k))return true;for(const n of M.nb[i]){const o=OCC[n];if(o&&o!==u&&friendly(o.f,u.f)&&anyT(o,k))return true}return false}
function dread(u,i){for(const n of M.nb[i]){const o=OCC[n];if(o&&o!==u&&atWar(o.f,u.f)&&anyT(o,'dismay'))return true}return false}
// upgrades along the arrows of the tree, in Conquest only: a unit resting in its own city
const nextOf=t=>Object.values(UT).filter(u=>u.par===t);
function refits(u){if(S.mode!=='conquest'||u.sub||u.act)return[];const c=CAT[u.i];if(!c||c.own!==u.f)return[];const ok=rolesOf(c);return nextOf(u.t).filter(n=>fits(n,u.f)&&inYear(n,S.year)&&ok.includes(n.ro)&&!(n.T.sole&&serving(u.f,n.id)))}
const refitCost=(u,n)=>[Math.max(15,Math.round((n.g-UT[u.t].g)*.8)),Math.max(0,n.ar-UT[u.t].ar)];
function refit(u,id){const n=UT[id],[g,a]=refitCost(u,n),p=F(u.f);if(p.gold<g||p.arms<a||!refits(u).includes(n))return false;const k=u.hp/maxhp(u);p.gold-=g;p.arms-=a;u.t=id;u.hp=Math.max(1,Math.round(maxhp(u)*k));u.act=1;u.mv=0;UI.fx('text',{i:u.i,s:n.n,c:'#fff'});return true}
