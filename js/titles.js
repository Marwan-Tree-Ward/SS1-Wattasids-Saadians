// ---------- Provinces, titles, suzerains and revolts ----------
// The sixteen provinces. Leo Africanus counts seven in the kingdom of Marrakesh (Haha, Sous, Jazula, Marrakesh, Dukkala, Haskura, Tadla)
// and seven in the kingdom of Fez (Tamasna, Fez, Azghar, Habt, the Rif, Gart, Hawz). Tafilalt and Tuat lie in his Numidia.
// n name, a article, k kingdom (M Marrakesh, F Fez), x what Leo gives as the bounds, t tribes that can rise there, w towns
const P16={
Habt:{n:'Habt',a:'the ',k:'F',c:'#3f7fd0',x:'From the River Wargha north to the ocean and the strait',t:['Ghazawa','Khlut','Bani Gurfut'],w:'ceuta tangier asilah tetouan ksarseghir azaggan narangia'},
Azghar:{n:'Azghar',a:'',k:'F',c:'#5fa65a',x:'The plain of the ocean between the Bu Ragrag and the mountains of the Ghumara',t:['Khlut','Sufyan'],w:'ksar larache'},
Rif:{n:'Rif',a:'the ',k:'F',c:'#2f7f86',x:'From the strait to the River Nakur, all mountains',t:['Ghumara','Bani Mansur','Bani Zarwal'],w:'badis chaouen tijisasa targa aljabha yallis'},
Gart:{n:'Gart',a:'',k:'F',c:'#8a6fb0',x:'From the River Nakur to the Moulouya, half of it desert',t:['Buttuya','Bani Said'],w:'melilla majjuja ghassasa tazuta'},
Fez:{n:'Fez',a:'',k:'F',c:'#1f8a5b',x:'From the Bu Ragrag to the River Innawin, with the hills around the capital',t:['Zarhun','Bani Bahlul'],w:'fez meknes sale almamura zarhun banibasil khamismat khawlan'},
Tamasna:{n:'Tamasna',a:'',k:'F',c:'#c9a24a',x:'From the Umm Rabi to the Bu Ragrag, the plain of the Shawiya',t:['Shawiya','Bani Zayan'],w:'anfa rabat taghya'},
Hawz:{n:'Hawz',a:'the ',k:'F',c:'#b0663c',x:'From the River Za to the River Guruigara. Leo thought it a third of the kingdom of Fez',t:['Ghiyata','Bani Yazgha','Awlad Husayn'],w:'taza debdou guercif safru tawrirt mazdagha garsalwin bhalil mahdiya umjunayba haddaja'},
Tadla:{n:'Tadla',a:'',k:'M',c:'#8f6b2a',x:'The triangle between the Al-Abid, the Umm Rabi and the Atlas',t:['Bani Jabir','Zuwayr'],w:'tafza afza aytattab aytiyad'},
Dukkala:{n:'Dukkala',a:'',k:'M',c:'#b9a13a',x:'From the Tansift to the Umm Rabi, along the ocean',t:['Abda','Sharqiya','Awlad Amran'],w:'azammur safi mazagan aguz tit gharbiya miatbir boulaouane subayt tamarakust targadukkala maramir'},
Haha:{n:'Haha',a:'',k:'M',c:'#4fa7a0',x:'From the ocean to the River Asif al-Mal, with the Atlas to the south',t:['Haha','Ragraga'],w:'tadnast mogador tafadna tagtasa tagulit adikis ighilin tayyut ilawsughan tisagdalt aytdawud muridin'},
Marrakesh:{n:'Marrakesh',a:'',k:'M',c:'#c8372d',x:'The triangle between the Nafis, the Tansift and the Atlas',t:['Siksawa','Gadmiwa','Ghayghaya'],w:'marrakesh amizmiz tashraft imgiyan tinmal tanassa animay jumuajadida tamaglast'},
Haskura:{n:'Haskura',a:'',k:'M',c:'#a4502f',x:'From the Tansift to the Al-Abid, south of the hills of Dukkala. Its chief town in Leo is Al-Madin, and Damnat grew after it',t:['Haskura','Fatwaka'],w:'demnate alamdin aljumuah tagudast bizu'},
Sous:{n:'Sous',a:'the ',k:'M',c:'#d36b8b',x:'South of the Atlas, from the ocean along the River Sous',t:['Hanshisa','Hawwara'],w:'taroudant agadir tagawust massa tiyut tidsi'},
Jazula:{n:'Jazula',a:'',k:'M',c:'#6b7f3a',x:'The mountains between the Sous and the Draa. The Draa valley, which Leo describes apart, is counted here',t:['Jazula','Lamta','Bani Sabih'],w:'ifrane akka tamanart tata tagmadert banisabih mazgita tinzulin tamgrut ktawa'},
Tafilalt:{n:'Tafilalt',a:'',k:null,c:'#c9743d',x:'The land of Sijilmasa along the River Ziz, with the oases on both sides of it',t:['Awlad Husayn','Ahlaf','Sabbah'],w:'sijilmasa khanig matghara ratab tabelbala dades farkala tazarin banigumi wakda tanijiut tabuasamt buinan'},
Tuat:{n:'Tuat',a:'',k:null,c:'#4a5a86',x:'The oases beyond the great dunes. On the map only from 1591',t:['Awlad Ali'],w:'tuat tasabit timimoun'}};
const PRV={};for(const p in P16)for(const id of P16[p].w.split(' '))PRV[id]=p;
const provOf=c=>PRV[c.id]||null,pnm=(p,cap)=>{const q=P16[p],a=q.a;return(cap&&a?'The ':a)+q.n};
// the frontier of Leo and Massignon with Tlemcen: the lower Moulouya, then the Za. Land beyond it never belongs to a town on this side
const EASTL=[[35.2,-2.3],[34.92,-2.55],[34.5,-2.84],[34.3,-2.68],[34.0,-2.12],[33.6,-1.95],[33.1,-1.75]];
const eastOf=(lo,la)=>{if(la>35.35||la<33.1)return 0;if(la>=35.2)return lo>-2.3?1:-1;for(let i=1;i<EASTL.length;i++){const[a,x]=EASTL[i-1],[b,y]=EASTL[i];if(la<=a&&la>=b)return lo>x+(y-x)*(a-la)/(a-b)?1:-1}return 0};
// ---- suzerains ----
// A vassal's obedience runs from 0 to 100. Below 30 he names his lord in the Friday prayer and nothing else, up to 60 he pays when asked, above that he obeys.
const OB0=60,obOf=v=>S.ob&&S.ob[v]!=null?S.ob[v]:OB0;
const obK=v=>{if(isOath(v))return 0;const o=obOf(v);return o<30?0:o<60?1:2},OBN=['In name only','Tributary','Obedient'],OBX=['Names you in the Friday prayer. Pays nothing and comes to war only if he feels like it.','Pays half of what he owes and usually sends men.','Pays in full and follows you to war.'];
const topLord=f=>{let o=f,n=0;while(S.ov[o]&&!isOath(o)&&n++<4)o=S.ov[o];return o};
function setOb(v,x){S.ob=S.ob||{};S.ob[v]=clamp(x,0,100)}
// ---- an ally by oath ----
// Idris Alooma swore to al-Mansur as caliph, by letter. He puts al-Mansur first and keeps everything else: his taxes, his towns, his wars and his own vassals.
// He has no obedience to measure. What he does for the caliph depends on how much he likes him
const isOath=v=>v==='KAN'&&!!S&&!!S.ov&&S.ov.KAN==='SAA';
const oathers=f=>isOath('KAN')&&f==='SAA'&&alive('KAN')?['KAN']:[];
const caliph=()=>{const k=leadOf('SAA',S.y0);return G(k).n};
const OATHG=40,OATHW=65,oathX=()=>`He acknowledges ${caliph()} as caliph and first in command, and rules his own empire as he did before. He makes his own wars and his own peace, and keeps his towns and his vassals. He sends gifts while he is fond of you, and comes to your war only if he chooses to.`;
// gifts, not taxes: a tenth of his income, and only from a friend. Nothing is taken from a player who rules Bornu
const oathGift=()=>{if(!isOath('KAN')||S.player==='KAN'||!alive('KAN')||!alive('SAA')||RELAT('KAN','SAA')<OATHG)return 0;let s=0;for(const c of cities('KAN'))s+=cityYield(c).g;return Math.round(s*.1)};
const tieT=v=>isOath(v)?`Ally by oath of <b>${esc(fname(S.ov[v],1))}</b>`:`Vassal of <b>${esc(fname(S.ov[v],1))}</b>, ${OBN[obK(v)].toLowerCase()}`;
const OACT={
letter:{n:'Exchange letters and gifts',d:'60 gold. +10 relations. Once a year',cd:12,ok:p=>p.gold>=60,f:(p,v,me)=>{p.gold-=60;addRel(me,v,10)}},
guns:{n:'Send him guns and gunners',d:'40 arms, which is what he first asked for. +25 relations, and his army gains a company of arquebusiers. Once in four years',cd:48,ok:p=>p.arms>=40,f:(p,v,me)=>{p.arms-=40;addRel(me,v,25);sp(v,'arq',FAC[v].cap,1,1);UI.log(`${thef(me,1)} ${vb(me,'send')} guns to ${thef(v)}`,null,[me,v],1)}}};
function oathTurn(){if(!isOath('KAN'))return;const me=S.player;if(me!=='KAN'&&RELAT('KAN','SAA')<-25&&rnd()<.12){delete S.ov.KAN;if(me==='SAA')news(`Bornu no longer acknowledges ${caliph()} as caliph. Nobody has gone to war over it.`,1);UI.log('Bornu takes back its oath to Morocco',null,['KAN','SAA'],1)}}
function subjTurn(){if(S.turn%3)return;oathTurn();for(const v in S.ov){const o=S.ov[v];if(!alive(v)||!alive(o)||o==='OSM'||isOath(v))continue;const mv=might(v),mo_=might(o),t=8+RELAT(v,o)*.32+clamp((mo_/mv-1)*3.5,-8,22)+(F(o).auth-50)*.35+rankOfT(o)*2+(S.ttl&&S.ttl[o]==='K'?8:0);setOb(v,obOf(v)+(Math.min(t,100)-obOf(v))*.05);
  if(obOf(v)<9&&rnd()<.09&&v!==S.player){delete S.ov[v];addRel(v,o,-12);if(o===S.player)news(`${thef(v,1)} no longer ${vb(v,'name')} you in the Friday prayer. The bond is broken.`,1);UI.log(`${thef(v,1)} ${vb(v,'leave')} the obedience of ${thef(o)}`,null,[v,o],1)}}}
