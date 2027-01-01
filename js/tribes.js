// ---------- Tribes and the realms made of them ----------
// Some realms on this map are confederations: many peoples who march together when it suits them. Each people has its own sheikh, if it is Arab,
// or muqaddam, if it is Amazigh or a town, and a measure of loyalty to whoever speaks for all of them. Loyalty decides what a people pays, whether it enlists,
// whether its sheikh rides with you, and whether it walks out.
// The Sous in 1510 is a special case. The sharif took his oath there and the land is his, but its peoples are measured in the same way.
// Names and towns follow Leo Africanus and Marmol where they help. Which small town belonged to which people is often a guess, and the figures are ours.
// id, n name, o name after “of”, ti s sheikh m muqaddam, g a known man (only used in his own years), tw towns, loy, am how fast loyalty wears off, m unit, at where men gather, feud, x text
const TRB=[
 {id:'plain',n:'Townsmen of the Sous plain',o:'the Sous plain',tw:['taroudant','tiyut'],loy:56,am:.1,m:'foot',at:'taroudant',x:'Sugar towns ruled by their own notables, who want the roads safe from the Arabs. They were the first to ask the sharif in.',x0:'Sugar towns ruled by their own notables, who want the roads safe from the Arabs.'},
 {id:'masat',n:'People of Massa',o:'Massa',tw:['massa'],loy:50,am:.1,m:'foot',at:'massa',x:'Three small towns at the mouth of the river, with a famous ribat. Portuguese traders had long come here to buy.'},
 {id:'jazula',n:'Jazula',o:'the Jazula',ti:'s',tw:['tamanart','tata','ifrane'],loy:44,am:.35,m:'jazula',at:'tamanart',g:'gazuli',feud:1,x:'Mountain people who live in unwalled villages and are forever at war with one another, except on market days.'},
 {id:'tagaw',n:'The three quarters of Tagawust',o:'Tagawust',tw:['tagawust'],loy:36,am:.3,m:'foot',at:'tagawust',feud:1,x:'The largest town of the Sous, split in three parties that hire Arabs against each other.'},
 {id:'hanshisa',n:'Hanshisa',o:'the Hanshisa',tw:[],loy:18,am:.5,m:'hanch',at:'massa',x:'Footmen of the western Atlas, one of whom is said to be worth two riders. The sharif has tried for them often.',x0:'Footmen of the western Atlas, one of whom is said to be worth two riders. They have never had a master.'},
 {id:'ilalan',n:'Ilalan',o:'the Ilalan',tw:[],loy:30,am:.35,m:'ljin',at:'tiyut',feud:1,x:'They have many horses and a silver mine, and have fought over the mine for as long as anyone remembers.'},
 {id:'arabs',n:'Arabs of the Sous',o:'the Arabs of the Sous',ti:'s',tw:[],loy:34,am:.45,m:'hcav',at:'taroudant',x:'Maqil horsemen who sell escorts and protection to the towns, and sometimes to both sides.'}];
const TRBH={SAA:{n:'Tribes of the Sous',x:'The land is yours. Its people decide how much that means.',ch:'the sharif',by:'War with Portugal, light taxes, piety and authority win them over. Peace with the Portuguese and heavy taxes lose them.'},
 SOU:{n:'Peoples of the Sous',x:'You speak for the Sous when the Sous agrees to be spoken for.'},HAH:{n:'Peoples of the Haha',x:'Every mountain has its own council, and every council its own opinion of you.'},DUK:{n:'Tribes of Dukkala',x:'The plain is rich, the walls are few, and each tribe has been offered money by somebody.'},
 SHA:{n:'Tribes of the Shawiya',x:'Tamasna was emptied twice in two centuries. The people who graze it now came from everywhere and obey whom they like.'},TFZ:{n:'Peoples of Tadla',x:'Town and tent need each other here and do not admit it.'},HSK:{n:'Peoples of Haskura',x:'Small towns of leather workers, farmers and lawyers, with mountaineers above them.'},
 HIN:{n:'Tribes of the High Atlas',x:'Your grandfathers were the first among the companions of the Mahdi. The other mountains remember that they were companions too.'},BSB:{n:'Peoples of the lower Draa',x:'The palms belong to the villages and the roads belong to the Arabs.'},TAF:{n:'Ksour and Arabs of Tafilalt',x:'Since the great city fell, every ksar has its own lord, its own coin and its own grudge.'},
 FIG:{n:'Ksour of Figuig',x:'The jamaa decides, when the ksour let it.'},MAQ:{n:'Bani Hassan',x:'One people on the genealogists’ page and a good many in the desert.'},TUA:{n:'Peoples of the Azawad and the Adrar',x:'They share the wells and nothing else.'},AGA:{n:'Tribes of the Air',x:'The Tuareg of the Air chose a sultan so that none of them would have to obey another.'}};
