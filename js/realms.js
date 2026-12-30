// ---------- The realms of the Sudan and the Sahara, the Mzab and the corsairs ----------
Object.assign(RELN,{G:'Ancestral faiths'});
[['MAL','Empire of Mali','Mali','#c4571f','so','M','niani','The oldest crown on the Niger. The gold fields, the road to the Gambia and the name are left. The north is gone.'],
['JNN','Jenne','Jenne','#3f9d8a','so','M','jenne','A merchant city between two arms of the river. It boasts that it has never been taken.'],
['MSN','Fulani of Masina','Masina','#8fae3c','so','M','masina','Herdsmen of the flood plain under their Ardos, who pay when they must.'],
['DIA','Kingdom of Diara','Diara','#b98a5a','so','M','diara','The Diawara of Kingui, between Mali and the desert.'],
['GAL','Soninke of Galam','Galam','#c06a7a','so','M','tuabu','River towns of the upper Senegal, close to the gold of Bambuk.'],
['JOL','Jolof Empire','Jolof','#4f7fc0','so','M','thieng','The Buurba rules the lands between the Senegal and the Gambia, and his vassals on the coast have begun to trade for themselves.'],
['FUT','Futa Toro','Futa Toro','#6fb04a','so','M','gede','Koli Tenguella and his Denianke hold the valley of the Senegal.'],
['WLO','Walo','Walo','#7f9fd8','so','M','jurbel','The country at the mouth of the Senegal.'],
['CAY','Cayor and Baol','Cayor','#d98fb0','so','M','mboul','The Damel broke the power of the Jolof at Danki in 1549 and keeps the coast.'],
['SRR','Sine and Saloum','Sine','#a55fa0','so','G','kahone','Serer kingdoms of the salt creeks.'],
['KAA','Kaabu','Kaabu','#8c5a2c','so','G','kansala','Once the western province of Mali, now its own master.'],
['MOS','Mossi of Wagadugu','Mossi','#b0413e','so','G','wagadugu','Horsemen of the upland south of the bend. Neither Mali nor Songhai has ever ruled them.'],
['YAT','Mossi of Yatenga','Yatenga','#d2694a','so','G','gursi','The northern Mossi, who have ridden as far as Walata.'],
['GUR','Gurma','Gurma','#7c6bb0','so','G','nungu','Kin of the Mossi on the right bank of the Niger.'],
['BRG','Borgu','Borgu','#5d8c74','so','G','bussa','Bussa and its sister towns. Songhai has never kept a foothold there.'],
['YAU','Yauri','Yauri','#9c8f3a','so','M','yauri','A small walled kingdom on an island reach of the Niger.'],
['KEB','Kebbi','Kebbi','#c99a2e','so','M','surame','Kanta was a captain of the Askia until he was refused his share of the spoils.'],
['ZAM','Zamfara','Zamfara','#6d9a8f','so','M','dutsi','Hunters turned kings, on the road between Kebbi and Katsina.'],
['GOB','Gobir','Gobir','#cf7f3f','so','M','lalle','The northern shield of the Hausa lands against the Tuareg.'],
['KTS','Katsina','Katsina','#3f8fb0','so','M','katsina','The southern gate of the desert road. Its merchants see everything twice, once coming and once going.'],
['KNO','Kano','Kano','#2f6fa8','so','M','kano','Walls, dye pits and a market that Muhammad Rumfa laid out himself.'],
['DAU','Daura','Daura','#8fb0c8','so','M','daura','The mother of the Hausa towns, and too small to be anything else.'],
['BRM','Biram','Biram','#a8a05a','so','M','garungabas','The oldest and smallest of the seven, on the road to Bornu.'],
['ZAZ','Zazzau','Zazzau','#b05a86','so','M','zaria','The southernmost Hausa kingdom, rich in horses and in captives. Queen Amina is remembered here for her walls.'],
['KAN','Kanem-Bornu','Bornu','#5a4aa0','so','M','ngazargamu','The house of Sayf has ruled around Lake Chad for some five hundred years. It lost Kanem, and means to have it back.'],
['BUL','Bulala of Kanem','Bulala','#a04a5a','so','M','njimi','They drove the Sayfawa out of Njimi in the fourteenth century.'],
['MDR','Mandara','Mandara','#6a8a3a','so','G','kerawa','Horse breeders and iron workers under the mountains.'],
['KOT','Kotoko towns','Kotoko','#c8b45a','so','G','logone','Walled towns of the lower Logone, each with its own prince.'],
['AGA','Sultanate of Agadez','Agadez','#3a5f7d','de','M','agadez','The Tuareg of Air chose themselves a sultan so that nobody would have to obey another clan.'],
['MZB','Ibadis of the Mzab','Mzab','#e0d3a0','de','M','ghardaia','Five walled towns in a desert valley, governed by a council of scholars.']
].forEach(a=>{FAC[a[0]]={n:a[1],s:a[2],c:a[3],cult:a[4],r:a[5],cap:a[6],d:a[7]}});
FAC.PIR={n:'Corsairs',s:'Corsairs',c:'#1d1d22',cult:'ma',r:'M',cap:'',d:'Captains without a king.'};
FAC.MAQ.cap='wadan';FAC.TUA.cap='arawan';FAC.TUA.d='Veiled lords of the central Sahara, who live by guiding caravans and by not guiding them.';
`burama|Uli of Mali|so|MAL|1460|1481|2,3,0,1,1|stone|Mansa Uli, called the second by historians
mahmud2|Mansa Mahmud|so|MAL|1481|1559|2,3,0,1,1|stone|Mansa of Mali who sent letters to the king of Portugal asking for help
jennekoi|Lord of Jenne|so|JNN|1460|1473|3,2,0,2,1|stone|The Jenne-koi. His name is not certain
ardo|Ardo of Masina|so|MSN|1460|1603|2,3,0,0,1|ambush|Chief of the Fulani of Masina. Unnamed in the sources
fama|Fama of Diara|so|DIA|1460|1603|2,3,0,0,1|van|Unnamed in the sources
tunka|Tunka of Galam|so|GAL|1460|1603|2,2,0,0,1|gold|Unnamed in the sources
buurba|Buurba Jolof|so|JOL|1460|1549|2,4,0,0,1|van|Ruler of the Jolof. The lists of names and dates do not agree
buurba2|Buurba Jolof|so|JOL|1550|1603|2,3,0,0,1|van|Ruler of what was left after Danki
koli|Koli Tenguella|so|FUT|1490|1537|3,5,0,0,3|van|Led the Fulani into Futa Toro and founded the Denianke dynasty
satigi|Satigi of Futa Toro|so|FUT|1537|1603|2,4,0,0,1|van|One of the Denianke rulers. Unnamed here
brak|Brak of Walo|so|WLO|1540|1603|2,2,0,1,1|rally|Unnamed in the sources
damel|Amari Ngone Sobel|so|CAY|1549|1593|3,4,0,0,2|moon|The victor of Danki and the first Damel to be master of Cayor
buur|Buur Saloum|so|SRR|1494|1603|2,2,0,1,1|rally|Unnamed here
kaabum|Mansa of Kaabu|so|KAA|1530|1603|3,3,0,0,1|ambush|Unnamed in the sources
moghon|Mogho Naba|so|MOS|1460|1603|3,4,0,0,1|van|King of Wagadugu. The dates of the lists are uncertain
nasere|Naba Nasere|so|YAT|1460|1490|3,5,0,0,2|van|Raided Timbuktu’s country and Walata, and was beaten by Sonni Ali in 1483. The dates are uncertain
yatnaba|Yatenga Naba|so|YAT|1491|1603|2,4,0,0,1|van|Unnamed here
nunbado|Nunbado of Gurma|so|GUR|1460|1603|2,3,0,0,1|stone|Unnamed in the sources
bussak|King of Bussa|so|BRG|1460|1603|3,3,0,0,1|ambush|Unnamed in the sources
yauk|Sarkin Yauri|so|YAU|1460|1603|2,2,0,0,1|stone|Unnamed in the sources
kanta|Muhammadu Kanta|so|KEB|1510|1561|4,4,0,0,4|siege|Threw off Songhai in 1516 and built Surame. He died of a wound on the way home from beating Bornu
kebk|Kanta of Kebbi|so|KEB|1562|1603|3,3,0,0,2|stone|One of the heirs of Muhammadu Kanta
zamk|Sarkin Zamfara|so|ZAM|1460|1603|2,3,0,0,1|ambush|Unnamed in the sources
gobk|Sarkin Gobir|so|GOB|1460|1603|3,3,0,0,1|stone|Unnamed in the sources
korau|Muhammadu Korau|so|KTS|1445|1495|3,3,0,0,2|gold|First Muslim king of Katsina, builder of its palace
katk|Sarkin Katsina|so|KTS|1496|1603|2,3,0,0,1|gold|Unnamed here. The lists disagree
rumfa|Muhammad Rumfa|so|KNO|1463|1499|3,3,0,0,2|gold|Extended the walls of Kano, founded the Kurmi market and built the palace that still stands
kisoki|Muhammad Kisoki|so|KNO|1509|1565|3,4,0,0,2|van|“Energetic, austere, warlike and powerful”, says the Kano Chronicle
kanok|Sarkin Kano|so|KNO|1566|1603|2,3,0,0,1|stone|One of the later kings of the Chronicle
daurak|King of Daura|so|DAU|1460|1603|1,2,0,0,1|rally|Unnamed in the sources
biramk|Sarkin Biram|so|BRM|1460|1603|1,2,0,0,1|rally|Unnamed in the sources
zazk|Sarkin Zazzau|so|ZAZ|1460|1535|2,3,0,0,1|van|Unnamed here
amina|Amina of Zazzau|so|ZAZ|1536|1610|4,5,0,0,4|siege|Warrior princess of Zazzau. Her dates are disputed: some place her in the fifteenth century, others at the end of the sixteenth
aligaji|Ali Gaji|so|KAN|1465|1503|4,4,0,0,2|rally|Ended the civil wars of Bornu and founded Ngazargamu
katakar|Idris Katakarmabe|so|KAN|1503|1526|4,4,0,0,3|siege|Took Njimi back from the Bulala, more than a century after it was lost
mainame|Mai Muhammad|so|KAN|1526|1563|3,4,0,0,2|van|Mai of Bornu between the two Idrises
alooma|Idris Alooma|so|KAN|1564|1603|5,4,3,0,4|siege|Pilgrim and reformer, who brought gunners from Tripoli and walled camps to the wars around Lake Chad
bulalak|Sultan of the Bulala|so|BUL|1460|1603|2,4,0,0,1|ambush|Unnamed here
mandk|Tliksé of Mandara|so|MDR|1460|1603|2,3,0,0,1|stone|Unnamed in the sources
kotok|Mai of Logone|so|KOT|1460|1603|2,2,0,1,1|stone|Unnamed in the sources
agadk|Sultan of Agadez|de|AGA|1460|1603|2,4,0,0,1|guide|Unnamed here
halqa|Sheikh of the Halqa|de|MZB|1460|1603|2,1,0,0,1|rally|Speaker of the council of scholars
ishaq1|Askia Ishaq I|so|SON|1539|1549|4,4,0,2,3|van|Refused al-Araj the salt mines of Taghaza and sent two thousand Tuareg to plunder the Draa instead
mgao|Muhammad Gao|so|SON|1583|1592|3,3,0,1,1|gold|Made Askia by the army after Bamba, and killed by Mahmud ibn Zarqun soon afterwards
nuh|Askia Nuh|so|SON|1583|1599|4,3,0,1,3|ambush|Seven years of war from the swamps of Dendi
mansp|Mansur ibn Abd al-Rahman|ma|SAA|1594|1596|4,4,2,0,3|van|Third pasha of the Sudan. He beat Nuh in 1595 and died the next year, some said of poison
musaa|Askia Musa|so|SON|1529|1531|3,3,0,1,1|ambush|Overthrew his blind old father and killed most of his brothers`.split('\n').forEach(l=>{const a=l.split('|');GEN[a[0]]={k:a[0],n:a[1],cu:a[2],f:a[3].split(','),y0:+a[4],y1:+a[5],st:a[6].split(',').map(Number),sk:a[7],note:a[8]}});
capPool.so=['Captain Sadiq','Captain Uthman','Captain Musa','Captain Bukar','Captain Ali'];
Object.assign(WIKI,{koli:'Koli Tenguella',damel:"Amari Ngoone Sobel Fall",kanta:'Kanta Kotal',korau:'Muhammad Korau',rumfa:'Muhammad Rumfa',kisoki:'Muhammad Kisoki',amina:'Amina of Zazzau',katakar:'Idris III Katagarmabe',alooma:'Idris Alooma',ishaq1:'Askia Ishaq I',nuh:'Askia Nuh',mgao:'Muhammad Gao',musaa:'Askia Musa'});
Object.assign(WREL,{nasere:'Yatenga',mahmud2:'Mali Empire',aligaji:'Ngazargamu',jennekoi:'Djenné',bulalak:'Bilala people',mandk:'Mandara Kingdom',buurba:'Jolof Empire',buurba2:'Jolof Empire'});
const SLEAD={SON:['sonni','askia','ishaq1','askiad','ishaq'],MAL:['burama','mahmud2','mahmud2','mahmud4','mahmud4'],JNN:['jennekoi'],KAN:['aligaji','katakar','mainame','alooma','alooma'],KNO:['rumfa','kisoki','kisoki','kanok','kanok'],KTS:['korau','katk','katk','katk','katk'],ZAZ:['zazk','zazk','amina','amina','amina'],KEB:['kebk','kanta','kanta','kebk','kebk'],FUT:[0,'koli','satigi','satigi','satigi'],JOL:['buurba','buurba','buurba','buurba2','buurba2'],CAY:[0,0,0,'damel','damel'],YAT:['nasere','yatnaba','yatnaba','yatnaba','yatnaba']};
for(const f in SLEAD)SLEAD[f].forEach((g,k)=>{if(g)LEAD[k][f]=g});
GEN.kebk.y0=1460;
// who is bound to whom in the Sudan
const SBOND=[
{war:[['SON','JNN'],['SON','YAT'],['KAN','BUL']],vas:[['MSN','SON'],['YAU','KEB'],['DAU','KTS'],['GAL','MAL']],truce:[],tr:[['KNO','KAN'],['KTS','AGA'],['SON','JNN']],rel:[['SON','MAL',-25],['SON','TUA',-45],['SON','MOS',-40],['KNO','KTS',-35],['KNO','ZAZ',-20],['MAL','JOL',10],['MAL','POR',10],['JOL','POR',15],['MAQ','POR',5],['KAN','KNO',10],['MAQ','TUA',-10]]},
{war:[['SON','AGA'],['KAN','BUL']],vas:[['MSN','SON'],['DIA','SON'],['KEB','SON'],['KTS','SON'],['GOB','SON'],['ZAM','SON'],['DAU','KTS'],['YAU','KEB'],['KNO','SON']],truce:[],tr:[['KNO','KAN'],['KTS','AGA']],rel:[['SON','MAL',-30],['SON','KEB',-20],['SON','BRG',-40],['FUT','JOL',-45],['FUT','SON',-40],['KNO','ZAZ',-25],['SON','MOS',-30],['MAL','POR',15],['JOL','POR',20],['KNO','SON',-20]]},
{war:[['SON','MAL'],['KEB','KAN']],vas:[['MSN','SON'],['DIA','SON'],['DAU','KTS'],['YAU','KEB'],['GOB','KEB'],['ZAM','KEB'],['AGA','SON'],['BUL','KAN']].slice(0,7),truce:[],tr:[['KNO','KAN']],rel:[['SON','KEB',-45],['KNO','KTS',-45],['FUT','JOL',-40],['MAL','POR',15],['SON','BRG',-35],['KAN','AGA',-30],['KNO','KEB',-30]]},
{war:[['KAN','KOT'],['KNO','KTS']],vas:[['MSN','SON'],['DIA','SON'],['DAU','KTS'],['YAU','KEB'],['BUL','KAN']].slice(0,4),truce:[],tr:[['KNO','ZAZ']],rel:[['KAN','OSM',10],['SON','KEB',-25],['CAY','JOL',-50],['KAN','AGA',-40],['KAN','MDR',-30],['SON','MOS',-25],['MAL','SON',-30],['ZAZ','KNO',-40]]},
{war:[['SAA','SON'],['KNO','KTS']],vas:[['DAU','KTS'],['YAU','KEB'],['MDR','KAN']],truce:[],tr:[],rel:[['MSN','SON',-30],['MAL','SON',-15],['MAL','SAA',-20],['TUA','SON',-35],['TUA','SAA',15],['MAQ','SAA',10],['CAY','JOL',-50],['KEB','SON',-25],['KEB','SAA',5],['KAN','SAA',5]]}];
SBOND.forEach((b,k)=>{for(const x of['war','vas','truce','tr','rel']){const L=BOND[k][x];for(const e of b[x])if(!L.some(q=>q[0]===e[0]&&q[1]===e[1]||q[0]===e[1]&&q[1]===e[0]))L.push(e)}});
Object.assign(PURSE[0],{SON:[120,60,20,5,-10],MAL:[-20,20,0,-15,0],KAN:[-60,0,0,-5,10],KNO:[120,40,10,8,15]});
Object.assign(PURSE[1],{SON:[260,80,30,15,30],KAN:[60,20,10,10,10]});Object.assign(PURSE[2],{SON:[180,60,20,-5,-10],KEB:[80,20,20,15,0]});Object.assign(PURSE[3],{SON:[260,90,20,8,15],KAN:[180,40,60,15,20]});Object.assign(PURSE[4],{KAN:[120,30,50,12,20],SON:[60,60,0,-15,-10],MAL:[20,30,0,-5,10]});
HOST[0].push('SON timbuktu shorse shorse cwar arch 1','SON gao rguard shorse koyra 1');HOST[1].push('SON gao stand stand shorse sknight 1','SON timbuktu tbkt arch 1');HOST[2].push('SON gao stand shorse sknight arch 1');HOST[3].push('SON gao stand shorse shorse arch 1','KAN ngazargamu bmusk bmusk bornq 1');HOST[4].push('KAN ngazargamu bmusk bornq 1');
Object.assign(RULER[1],{SON:'Askia Muhammad'});
Object.assign(WORD[0],{SON:'Timbuktu has been yours for three years and hates you for it. Jenne is behind its water and its walls. You have a fleet, a cavalry and no patience.',MAL:'The north is lost. The gold, the Gambia and a very long memory are left.',KAN:'The civil war is over because you won it. You need a capital, and one day Njimi.',KNO:'You have a wall to extend, a market to found and a friend in Katsina who is not a friend.',JNN:'They say the city has never been taken. Sonni Ali’s boats are on their way to find out.'});
Object.assign(WORD[1],{SON:'You have been to Mecca and come home a caliph. From the salt of Taghaza to the walls of Katsina people know your tax collectors by name.',KEB:'You are a captain of the Askia, and he forgot your share after the last war. That was a mistake.',KAN:'Njimi has been in the hands of the Bulala for more than a hundred years. Your cavalry is ready.'});
Object.assign(WORD[2],{SON:'The empire is whole, and your brothers are the only danger in it. A letter has come from Marrakesh about salt.',KEB:'Surame has seven gates and no overlord. Songhai has tried, and Bornu will.'});
Object.assign(WORD[3],{SON:'Askia Dawud has ruled for twenty-seven years, copied out the Quran and filled the granaries. He will not live forever.',KAN:'You have been to Mecca and come back with gunners. Nobody around the lake has seen anything like it.',KNO:'Katsina is at the gates again. So are you, at theirs.'});
Object.assign(WORD[4],{MAL:'Songhai is about to break. Jenne lies open to whoever comes first. A last mansa might still do it.',KAN:'The west is on fire. The lake is calm, and the gunners are yours.'});
const SON_D='The great power of the Niger bend. Salt, gold, scholars, a river fleet and tens of thousands of horsemen, but no gunpowder.';FAC.SON.d=SON_D;
// the realms of the Sudan proper, and those of the west. Their troops are in the West African tree of utree.js
const SUDX='AGA BRG BRM BUL DAU GOB GUR KAN KEB KNO KOT KTS MDR MOS MSN YAT YAU ZAM ZAZ'.split(' '),MALX='CAY DIA FUT GAL JNN JOL KAA SRR WLO'.split(' ');
LOCALS.so.push('slight');
SUDF.clear();for(const f of [...SUDX,...MALX,'SON','MAL','TUA','MAQ'])SUDF.add(f);SUDF.delete('MZB');