const SUBJ={
oath:{n:'Call him to renew the oath',d:'60 gold for robes and horses. +12 obedience, +6 relations. Once in two years',cd:24,ok:p=>p.gold>=60,f:(p,v,me)=>{p.gold-=60;setOb(v,obOf(v)+12);addRel(me,v,6)}},
arrears:{n:'Demand arrears',d:'A year of what he owes, at once. −14 obedience, −10 relations. Not from a vassal in name only',cd:18,ok:(p,v)=>obK(v)>0,f:(p,v,me)=>{let s=0;for(const c of cities(v))s+=cityYield(c).g;s=Math.round(s*3);p.gold+=s;F(v).gold=Math.max(0,F(v).gold-s);setOb(v,obOf(v)-14);addRel(me,v,-10);UI.log(`${thef(v,1)} ${vb(v,'send')} ${s} gold in arrears`,null,[me,v],1)}},
annex:{n:'Send your own governor',d:'His towns become yours. Needs obedience of 80 for a vassal of five years, no more than four towns, and 20 authority. Your other vassals notice',cd:0,ok:(p,v,me)=>obOf(v)>=80&&cities(v).length<=4&&S.turn-((S.vt||{})[v]||0)>=60&&p.auth>=30,f:(p,v,me)=>{p.auth-=20;for(const w of vassals(me))if(w!==v)setOb(w,obOf(w)-15);for(const c of cities(v)){give(c.id,me);c.un=Math.max(c.un,35)}chkDead(v,me)}}};
// ---- titles ----
const BIGD=new Set(['WAT','SAA','SAB','MUT','IDR','PRE','ARJ']);
const TNF=new Set(['TUA','AGA','ZAY','OTT','OSM','THA','GRA','REB','PIR','FIG','AMI','KAB',...NAFF]);
const canTtl=f=>S.mode==='conquest'&&S.kind!=='s'&&FAC[f]&&FAC[f].r==='M'&&!TNF.has(f)&&(FAC[f].cult==='ma'||FAC[f].cult==='de');
const DYN={WAT:'Wattasid',SAA:'Saadian',SAB:'Saadian',MUT:'Saadian',HIN:'Hintata',IDR:'Idrisid',DEB:'Wartajin'};
const dynOf=f=>S.dyn&&S.dyn[f]!=null?S.dyn[f]:DYN[f]||'';
const TT={EM:{r:3,s:'Marrakesh',n:'Emirate of Marrakesh',c:['marrakesh'],a:8,g:30},EF:{r:3,s:'Fez',n:'Emirate of Fez',c:['fez','fasjadid'],a:8,g:30},SM:{r:4,s:'Marrakesh',n:'Sultanate of Marrakesh',c:['marrakesh'],a:12,g:60},SF:{r:4,s:'Fez',n:'Sultanate of Fez',c:['fez','fasjadid'],a:12,g:60},K:{r:5,s:'Morocco',n:'Sultanate of Morocco',a:20,g:150}};
const TRNAME=['A tribe or a town','Lord of a province','','Emir','Sultan','Sultan of Morocco'];
const ttlOf=f=>S&&S.mode==='conquest'&&S.ttl&&S.ttl[f]||null;
const rankOfT=f=>{const t=ttlOf(f);return!t?0:t[0]==='%'?1:TT[t].r};
// Two Saadians claimed one throne in 1576. Both are Morocco, and the ruler's name tells them apart
const RUL4={fez1576:{SAA:'Al-Mutawakkil',SAB:'Abd al-Malik'},sale1576:{SAA:'Al-Mutawakkil',SAB:'Abd al-Malik'},taroudant1576:{SAA:'Al-Mutawakkil',SAB:'Abd al-Malik'},three1578:{SAA:'Abd al-Malik',MUT:'Al-Mutawakkil'}};
const RULN={malik:'Abd al-Malik',mutawakkil:'Al-Mutawakkil',mansur:'Al-Mansur',zidan:'Zaydan',abufaris:'Abu Faris'};
const rulT=(r,short)=>(short?'Morocco':'Saadian Sultanate of Morocco')+(r?short?` (${r})`:` under ${r}`:'');
function rulName(f,short,id){if(id||S&&S.mode==='battle'){const r=(RUL4[id||S.scid]||{})[f];return r?rulT(r,short):null}if(!S||S.date!==3||S.kind==='s'||f!=='SAB'&&f!=='MUT')return null;const g=f==='SAB'?'MUT':'SAB';if(S.facs&&S.facs[g]&&S.cities&&!alive(g))return rulT('',short);const k=leadOf(f,1576);return rulT(RULN[k]||G(k).n,short)}
const tName=(f,short)=>{const rn=rulName(f,short);if(rn)return rn;const t=ttlOf(f);if(!t)return null;if(t[0]==='%'){const p=P16[t.slice(1)];return short?p.n:`Lordship of ${p.a}${p.n}`}const d=dynOf(f);return short?TT[t].s:(d?d+' ':'')+TT[t].n};
// how much of each province a realm holds. Towns of an obedient vassal count for half
function provCount(f){const o={};for(const p in P16)o[p]={o:0,s:0,t:0};for(const c of S.cities){if(c.grp)continue;const p=provOf(c);if(!p)continue;o[p].t++;if(c.own===f)o[p].o++;else if(S.ov[c.own]===f&&obK(c.own)===2)o[p].s++}for(const p in o)o[p].f=o[p].t?(o[p].o+o[p].s*.5)/o[p].t:0;return o}
const MK=Object.keys(P16).filter(p=>P16[p].k==='M'),FK=Object.keys(P16).filter(p=>P16[p].k==='F');
const E23=2/3-.001,pct=v=>Math.round(v*100)+'%';
function kingCount(P,L){let o=0,t=0;for(const p of L){o+=P[p].o+P[p].s*.5;t+=P[p].t}return t?o/t:0}
// what stands between a realm and a title: lines of [done, text]
function ttlReq(f,t){const P=provCount(f),has1=id=>{const c=S.cities.find(c=>c.id===id);return!!c&&c.own===f},R=[],add=(ok,x)=>R.push([!!ok,x]),lord=S.ov[f],lordS=lord&&lord!=='OSM',real=Object.keys(P).filter(p=>P[p].t);
 if(t[0]==='%'){const p=t.slice(1);add(P[p].f>=E23,`Two thirds of ${pnm(p)}: ${pct(P[p].f)}`);return R}
 if(t==='EM'||t==='EF'||t==='SM'||t==='SF'){const m=t[1]==='M',p=m?'Marrakesh':'Fez',s=t[0]==='S',L=(m?MK:FK).filter(q=>q!==p),d=L.filter(q=>P[q].f>=E23);if(m)add(has1('marrakesh'),'The city of Marrakesh');else add(has1('fez')&&has1('fasjadid'),'Both towns of Fez, the old and the new');add(P[p].f>=(s?.749:E23),`${s?'Three quarters':'Two thirds'} of the province of ${p}: ${pct(P[p].f)}`);
  if(s){add(d.length>=3,`Two thirds of three of these: ${L.map(q=>`${P16[q].n} ${pct(P[q].f)}`).join(', ')}`);add(!lordS,'No overlord, unless he is as far away as Constantinople')}return R}
 // Morocco: any one of three roads
 const M_=kingCount(P,MK),F_=kingCount(P,FK),n23=real.filter(q=>P[q].f>=E23).length,n34=real.filter(q=>P[q].f>=.749).length,fz=has1('fez')&&has1('fasjadid'),mk_=has1('marrakesh'),full=P.Fez.f>=.999&&fz;
 const a=full&&(n23>=9||n34>=8),b=mk_&&fz&&M_>=E23&&F_>=.5,c=mk_&&fz&&M_>=.5&&F_>=E23;
 add(a||b||c,`Any one of these roads. The whole province of Fez (${pct(P.Fez.f)}) with two thirds of nine provinces (${n23}) or three quarters of eight (${n34}). Or both capitals, with two thirds of the towns of one kingdom and half of the other: Marrakesh ${pct(M_)}, Fez ${pct(F_)}`);add(!lordS,'No overlord, unless he is as far away as Constantinople');add(F(f).auth>=45,`45 authority: ${Math.round(F(f).auth)}`);return R}