const TRBX={SAA:TRB,SOU:TRB.map(t=>({...t,x:t.x0||t.x,tw:t.tw.concat({plain:'tidsi',jazula:'akka',masat:'agadir'}[t.id]||[]),loy:t.id==='jazula'?72:t.loy})),
HAH:[
 {id:'naknafa',n:'Naknafa',o:'the Naknafa',tw:['tadnast','ighilin'],loy:68,am:.15,m:'hahag',at:'tadnast',x:'They hold the chief town of the Haha and think of the rest as neighbors.'},
 {id:'gard',n:'Ida u Gard',o:'the Ida u Gard',tw:['mogador'],loy:52,am:.25,m:'foot',at:'mogador',x:'Fishermen and herders behind the island. They see every sail first, and some of them trade with the ships.'},
 {id:'buzya',n:'Ida u Buzya',o:'the Ida u Buzya',tw:['tagtasa','ilawsughan','tagulit'],loy:46,am:.35,m:'hahag',at:'tagtasa',feud:1,x:'Villages on the heights that go to war over a path or a well.'},
 {id:'tanan',n:'Ida u Tanan',o:'the Ida u Tanan',tw:['adikis'],loy:38,am:.4,m:'hanch',at:'adikis',x:'The southern mountains, toward Agadir. Nobody has ever collected a tax there twice.'},
 {id:'aytd',n:'Ayt Dawud',o:'the Ayt Dawud',tw:['aytdawud'],loy:56,am:.15,m:'foot',at:'aytdawud',x:'Smiths, shoemakers and dyers, said to descend from Jews, and famous for arguing about the law.'},
 {id:'coast',n:'People of Tafadna and Tisagdalt',o:'Tafadna',tw:['tafadna','tisagdalt','tayyut'],loy:54,am:.2,m:'foot',at:'tafadna',x:'They keep a small harbor and the road to it, and feed every stranger who passes.'},
 {id:'ragraga',n:'Ragraga and Shiadma',o:'the Ragraga',g:'regraga',tw:['muridin'],loy:50,am:.3,m:'hahag',at:'muridin',x:'Followers of old saints north of the Iron Mountain, closer to Safi than to you.'}],
DUK:[
 {id:'sharq',n:'Sharqiya',o:'the Sharqiya',ti:'s',g:'maymun',tw:['boulaouane','subayt','tamarakust'],loy:54,am:.35,m:'lance',at:'boulaouane',feud:1,x:'The eastern half of Dukkala, along the Umm Rabi.'},
 {id:'gharb',n:'Gharbiya',o:'the Gharbiya',ti:'s',g:'gharbs',tw:['gharbiya','tit','mazagan'],loy:54,am:.35,m:'lance',at:'gharbiya',feud:1,x:'The western half, toward the ocean. They have been quarreling with the Sharqiya since before anyone wrote it down.'},
 {id:'abda',n:'Abda',o:'the Abda',ti:'s',g:'abdas',tw:['miatbir','aguz'],loy:46,am:.45,m:'lance',at:'miatbir',x:'Riders of the plain behind Safi, who sell to the Portuguese in the morning and raid them in the evening.'},
 {id:'amran',n:'Awlad Amran',o:'the Awlad Amran',ti:'s',g:'amrane',tw:['targadukkala'],loy:58,am:.3,m:'lance',at:'targadukkala',x:'Arabs who are hard to beat and harder to hold.'},
 {id:'shiad',n:'Shiadma of the Tansift',o:'the Shiadma',ti:'s',g:'bujuma',tw:[],loy:40,am:.45,m:'lance',at:'aguz',x:'Herders on both banks of the lower Tansift. They go with whoever is nearest.'},
 {id:'azam',n:'Townsmen of Azammur',o:'Azammur',tw:['azammur'],loy:50,am:.25,m:'foot',at:'azammur',feud:1,x:'Shad fishers and merchants, whose town is split in two parties. One of them always knows a Portuguese.'}],
SHA:[
 {id:'madyuna',n:'Madyuna',o:'the Madyuna',tw:['anfa'],loy:60,am:.25,m:'lance',at:'anfa',x:'Zanata who settled around the ruins of Anfa.'},
 {id:'zanata',n:'Zanata of Tamasna',o:'the Zanata',tw:['taghya'],loy:52,am:.3,m:'lance',at:'taghya',x:'An older people of the plain, with a saint’s tomb in the hills above them and lions in the woods around it.'},
 {id:'hawwara',n:'Hawwara',o:'the Hawwara',tw:[],loy:44,am:.4,m:'lance',at:'anfa',feud:1,x:'Led here by the old sultans to guard herds, they guard their own now.'},
 {id:'ziyayda',n:'Ziyayda',o:'the Ziyayda',ti:'s',tw:[],loy:36,am:.45,m:'hcav',at:'anfa',x:'Arabs who came into Tamasna behind the others and stayed.'}],
TFZ:[
 {id:'tafzan',n:'People of Tafza',o:'Tafza',g:'tafzaq',tw:['tafza'],loy:64,am:.2,m:'foot',at:'tafza',feud:1,x:'The market of all Tadla, where the merchants buy white burnouses. Two parties share the government by taking turns at throwing each other out.'},
 {id:'afzan',n:'People of Afza',o:'Afza',tw:['afza'],loy:52,am:.25,m:'foot',at:'afza',x:'Two miles from Tafza, and glad of every one of them.'},
 {id:'attab',n:'Ayt Attab',o:'the Ayt Attab',g:'attabk',tw:['aytattab'],loy:46,am:.3,m:'ljin',at:'aytattab',x:'A town on a high mountain that does not open its gates because someone asks.'},
 {id:'iyad',n:'Ayt Iyad',o:'the Ayt Iyad',tw:['aytiyad'],loy:50,am:.2,m:'foot',at:'aytiyad',x:'A small town among orchards, polite to everybody.'},
 {id:'jabirb',n:'Bani Jabir',o:'the Bani Jabir',ti:'s',g:'jabir',tw:[],loy:42,am:.45,m:'hcav',at:'tafza',x:'Arab horsemen of the plain. The towns pay them for protection, mostly from them.'},
 {id:'zuwayr',n:'Zuwayr',o:'the Zuwayr',ti:'s',tw:[],loy:36,am:.45,m:'hcav',at:'afza',x:'The other Arabs of the plain, who fight the Bani Jabir whenever there is nothing better to do.'},
 {id:'magran',n:'Mountaineers of Magran',o:'Magran',tw:[],loy:30,am:.4,m:'ljin',at:'aytattab',x:'They live in bark huts with their goats and come down when the snow does.'}],
HSK:[
 {id:'damnat',n:'People of Damnat',o:'Damnat',tw:['demnate'],loy:58,am:.25,m:'foot',at:'demnate',x:'Leather workers and a large Jewish quarter, on the road that every caravan from Marrakesh must take.'},
 {id:'madin',n:'People of Al-Madin',o:'Al-Madin',tw:['alamdin'],loy:54,am:.25,m:'foot',at:'alamdin',feud:1,x:'Merchants who would be rich if their neighbors did not keep stealing their caravans.'},
 {id:'jumua',n:'People of Al-Jumua',o:'Al-Jumua',tw:['aljumuah'],loy:50,am:.25,m:'foot',at:'aljumuah',feud:1,x:'They make bridles and saddles, and a lawsuit takes them only a day.'},
 {id:'tagud',n:'People of Tagudast',o:'Tagudast',tw:['tagudast'],loy:52,am:.2,m:'foot',at:'tagudast',x:'A town on a hilltop with good water, good peaches and a good opinion of itself.'},
 {id:'bizub',n:'People of Bizu',o:'Bizu',tw:['bizu'],loy:54,am:.2,m:'foot',at:'bizu',x:'Merchants who trade with Fez and with the Sudan, and send their sons to both.'},
 {id:'hill',n:'Haskura of the mountain',o:'the Haskura',tw:[],loy:34,am:.4,m:'bowm',at:'demnate',x:'A hundred villages in the snow. Their chiefs are forever at war with one another, and need many horses for it.',h:1}],
HIN:[
 {id:'hintata',n:'Hintata',o:'the Hintata',tw:['tinmal','jumuajadida'],loy:72,am:.15,m:'hasc',at:'marrakesh',x:'Your own people, from the highest mountain of all. They will follow you nearly anywhere and tell you so at every meal.'},
 {id:'gadmiwa',n:'Gadmiwa',o:'the Gadmiwa',tw:['amizmiz','imgiyan'],loy:50,am:.3,m:'ljin',at:'amizmiz',x:'Villages and olive groves along the foot of the mountain, robbed in turn by the Arabs and the Portuguese.'},
 {id:'asif',n:'Towns of the Asif al-Mal',o:'the Asif al-Mal',tw:['tashraft','tanassa','tamaglast'],loy:50,am:.25,m:'foot',at:'tashraft',x:'Gardens, water and very little wall. They pay whoever arrives first.'},
 {id:'siksawa',n:'Siksawa',o:'the Siksawa',tw:[],loy:34,am:.4,m:'bowm',at:'amizmiz',x:'Mountaineers with slings, who never come down and have never been brought down.'},
 {id:'hawzar',n:'Arabs of the plain',o:'the Arabs of the plain',ti:'s',tw:[],loy:36,am:.45,m:'hcav',at:'marrakesh',x:'They graze their camels up to the gates of Marrakesh and take toll on the road inside it.'}],
BSB:[
 {id:'sabih',n:'Bani Sabih',o:'the Bani Sabih',ti:'s',g:'sabihk',tw:['banisabih'],loy:68,am:.2,m:'hcav',at:'banisabih',x:'They hold the castle where the caravans from Timbuktu rest first.'},
 {id:'ktawi',n:'Villages of the Ktawa',o:'the Ktawa',tw:['ktawa'],loy:48,am:.3,m:'foot',at:'ktawa',x:'Date farmers who owe everyone something.'},
 {id:'tamgr',n:'People of Tamgrut',o:'Tamgrut',tw:['tamgrut'],loy:52,am:.2,m:'foot',at:'tamgrut',x:'A walled town with a market, a garrison and some learned men.'},
 {id:'salim',n:'Awlad Salim',o:'the Awlad Salim',ti:'s',tw:[],loy:36,am:.45,m:'lance',at:'ktawa',x:'Maqil Arabs who winter in the valley and trade with the Sudan.'}],
TAF:[
 {id:'sijil',n:'Ksour of Sijilmasa',o:'Sijilmasa',tw:['sijilmasa','tabuasamt','tanijiut','buinan'],loy:60,am:.3,m:'foot',at:'sijilmasa',feud:1,x:'Some hundreds of castles around the ruins of the city. Each has its party and ruins its neighbor’s canals when it can.'},
 {id:'khanagz',n:'Zanata of the Khanig',o:'the Khanig',tw:['khanig','garsalwin'],loy:50,am:.3,m:'foot',at:'garsalwin',x:'They hold the gorge of the Ziz and take a toll on every camel.'},
 {id:'matgh',n:'Matghara',o:'the Matghara',tw:['matghara'],loy:48,am:.3,m:'foot',at:'matghara',x:'Date growers and weavers, under a lord of their own.'},
 {id:'ratabb',n:'Ratab',o:'the Ratab',tw:['ratab'],loy:46,am:.3,m:'foot',at:'ratab',x:'White castles along fifty miles of river. Cowards to a man, says Leo, who had relatives nearby.',h:1},
 {id:'oases',n:'Oases of the west',o:'the western oases',tw:['farkala','tazarin','dades'],loy:42,am:.35,m:'ljin',at:'farkala',x:'Farkala, Dades and the small palm groves under the Atlas, where a stranger counts his horses at night.'},
 {id:'tabel',n:'People of Tabelbala',o:'Tabelbala',tw:['tabelbala'],loy:44,am:.2,m:'foot',at:'tabelbala',x:'Three castles in the middle of the desert, poor, and proud of their ostriches.'},
 {id:'husayn',n:'Awlad Husayn',o:'the Awlad Husayn',ti:'s',tw:[],loy:36,am:.5,m:'hcav',at:'sijilmasa',x:'Maqil Arabs who rule the country around the ksour and collect most of what it earns.'}],
FIG:[
 {id:'figz',n:'Zanaga',o:'the Zanaga',tw:['figuig'],loy:60,am:.25,m:'foot',at:'figuig',feud:1,x:'The largest ksar, whose water the others say is theirs.'},
 {id:'figw',n:'Wadaghir',o:'the Wadaghir',tw:[],loy:52,am:.3,m:'foot',at:'figuig',feud:1,x:'The learned ksar. They have been writing to sultans about the Zanaga for a very long time.'},
 {id:'gumi',n:'Bani Gumi',o:'the Bani Gumi',tw:['banigumi'],loy:44,am:.3,m:'foot',at:'banigumi',x:'Eight castles on a river, whose men go to Fez to work and come home to marry.'},
 {id:'wakdz',n:'People of Wakda',o:'Wakda',tw:['wakda','tiyut2'],loy:44,am:.3,m:'foot',at:'wakda',x:'Three castles on the road to the Sudan.'},
 {id:'umur',n:'Arabs of the steppe',o:'the Arabs of the steppe',ti:'s',tw:[],loy:36,am:.45,m:'hcav',at:'figuig',x:'They bring sheep and news, and take dates and an opinion.'}],
MAQ:[
 {id:'udaya',n:'Udaya',o:'the Udaya',ti:'s',tw:['wadan'],loy:60,am:.3,m:'lance',at:'wadan',x:'Lords of Wadan and of the desert between it and Walata.'},
 {id:'rahmana',n:'Rahmuna',o:'the Rahmuna',ti:'s',tw:['tishit'],loy:48,am:.35,m:'lance',at:'tishit',x:'They winter around Tishit and have little besides.'},
 {id:'shinqit',n:'Scholars of Shinqit',o:'Shinqit',tw:['chinguetti'],loy:56,am:.15,m:'foot',at:'chinguetti',x:'Sanhaja who traded the sword for the pen and the caravan.'},
 {id:'barabish',n:'Barabish',o:'the Barabish',ti:'s',tw:[],loy:40,am:.45,m:'lance',at:'wadan',x:'Camel riders who escort the caravans to Timbuktu, or rob them, depending on the terms.'},
 {id:'dulaym',n:'Awlad Dulaym',o:'the Awlad Dulaym',ti:'s',tw:[],loy:32,am:.5,m:'hcav',at:'wadan',feud:1,x:'They own little but courage and other people’s camels.'}],
TUA:[
 {id:'adagh',n:'Tuareg of Tadmakkat',o:'Tadmakkat',ti:'s',tw:['tadmakka'],loy:62,am:.3,m:'lance',at:'tadmakka',x:'They camp beside a city that has been empty for some two hundred years, and keep its name.'},
 {id:'arawn',n:'People of Arawan',o:'Arawan',tw:['arawan'],loy:50,am:.2,m:'foot',at:'arawan',x:'Ahmad ag Adda of the Kel es-Suq began this village after the Askias had destroyed his home in the Adrar. It has a well, a saint and every caravan from the salt mines.'},
 {id:'kunta',n:'Barabish of the Azawad',o:'the Barabish',ti:'s',tw:[],loy:36,am:.45,m:'lance',at:'arawan',x:'Arabs who carry the salt. The Awlad Abd al-Rahman among them pitch their tents behind Taghaza, and their sheikh Isa ibn Sulayman shelters whom he likes.'}],
AGA:[
 {id:'itisan',n:'Itesen',o:'the Itesen',ti:'s',tw:['agadez'],loy:62,am:.3,m:'lance',at:'agadez',feud:1,x:'They say that they brought the first sultan from far away, and that they can take him back.'},
 {id:'gress',n:'Kel Geres',o:'the Kel Geres',ti:'s',tw:['tadeliza'],loy:48,am:.4,m:'lance',at:'tadeliza',feud:1,x:'Riders of the western valleys.'},
 {id:'away',n:'Isandalan',o:'the Isandalan',ti:'s',tw:['assode'],loy:44,am:.4,m:'lance',at:'assode',x:'One of the peoples who chose the first sultan about 1405. Which valleys they held in 1591 is a guess.'},
 {id:'ingal',n:'People of In-Gall',o:'In-Gall',tw:['ingal'],loy:52,am:.2,m:'foot',at:'ingal',x:'Date growers and salt boilers who speak a kind of Songhai.'}]};