// harbors that lived from raiding, with the years in which they did, how bold they were, and a line on the evidence
const DENS=[
{c:'tetouan',lo:-5.28,la:35.62,n:'Tetouan',y:[1490,1590],q:2,x:'Its river, the Martil, sent out raiders for a century, first under Al-Mandri, then under Sayyida al Hurra.'},
{c:'badis',lo:-4.3,la:35.25,n:'Badis',y:[1490,1564],q:1,x:'Leo saw the galleys built here, and Spain took the rock in front of it twice to stop them.'},
{c:'targa',lo:-4.98,la:35.45,n:'Targa',y:[1472,1564],q:1,x:'A nest of small boats across from Málaga.'},
{c:'larache',lo:-6.22,la:35.22,n:'Larache',y:[1500,1610],q:1,x:'Its bar kept the big ships out.'},
{c:'sale',lo:-6.9,la:34.08,n:'Salé',y:[1600,1700],q:3,x:'The exiles of Hornachos made it the terror of the Channel. From 1627 it called itself a republic.'},
{c:'algiers',lo:3.0,la:36.85,n:'Algiers',y:[1516,1700],q:3,x:'The largest fleet of all.'},
{c:'cherchell',lo:2.15,la:36.68,n:'Cherchell',y:[1500,1700],q:1,x:'Settled by exiles from Spain who knew the coast they were raiding.'},
{c:'hunayn',lo:-1.68,la:35.24,n:'Hunayn',y:[1500,1534],q:1,x:'Spain destroyed it in 1534 for this reason.'}];
const hidePir=()=>{const f=S.facs;const v=S.pir||(S.pir={gold:200,grain:200,arms:50,baraka:30,auth:50,learn:0,tech:{},cd:{},won:{},wfx:{},mods:[],alive:1,jihad:0,pol:0,tax:1,fl:2});Object.defineProperty(f,'PIR',{value:v,enumerable:false,configurable:true,writable:true})};
const pirLoss=c=>{if(!S.pirAt||!FAC[c.own]||FAC[c.own].r!=='C')return 0;return Math.min(.6,(S.pirAt[c.id]||0)*.25)};
// each month: new captains put to sea, and whoever lies off a Christian harbor robs it
function pirTurn(){if(S.kind==='s')return;const y=S.year,ships=S.units.filter(u=>u.f==='PIR');for(const d of DENS){if(y<d.y[0]||y>d.y[1])continue;const c=S.cities.find(c=>c.id===d.c);if(c?FAC[c.own].r==='C':!(d.c==='algiers'&&y>=1529&&S.home.OSM))continue;const mine=ships.filter(u=>u.den===d.c).length;if(mine>=d.q||rnd()>.05*d.q)continue;const h=M.place(d.lo,d.la,{sea:1,no:i=>OCC[i]||M.riv[i]===2});if(h<0||M.dist(h,M.ll(d.lo,d.la))>12)continue;const u=mk('PIR','xebec',h,{as:d.c==='algiers'?'OTT':'WAT'});u.den=d.c}
 S.pirAt={};for(const u of S.units)if(u.f==='PIR'){let b=null,bd=5;for(const c of S.cities)if(c.port&&!c.grp&&FAC[c.own].r==='C'){const q=M.dist(u.i,c._hb>=0?c._hb:c.i);if(q<bd){bd=q;b=c}}if(b){S.pirAt[b.id]=(S.pirAt[b.id]||0)+1;if(rnd()<.18){const n=8+rnd()*50|0,g=Math.min(20,Math.max(0,F(b.own).gold))|0;F(b.own).gold-=g;b.un=clamp(b.un+3,0,100);const d=DENS.find(d=>d.c===u.den);UI.log(`Corsairs of ${d?d.n:'the coast'} land near ${b.n} and carry off ${n} people`,b.i,[b.own],1);if(b.own===S.player)news(`Corsairs of ${d?d.n:'the coast'} have landed near ${b.n}: ${n} people and ${g} gold are gone.`,0)}}
   if(rnd()<.02)kill(u)}}