const ttlOk=(f,t)=>ttlReq(f,t).every(x=>x[0]);
// titles above the one a realm has, nearest first. A province's name is for tribes and towns, not for sultans
function ttlNext(f){if(!canTtl(f))return[];const r=rankOfT(f),out=[];if(r<1&&!BIGD.has(f)){const P=provCount(f);for(const p in P)if(P[p].t&&P[p].f>=.3&&p!=='Fez'&&p!=='Marrakesh')out.push('%'+p)}for(const t of['EM','EF','SM','SF','K'])if(TT[t].r>r||TT[t].r===r&&r===4&&t!==ttlOf(f))out.push(t);return out}
const ttlHeld=t=>Object.keys(S.ttl||{}).find(f=>S.ttl[f]===t&&alive(f));
function claimT(f,t){if(!ttlOk(f,t))return false;const was=thef(f,1),nw=vb(f,'claim');const p=F(f),q=t[0]==='%'?{a:5,g:15}:TT[t];S.ttl=S.ttl||{};const old=ttlHeld(t);if(old&&old!==f)S.ttl[old]=null;S.ttl[f]=t;p.auth=clamp(p.auth+q.a,0,100);const me=f===S.player;
 if(t==='K'){for(const g of Object.keys(S.ttl))if(g!==f&&rankOfT(g)>=3){F(g).auth=clamp(F(g).auth-10,0,100);for(const v of vassals(g))setOb(v,obOf(v)-12)}for(const v of vassals(f))setOb(v,obOf(v)+15)}
 S.ttH=S.ttH||{};if(me&&!S.ttH[t]){S.ttH[t]=1;S.glory+=q.g;news(`From today the Friday prayer calls you ruler of the ${tName(f)}. +${q.g} glory, +${q.a} authority.`,1)}else if(!me&&(t==='K'||neigh(S.player).includes(f)))news(`${was} now ${nw} the title of ${t[0]==='%'?'lord of '+pnm(t.slice(1)):TT[t].n}.`,rankOfT(f)>3);UI.dirty();return true}