for(const f in TRBX)for(const t of TRBX[f]){t.f=f;t.k=f==='SAA'?t.id:f+'_'+t.id}
const TBN=(v,f)=>v<15?'About to rise':v<30?'Goes its own way':v<60?'Keeps its own counsel':v<80?'Follows '+(TRBH[f]&&TRBH[f].ch||'the head of the realm'):'Sworn to '+(TRBH[f]&&TRBH[f].ch||'the head of the realm');
const trbA=(f='SAA')=>!!(S&&S.trb&&S.mode==='conquest'&&TRBX[f]&&S.trb[TRBX[f][0].k]&&S.facs[f]&&S.facs[f].alive!==0);
const trbF=f=>trbA(f)?TRBX[f]:[];
const trbOf=c=>trbF(c.own).find(t=>t.tw.includes(c.id))||null;
const trbL=t=>S.trb[t.k].loy;
// what reaches the head of the realm of a town's taxes and grain
const trbM=c=>{const t=trbOf(c);if(!t)return 1;const v=trbL(t);return t.f==='SAA'?v>=60?1:v>=30?.55:.12:v>=60?1:v>=30?(t.f===S.player?.75:.9):.3};
// the man who speaks for a people: one whom the sources name, if these are his years, and otherwise an office
const trbK=t=>{const g=t.g&&GEN[t.g];return g&&g.f.includes(t.f)&&g.y0<=S.year&&g.y1>=S.year&&!((S.gd[t.g]||0)>=9000)&&t.g!==leadOf(t.f,S.y0)?t.g:'shk_'+t.k};
function trbMan(t){const k=trbK(t);if(k[3]==='_'&&!GEN[k]&&!S.xg[k]){const h=hashN(k),st=[1,1,0,0,0],c=t.m==='hcav'||UT[t.m]&&UT[t.m].cat==='cav'?1:0;st[c]+=1+h%3;st[1-c]+=(h>>3)%2;st[4]=(h>>5)%2;S.xg[k]={k,n:(t.ti==='s'?'Sheikh of ':'Muqaddam of ')+t.o,cu:FAC[t.f].cult,f:[t.f],st,sk:['ambush','van','guide','rally','stone','ghazi'][(h>>7)%6],note:`Speaks for ${t.o}. Unnamed in the sources, so he carries his office`,cap:1}}return k}
const trbMen=f=>trbF(f).filter(t=>trbL(t)>=60).map(trbMan);
function trbInit(f){if(!TRBX[f]||!F(f)||f==='SAA'&&S.date!==1)return;S.trb=S.trb||{};for(const t of TRBX[f])if(!S.trb[t.k])S.trb[t.k]={loy:t.loy,cd:{},b:t.loy<30?0:t.loy<60?1:2}}
function trbStart(){S.trb=null;for(const f in TRBX)if(S.facs[f])trbInit(f)}
const trbTown=t=>S.cities.find(c=>c.id===t.at&&c.own===t.f)||S.cities.find(c=>t.tw.includes(c.id)&&c.own===t.f)||(t.f!=='SAA'?cities(t.f)[0]:null);
function trbShift(n,f='SAA'){for(const t of trbF(f))S.trb[t.k].loy=clamp(trbL(t)+n,0,100)}
function trbTurn(f){if(!TRBX[f])return;if(!trbA(f))trbInit(f);if(!trbA(f))return;const T=TRBX[f],sa=f==='SAA',p=F(f),me=f===S.player,hw=sa?F('POR')&&atWar('SAA','POR'):enemies(f).some(e=>FAC[e].r==='C');
 if(sa){const ag=S.cities.find(c=>c.id==='agadir');if(ag&&ag.own==='SAA'&&!S.ext.trbA){S.ext.trbA=1;trbShift(16);if(me)news('Agadir is taken, and the sheikhs of the Sous come down one after another to say that they never doubted it.',1)}}
 for(const t of T){const s=S.trb[t.k],base=(p.baraka-42)/110+(p.auth-50)/130+[.35,0,-.6,-1.2][p.tax];const d=sa?(hw?.3:-.35)+base-t.am*.45+(S.ext.trbA?.2:0):(hw?.25:0)+base-t.am*.3+(t.loy-s.loy)*.012;s.loy=clamp(s.loy+d*.6,me?0:28,100);
  const b=s.loy<30?0:s.loy<60?1:2;if(me&&b!==s.b)news(b>s.b?b===2?`${t.n}: they follow you now, pay in full and will send men when called. ${G(trbMan(t)).n} is ready to ride with you.`:`${t.n}: they have begun to listen, and some of the tithe arrives.`:b===0?`${t.n}: they go their own way. Hardly anything is paid, and nobody there will serve you.`:`${t.n}: they no longer send all that they owe.`,b<s.b?1:0);s.b=b;
  if(s.loy<40){const k=trbK(t),u=S.units.find(u=>u.g===k&&u.f===f);if(u&&k!==leadOf(f,S.y0)){delete u.g;if(me)news(`${G(k).n} has taken his own men and gone home.`,1)}}
  if(me&&s.loy<15&&rnd()<.06){const c=S.cities.find(c=>t.tw.includes(c.id)&&c.own===f&&(sa||c.id!==FAC[f].cap&&cities(f).length>1));if(c){for(const q of S.cities)if(q===c||q.grp===c.id){q.own='REB';q.q=null}const o=OCC[c.i];if(o&&o.f===f){OCC[c.i]=null;S.units.splice(S.units.indexOf(o),1)}mk('REB',t.ti==='s'?'lance':'levy',c.i);c.un=20;s.loy=24;p.auth=clamp(p.auth-4,0,100);UI.dirty();UI.log(`${c.n} shuts its gates`,c.i,[f],1);news(`${t.n}: they have shut the gates of ${c.n} and will not have your collectors back.`,1);chkDead(f)}
   else{const g=Math.min(30,Math.max(0,p.gold))|0;p.gold-=g;s.loy+=6;const c=trbTown(t);if(c)c.un=clamp(c.un+8,0,100);news(`${t.n}: they have come down and plundered a caravan of yours. ${g} gold is gone.`,1)}}}
 // the computer looks after its sheikhs too
 if(!me){const lo=T.slice().sort((a,b)=>trbL(a)-trbL(b))[0];if(rnd()<.06)for(const k of['feast','preach'])if(TACT[k].ok(p,S.trb[lo.k],lo)){trbDo(f,lo.id,k);break}if(enemies(f).length&&rnd()<(sa?.05:.02)){const t=T.find(t=>TACT.call.ok(p,S.trb[t.k],t));if(t)trbDo(f,t.id,'call')}}}