Object.assign(SHAKEN[0],{JNN:.55,SON:1.1});Object.assign(SHAKEN[2],{POR:.85});Object.assign(SHAKEN[1],{POR:.95});Object.assign(SHAKEN[4],{SON:.72});
// what a player of the Sudan reads before the start
const SIN5=['Sonni Ali has held Timbuktu for three years, and his boats lie before Jenne. Mali has lost the north but not its pride, Bornu has just ended a long civil war, and Kano is about to become the greatest market between the Niger and Lake Chad.',
'Askia Muhammad is a pilgrim, a caliph and the strongest man in the Sudan. His governors sit from the salt mines of Taghaza to the borders of the Hausa lands, and one of his captains is counting his grievances.',
'Four Askias have come and gone in twelve years. Ishaq has the throne now and will keep it by any means. A letter about salt has come from Marrakesh. In Kebbi, Kanta has built a city of seven walls and pays nobody.',
'Askia Dawud has given Songhai the longest peace it will ever know. By Lake Chad, Idris Alooma has come home from Mecca with musketeers. The jolof lands have been broken in pieces since the day of Danki.',
'A Moroccan army has taken Taghaza and is crossing the last of the desert with guns that nobody south of it has ever faced. The Askia is gathering tens of thousands of men at Tondibi.'].map(t=>t.replace('jolof','Jolof'));
const SIT5=[
[['Who rules','Songhai holds the river from Dendi to Lake Débo. Mali keeps the upper Niger, the gold country and the Gambia. The Jolof rule the coast. The Hausa kings are strongest at home, and the Bulala sit in Njimi, the old capital of Kanem.'],['War and peace','Sonni Ali besieges Jenne and fights the Mossi and the Tuareg in between. Bornu and the Bulala have been at war for a century.'],['Arms','Heavy horse in quilted cotton and mail, light horse with javelins, poisoned arrows, and fleets of canoes. There are no guns at all.'],['Money','Salt from Taghaza, gold from Bambuk and Bure, copper from Air, horses from the north and captives going the other way. The Portuguese buy at Arguin.'],['What is uncertain','The names and dates of many rulers come from king lists written down much later. The game says so on their pages.']],
[['Who rules','Songhai is at its widest. Agadez pays it, and Leo, who passes through in these years, says that Kano, Katsina and Zazzau have been humbled too. Modern historians doubt some of this.'],['War and peace','The Askia’s brother holds the west against Mali and against Tengella the Fulani. Bornu has just won Njimi back, or is about to.'],['Arms','Songhai has a standing army now. Everyone else still calls up the villages.'],['Money','A horse worth ten ducats in Europe sells for forty or fifty in Gao. Books, says Leo, bring more than any other goods.'],['What is uncertain','The date of the conquest of Hausaland rests on Leo and on later chronicles that do not agree.']],
[['Who rules','Ishaq rules Songhai, Kanta rules Kebbi and collects from the Hausa towns, and Koli’s heirs rule Futa Toro. The Jolof still have their empire, for a few more years.'],['War and peace','Marrakesh claims Taghaza. Dawud, the Askia’s brother, will soon be in the palace of Mali.'],['Arms','Horse and bow. Kebbi has learned to fight behind walls.'],['Money','The Portuguese have drawn some of the gold to the coast, but the caravans still go north every year.'],['What is uncertain','Whether Kebbi held Kano and Katsina, or only taxed them now and then.']],
[['Who rules','Dawud in Gao, Idris Alooma in Bornu, Amina in Zazzau if the tradition has her dates right, and the Damel in Cayor.'],['War and peace','Kano and Katsina fight nearly every year. Bornu is subduing the walled towns around the lake one at a time.'],['Arms','Bornu has musketeers, trained by Turks. Nobody else has more than a few guns.'],['Money','The royal farms of Songhai feed the army. Bilma’s salt feeds Bornu’s treasury.'],['What is uncertain','The reign of Idris Alooma is dated from 1564 or from about 1570, depending on the historian.']],
[['Who rules','Ishaq II has won a civil war and lost half his army in it. Mansa Mahmud waits on the upper Niger. Bornu is at the height of its power.'],['War and peace','Judar Pasha is a month away from the river with some 4,000 men, eight cannon and a great many camels.'],['Arms','Guns on one side only.'],['Money','Taghaza is lost. The miners will open a new pit further south, at Taoudenni.'],['What is uncertain','How large the army of Songhai was. The chronicles say anything from 30,000 to over 100,000.']]];