// a title is lost with its capital, or when too little of its land is left
function ttlKeep(f){const t=ttlOf(f);if(!t)return true;const P=provCount(f),h=id=>{const c=S.cities.find(c=>c.id===id);return!!c&&c.own===f};if(t[0]==='%')return P[t.slice(1)].f>=.4;if(t==='K')return(h('fez')||h('marrakesh'))&&kingCount(P,MK.concat(FK))>=.35&&(!S.ov[f]||S.ov[f]==='OSM');return TT[t].c.every(h)&&P[t[1]==='M'?'Marrakesh':'Fez'].f>=.34&&(TT[t].r<4||!S.ov[f]||S.ov[f]==='OSM')}
function ttlTurn(){if(S.kind==='s')return;S.ttl=S.ttl||{};for(const f of Object.keys(S.ttl)){if(!S.ttl[f])continue;if(!alive(f)){delete S.ttl[f];continue}if(ttlKeep(f))continue;const o=tName(f);delete S.ttl[f];const b=['SF','SM','EF','EM'].find(t=>ttlOk(f,t));if(b)S.ttl[f]=b;F(f).auth=clamp(F(f).auth-8,0,100);if(f===S.player)news(`The title is gone: there is too little left to call yourself ruler of the ${o}. −8 authority.`,1);UI.dirty()}
 if(S.turn%4===0)for(const f of S.order)if(f!==S.player&&f!=='REB'&&alive(f)&&canTtl(f)){const n=ttlNext(f).filter(t=>ttlOk(f,t)).sort((a,b)=>(b[0]==='%'?1:TT[b].r)-(a[0]==='%'?1:TT[a].r));if(n.length&&rnd()<.4&&(rankOfT(f)<4||n[0]==='K')&&(n[0][0]==='%'?cities(f).length>((S.n0||{})[f]||0):S.turn>24))claimT(f,n[0])}}