const tcd=(s,k)=>Math.max(0,(s.cd[k]||0)-S.turn);
const TACT={
 feast:{n:'Robes and a feast',d:'50 gold. +12 loyalty. Once in 6 months',ok:(p,s)=>p.gold>=50&&!tcd(s,'feast'),f:(p,s)=>{p.gold-=50;s.loy+=12;s.cd.feast=S.turn+6}},
 preach:{n:'Send the preachers',d:'5 taqwa. +9 loyalty. Once in 6 months',ok:(p,s)=>p.baraka>=12&&!tcd(s,'preach'),f:(p,s)=>{p.baraka-=5;s.loy+=9;s.cd.preach=S.turn+6}},
 judge:{n:'Settle their feud',d:'5 authority. +15 loyalty. Once in 12 months',show:t=>t.feud,ok:(p,s,t)=>!!t.feud&&p.auth>=20&&!tcd(s,'judge'),f:(p,s)=>{p.auth-=5;s.loy+=15;s.cd.judge=S.turn+12}},
 call:{n:'Call their men',d:'A company without pay in advance. \u221214 loyalty. Needs 60 loyalty. Once in 24 months',ok:(p,s,t)=>s.loy>=60&&!tcd(s,'call')&&!!trbTown(t),f:(p,s,t)=>{const c=trbTown(t),h=spawnHex(c,t.m);if(h<0)return;const u=mk(t.f,t.m,h,{});if(u)u.mv=0;s.loy-=14;s.cd.call=S.turn+24}}};
function trbDo(f,id,k){const t=trbF(f).find(t=>t.id===id);if(!t)return false;const p=F(f),s=S.trb[t.k];if(!TACT[k].ok(p,s,t))return false;TACT[k].f(p,s,t);s.loy=clamp(s.loy,0,100);s.b=s.loy<30?0:s.loy<60?1:2;return true}