const TTL5=[{WAT:'SF',HIN:'EM'},{WAT:'SF',HIN:'EM'},{WAT:'SF',SAA:'EM'},{SAB:'SF',MUT:'SM'},{SAA:'K'}];
// ---- revolts ----
// pol: a town rises with a demand and goes home when it is met. dyn: a pretender wants the throne. ind: a town, a tribe or a province wants to be its own master
const RKN={pol:'Political revolt',dyn:'Rising against the dynasty',ind:'Revolt for independence'};
const DEMS={tax:{t:'lighter taxes',x:'They want the tax of the custom and not a coin more.',f:(p,f)=>{p.tax=0;p.auth-=4}},qaid:{t:'the governor’s head, or at least his absence',x:'They will open the gates to anybody except the man you sent.',f:(p,f,c)=>{p.auth-=6;if(S.gov)S.gov[c.id]={n:`Qaid of ${c.n}`,loy:60,am:.2,to:'',note:'Chosen by the town after its revolt.',f}}},law:{t:'the old customs and the word of their jurists',x:'The jurists have written a ruling, and it is long.',f:(p,f)=>{p.auth-=3;p.baraka-=8;p.gold-=60}}};
const GRIEF=['the tax men came twice','the governor’s cousin has bought all the wheat','a preacher says the ruler does not pray','the soldiers have taken the mules and not brought them back','two clans blame your judge for the same verdict','the tribes on the road ask why they still obey you','a well was closed to pay for a wall'];
const isFez=c=>c.id==='fez'||c.id==='fasjadid';
const revs=f=>(S.rev||[]).filter(r=>r.f===f&&!r.end);
const NCOL=['#7d5a3c','#5b7a8c','#8c5b7a','#6f8c3f','#a06a3a','#4f7f6a','#93506a','#6a62a8'];
// a realm born during the game. Its code is three characters like every other
function newRealm(name,kind,from,cap,prov,fa){S.xf=S.xf||{};let j=1;while(FAC['N'+String(j).padStart(2,'0')]&&j<99)j++;const k='N'+String(j).padStart(2,'0'),q=kind==='tribe'?`${name} tribes`:kind==='prov'?`Lordship of ${prov?P16[prov].a:''}${name}`:`Town of ${name}`;
 const x={n:q,s:name,c:NCOL[(j*3+name.length)%NCOL.length],cult:fa==='C'?'ib':['ib','ot'].includes(FAC[from].cult)?'ma':FAC[from].cult,r:fa==='C'?'C':'M',cap,d:`Broke away from ${fname(from)} in ${yr()}.`,born:1,kind};S.xf[k]=x;FAC[k]=x;newFac(k,from);F(k).auth=62;F(k).gold=160;return k}
const tribeOf=(p,c)=>{const L=p?P16[p].t:['Hill people'];return L[(c.id.length+c.id.charCodeAt(0))%L.length]};
function riseInd(c,f,why){const p=provOf(c),me=f===S.player,near=p?S.cities.filter(q=>!q.grp&&q!==c&&q.own===f&&provOf(q)===p&&q.un>58&&!(OCC[q.i]&&OCC[q.i].f===f)&&FAC[f].cap!==q.id).slice(0,5):[],all=[c,...near],tot=p?provCount(f)[p].t:9,big=all.length>=2&&all.length/tot>=E23,tribal=!big&&!!p&&(c.k==='open'||c.lv<2),nm=big?P16[p].n:tribal?tribeOf(p,c):isFez(c)?'Fez':c.n,kind=big?'prov':tribal?'tribe':'city';
 const k=newRealm(nm,kind,f,c.id,p,c.fa);S.xf[k].pend=1;for(const q of all){for(const h of q.hx){const o=OCC[h];if(o&&o.f===f){const n=M.nb[h].find(x=>!OCC[x]&&!CAT[x]&&M.ter[x]&&M.riv[x]!==2);if(n!=null){OCC[h]=null;o.i=n;OCC[n]=o}else kill(o)}}for(const z of S.cities)if(z===q||z.grp===q.id){z.own=k;z.q=null}q.un=15;q.w=Math.max(q.w,q.wm*.7|0);if(S.gov)delete S.gov[q.id];mk(k,q.lv>2?'spear':'levy',q.i)}
 for(let j=0;j<2;j++){const h=spawnHex(c,'ljin');if(h>=0)mk(k,'ljin',h,{lv:1})}const q=key2(k,f);S.dip[q]='war';S.wt[q]=S.turn;addRel(k,f,-50);(S.rev=S.rev||[]).push({id:S.uid++,k:'ind',f,to:k,c:c.id,n:nm,t0:S.turn,towns:all.map(q=>q.id)});F(f).auth=clamp(F(f).auth-4-all.length*2,0,100);UI.dirty();
 UI.log(`${big?pnm(p,1):tribal?`The ${nm}`:nm} ${big||!tribal?'rises':'rise'} against ${thef(f)}`,c.i,[f],1);if(me){news(`${big?`${pnm(p,1)} has`:tribal?`The ${nm} have`:`${nm} has`} risen for independence${all.length>1?`, with ${all.length} towns`:''}. If they hold out for eighteen months, everyone will call them a realm.`,1);(S.rq=S.rq||[]).push(S.rev[S.rev.length-1].id)}else if(neigh(S.player).includes(f))news(`${nm} has risen against ${thef(f)} and shut its gates.`);chkDead(f);return k}
function risePol(c,f){const me=f===S.player,dem=F(f).tax>0?'tax':S.gov&&S.gov[c.id]?'qaid':pick(['law','qaid']),r={id:S.uid++,k:'pol',f,c:c.id,n:c.n,dem,t0:S.turn,out:0};if(OCC[c.i]&&OCC[c.i].f===f){r.out=1;let n=0;for(const x of M.nb[c.i])if(M.ter[x]&&M.riv[x]!==2&&!OCC[x]&&n<2){const u=mk('REB',n?'ljin':'levy',x);u.rv=r.id;n++}}else{for(const z of S.cities)if(z===c||z.grp===c.id)z.own='REB';c.w=c.wm*.6|0;c.q=null;const u=mk('REB','spear',c.i);u.rv=r.id}
 c.un=35;(S.rev=S.rev||[]).push(r);F(f).auth=clamp(F(f).auth-4,0,100);UI.dirty();UI.log(`${c.n} rises against ${thef(f)} and asks for ${DEMS[dem].t}`,c.i,[f],1);if(me)(S.rq=S.rq||[]).push(r.id);return r}
const PRET=['A cousin of the ruler','A brother nobody mentions','A preacher from the mountains','A sharif from the south','The captain of the guard'];
function riseDyn(c,f){const me=f===S.player,r={id:S.uid++,k:'dyn',f,c:c.id,n:pick(PRET),t0:S.turn,towns:[c.id]};if(OCC[c.i]&&OCC[c.i].f===f){const n=M.nb[c.i].find(x=>!OCC[x]&&!CAT[x]&&M.ter[x]&&M.riv[x]!==2);const o=OCC[c.i];if(n!=null){OCC[c.i]=null;o.i=n;OCC[n]=o}else kill(o)}for(const z of S.cities)if(z===c||z.grp===c.id)z.own='REB';c.q=null;c.un=15;for(const t of['spear','hcav','ljin','levy','ljin']){const h=OCC[c.i]?spawnHex(c,t):c.i;if(h>=0){const u=mk('REB',t,h,{lv:1});u.rv=r.id}}(S.rev=S.rev||[]).push(r);F(f).auth=clamp(F(f).auth-8,0,100);UI.dirty();UI.log(`${r.n} claims the throne of ${thef(f)} at ${c.n}`,c.i,[f],1);if(me)(S.rq=S.rq||[]).push(r.id);else if(neigh(S.player).includes(f))news(`${r.n} has risen against the ruler of ${thef(f)} and holds ${c.n}.`,1);chkDead(f);return r}
// which kind of revolt a town makes
function revKind(c,f){const p=F(f),cap=S.cities.find(q=>q.id===FAC[f].cap&&q.own===f)||cities(f).slice().sort((a,b)=>b.lv-a.lv)[0],far=cap?M.dist(cap.i,c.i)/(M.d.mz||1):0;if(c===cap)return'dyn';if(p.auth<28&&c.lv>1&&FAC[f].r==='M'&&rnd()<.45)return'dyn';if(c.fa!==FAC[f].r||c.orig!==f||far>16||rnd()<.3)return'ind';return'pol'}
function rebel(c,f,kind){if(revs(f).length>1||(S.rev||[]).filter(r=>!r.end).length>5||cities(f).length<2)return null;kind=kind||revKind(c,f);const og=c.orig;if(kind==='ind'&&og!==f&&og!=='REB'&&F(og)&&FAC[og]&&!FAC[og].born&&!(FAC[og].cult==='ib'&&!alive(og))){// its old masters are asked back
  const o=OCC[c.i];if(o&&o.f===f){const n=M.nb[c.i].find(x=>!OCC[x]&&!CAT[x]&&M.ter[x]&&M.riv[x]!==2);if(n!=null){OCC[c.i]=null;o.i=n;OCC[n]=o}else kill(o)}newFac(og,f);for(const z of S.cities)if(z===c||z.grp===c.id)z.own=og;c.q=null;c.un=15;mk(og,'spear',c.i);if(!atWar(og,f)){delete S.ov[og];const q=key2(og,f);S.dip[q]='war';S.wt[q]=S.turn}F(f).auth=clamp(F(f).auth-5,0,100);UI.dirty();UI.log(`${c.n} throws out ${thef(f)} and calls back ${thef(og)}`,c.i,[f,og],1);if(f===S.player)news(`${c.n} has thrown out your governor and called back ${thef(og)}.`,1);chkDead(f);return{k:'ind',f,to:og}}
 return kind==='ind'?riseInd(c,f):kind==='dyn'?riseDyn(c,f):risePol(c,f)}
// what a ruler can do about it
const revGo={give(r){const c=S.cities.find(c=>c.id===r.c),p=F(r.f);if(r.k==='pol'){DEMS[r.dem].f(p,r.f,c);backTo(r);news(`${c.n} has what it asked for and opens its gates.`,1)}else if(r.k==='ind'){setPeace(r.f,r.to);const q=key2(r.f,r.to);S.dip[q]='truce';S.wt[q]=S.turn+60;p.auth-=8;born(r)}fixP(p);r.end=1},
 pay(r){const p=F(r.f),c=S.cities.find(c=>c.id===r.c),g=revCost(r);if(p.gold<g)return;p.gold-=g;if(r.k==='ind'){setPeace(r.f,r.to);delete S.dip[key2(r.f,r.to)];S.ov[r.to]=r.f;setOb(r.to,22);S.vt=S.vt||{};S.vt[r.to]=S.turn;born(r);news(`${r.n} keeps its gates, its judges and its taxes, and names you in the Friday prayer.`,1)}else{backTo(r);p.auth-=3;news(`Silver has done its work. ${c.n} is quiet again.`,1)}fixP(p);r.end=1}};
const revCost=r=>r.k==='ind'?120+(r.towns||[]).length*40:r.k==='dyn'?320:110;
function backTo(r){for(const u of S.units.slice())if(u.rv===r.id)kill(u);for(const id of r.towns||[r.c])for(const z of S.cities)if((z.id===id||z.grp===id)&&z.own==='REB'){z.own=r.f;z.un=25}UI.dirty()}
function born(r){const x=S.xf&&S.xf[r.to];if(x){delete x.pend;FAC[r.to]=x}}
function revTurn(){S.rev=S.rev||[];for(const r of S.rev){if(r.end)continue;const p=F(r.f),me=r.f===S.player,c=S.cities.find(c=>c.id===r.c),age=S.turn-r.t0;if(!p||!alive(r.f)){r.end=1;if(r.k==='ind')born(r);continue}
  if(r.k==='ind'){if(!alive(r.to)){r.end=1;p.auth=clamp(p.auth+6,0,100);if(me){news(`The revolt of ${r.n} is over. +6 authority.`,1);S.glory+=8}continue}if(dip(r.f,r.to)!=='war'||age>=18){born(r);r.end=1;if(!me&&dip(r.f,r.to)==='war'&&rnd()<.6)setPeace(r.f,r.to);news(`${fname(r.to)} has held out, and its neighbors have begun to write to it as a realm of its own.`,me||neigh(S.player).includes(r.to))}continue}
  const U=S.units.filter(u=>u.rv===r.id),T=(r.towns||[r.c]).filter(id=>{const q=S.cities.find(c=>c.id===id);return q&&q.own==='REB'});
  if(r.k==='pol'){if(!T.length&&(!r.out||!U.length)){r.end=1;p.auth=clamp(p.auth+4,0,100);if(me)news(`The rising at ${r.n} is over. +4 authority.`,1);continue}if(age>=10){if(!me&&rnd()<.5){DEMS[r.dem].f(p,r.f,c);backTo(r)}else{DEMS[r.dem].f(p,r.f,c);p.auth-=8;for(const q of cities(r.f))q.un+=5;backTo(r);if(me)news(`After ten months ${r.n} has got ${DEMS[r.dem].t} without your leave. Everyone has noticed. −8 authority.`,1)}fixP(p);r.end=1}continue}
  // a pretender: other angry towns join him, and he wins with the capital or with time
  if(!T.length&&U.length<2){r.end=1;for(const u of U)kill(u);p.auth=clamp(p.auth+10,0,100);if(me){news(`The pretender is finished. +10 authority.`,1);S.glory+=15}continue}
  if(age%3===0){const q=cities(r.f).filter(q=>q.un>50&&!(OCC[q.i]&&OCC[q.i].f===r.f)&&q.id!==FAC[r.f].cap).sort((a,b)=>b.un-a.un)[0];if(q&&rnd()<.5){for(const z of S.cities)if(z===q||z.grp===q.id)z.own='REB';q.un=15;r.towns.push(q.id);const u=mk('REB','spear',q.i);u.rv=r.id;if(me)news(`${q.n} has gone over to the pretender.`,1);UI.dirty();chkDead(r.f)}}
  const cap=S.cities.find(q=>q.id===FAC[r.f].cap),lost=cap&&cap.own==='REB';if(lost||age>=20&&T.length>=2&&p.auth<35||T.length>=Math.max(4,cities(r.f).length)){r.end=1;newHouse(r)}}
 S.rev=S.rev.filter(r=>!r.end||S.turn-r.t0<40);
 // new ones
 for(const f of S.order){if(f==='REB'||f==='PIR'||!alive(f)||revs(f).length||S.turn<8)continue;const p=F(f),me=f===S.player,cs=cities(f).filter(c=>!c.foot);if(cs.length<4)continue;const w=me?1:.8;
  // a bad judge, a bad harvest, a stolen camel: somewhere in the country people are always angry about something
  if(rnd()<Math.min(.055,.012+cs.length*.0013)*(1.6-p.auth/100)*(p.tax>1?1.5:p.tax<1?.6:1)){const L=cs.filter(c=>c.id!==FAC[f].cap&&!isFez(c)),c=L.sort((a,b)=>(b.un+rnd()*40+(b.orig!==f?15:0))-(a.un+rnd()*40+(a.orig!==f?15:0)))[0];if(c){c.un=clamp(c.un+38+rnd()*28,0,94);if(me)news(`${c.n} is restless: ${pick(GRIEF)}. Unrest there is ${Math.round(c.un)}. Send men, lower a tax or open the granaries, before it becomes a revolt.`)}}
  const hot=cs.filter(c=>c.un>52&&c.id!==FAC[f].cap&&!isFez(c));
  if(p.auth<24&&S.turn>18&&FAC[f].r==='M'&&hot.length&&rnd()<.05*w)rebel(pick(hot),f,'dyn');else if(hot.length&&rnd()<Math.min(.2,(.022+Math.max(0,50-p.auth)*.0012)*hot.length+Math.max(...hot.map(c=>c.un-52))*.0018)*w)rebel(hot.sort((a,b)=>b.un-a.un)[0],f)}}
function newHouse(r){const f=r.f,p=F(f),me=f===S.player;backTo(r);S.dyn={...S.dyn,[f]:''};S.lead={...S.lead,[f]:`cap_${f}_1`};pool(f);for(const u of S.units)if(u.f===f&&u.g&&!u.g.startsWith('cap'))delete u.g;p.auth=48;p.gold=Math.max(80,p.gold*.4|0);p.tax=0;for(const c of cities(f))c.un=Math.max(0,c.un-25);for(const v of vassals(f))setOb(v,obOf(v)-20);UI.log(`A new house rules ${thef(f)}`,null,[f],1);if(me){S.glory=S.glory>>1;S.fallH=1;(S.rq=S.rq||[]).push('fall')}else news(`${r.n} has taken the throne of ${thef(f)}. A new house rules.`,1);UI.dirty()}
// ---- called from the engine ----
function start16(k){S.ob={};S.vt={};S.ttl={...(S.kind==='s'?{}:TTL5[k])};for(const f in S.ttl)if(!F(f)||!ttlKeep(f))delete S.ttl[f];for(const b of BOND[k].vas)if(S.ov[b[0]]===b[1])setOb(b[0],b[2]!=null?b[2]:OB0);S.rev=[];S.rq=[];S.xf={};S.n0={};for(const f of S.order)S.n0[f]=cities(f).length}
function month16(){if(S.mode!=='conquest')return;for(const v in S.ov){S.vt=S.vt||{};if(S.vt[v]==null)S.vt[v]=S.turn}subjTurn();revTurn();ttlTurn()}
const dropNew=()=>{for(const k of Object.keys(FAC))if(FAC[k].born)delete FAC[k]};
