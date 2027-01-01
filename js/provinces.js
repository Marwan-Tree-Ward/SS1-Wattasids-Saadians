// ---------- Conquest: the designer's table of Moroccan cities ----------
// province: id:Name:level[F]  (first = provincial capital, F = a separate fort stands beside the city)
const PROVS={
Haha:'tadnast:Tadnast:3F mogador:Mogador:1 tafadna:Tafadna:2 tagtasa:Tagtasa:1 tagulit:Tagulit:1 adikis:Adikis:1 ighilin:Ighilinghighil:1',
Sous:'taroudant:Taroudant:4 agadir:Agadir:3F tagawust:Tagawust:3 massa:Massa:2 tiyut:Tiyut:2 tidsi:Tidsi:2',
Marrakesh:'marrakesh:Marrakesh:5F amizmiz:Amizmiz:1 tashraft:Tashraft:1',
Dukkala:'azammur:Azammur:3 safi:Safi:3 mazagan:Mazagan:3 aguz:Aguz:2 tit:Tit:2 gharbiya:Al-Gharbiya:2 miatbir:Miat_Bir:1 boulaouane:Bulawan:2',
'Haskura/Damnat':'demnate:Damnat:3 alamdin:Alamdin:1 aljumuah:Al-Jumua:1 tagudast:Tagudast:1 bizu:Bizu:1',
Tadla:'tafza:Tafza:3 afza:Afza:1 aytattab:Ayt_Attab:1 aytiyad:Ayt_Iyad:1',
Tamasna:'anfa:Anfa:1 rabat:Rabat:3',
Fez:'fez:Fez:6 meknes:Meknes:4F sale:Salé:4 almamura:Al-Mamura:1 zarhun:Mulay_Idris_Zarhun:1',
Azghar:'ksar:Ksar_el-Kebir:3 larache:Larache:3',
Habt:'ceuta:Ceuta:4 tangier:Tangier:4 asilah:Asilah:3F tetouan:Tetouan:3 ksarseghir:Ksar_es-Seghir:2',
Rif:'badis:Badis:3 chaouen:Chefchaouen:3 tijisasa:Tijisasa:1 targa:Targa:2 aljabha:Al-Jabha:1',
Gart:'melilla:Melilla:3 majjuja:Majjuja:2 ghassasa:Ghassasa:2 tazuta:Tazuta:1',
Hawz:'taza:Taza:3 debdou:Dubdu:3 guercif:Guercif:3 safru:Safru:2 tawrirt:Tawrirt:2 mazdagha:Mazdagha:1 garsalwin:Garsalwin:1',
'Jazula & Draa':'tagmadert:Tagmadart:2 banisabih:Bani_Sabih:2 ifrane:Ifran:2 akka:Akka:2',
Tafilalt:'sijilmasa:Sijilmasa:2F khanig:Khanig:1 matghara:Matghara:1 ratab:Ratab:1 tabelbala:Tabelbala:2 dades:Tudgha:1 farkala:Farkala:1 tazarin:Tazarin:1 banigumi:Bani_Gumi:1 wakda:Wakda:1 figuig:Figuig:2',
Tuat:'tuat:Tamentit:2F tasabit:Tasabit:2 timimoun:Timimoun:1'};
// levels that depend on the start date (1471, 1515, 1541, 1578)
const LVD={mazagan:[1,2,3,3],agadir:[1,3,2,3],tetouan:[1,3,3,3],chaouen:[1,2,3,3],tadnast:[3,1,1,2],larache:[3,2,3,3],melilla:[3,2,2,3],ghassasa:[2,1,1,1],tit:[2,1,1,1],azammur:[3,3,2,2],safi:[3,3,2,3]};
const FFROM={agadir:1}; // the fort is only there from this start date on
// ruins still standing in the period, after Leo Africanus. They hold no garrison and pay no tax
const RUINS=[['Tazuta',-3.02,35.2,'Destroyed long ago in a war of the Marinids. A captain born in Granada will rebuild it after 1506.'],['Aghmat',-7.8,31.42,'Once a rival of Marrakesh. Now wolves, foxes and a hermit with his followers.'],['Al-Mansuriya',-7.25,33.75,'Its people fled when the Portuguese destroyed Anfa. The walls still stand.'],['Nukhayla',-7.1,33.3,'Pieces of town wall and one tall minaret, where farmers leave their tools under a saint’s protection.'],['Adandun',-6.95,32.95,'Overturned pillars and a few broken houses by an iron-red stream.'],['Fanzara',-6.55,33.98,'An Almohad town emptied by the war of Said. Its springs still run.'],['Al-Mazamma',-3.85,35.2,'Capital of the Rif in the days of Nakur. Only the walls remain.'],
['Walili',-5.55,34.07,'The Roman city of the first Idris, which people call Pharaoh’s Palace. Latin letters are cut in the walls.'],['Al-Basra',-5.75,34.8,'Summer seat of the Idrisids. Walls and wild gardens.'],['Ayn al-Hallu',-7.05,33.62,'A small dead town among marshes and cherry trees. Leo thought the Romans built it.'],['Bani Tawda',-5.2,34.5,'Only the wall is left, with marble tombs of forgotten nobles.'],['Agla',-4.95,34.55,'Broken houses on the Ouergha, still a weekly market.'],['Mergo',-5.4,34.62,'A hilltop with Latin inscriptions among the stones.'],['Humar',-5.93,35.37,'A weavers’ town, empty since the Portuguese took Asilah.']];
// off the map for now: nothing standing, or not confirmed for the period
const PENDING=['Al-Jumua (Marrakesh)','Al-Jumua (Azghar)','Conta','Zarfa','Bashar','Sharwin','In Salah'];
// positions and owners in 1471, 1515, 1541, 1578 for the places that were not on the map before
const NEWC=`tafadna|-9.821|31.096|p|HAH|HAH|SAA|SAA
tagtasa|-9.45|30.95||HAH|HAH|SAA|SAA
tagulit|-9.66|31.52||HAH|HAH|SAA|SAA
adikis|-9.62|31.4||HAH|HAH|SAA|SAA
ighilin|-9.3|30.94||HAH|HAH|SAA|SAA
tagawust|-9.9|29.05||SOU|SOU|SAA|SAA
tiyut|-8.7|30.35||SOU|SAA|SAA|SAA
tidsi|-8.4|30.5||SOU|SAA|SAA|SAA
amizmiz|-8.25|31.217||HIN|HIN|SAA|SAA
tashraft|-8.42|31.61||HIN|HIN|SAA|SAA
aguz|-9.333|32.033|p|DUK|DUK|SAA|SAA
tit|-8.7|33.0|p|DUK|POR|SAA|SAA
gharbiya|-8.8|32.68||DUK|DUK|SAA|SAA
miatbir|-8.85|32.3||DUK|DUK|SAA|SAA
alamdin|-7.09|31.76||HIN|HIN|SAA|SAA
aljumuah|-6.98|31.96||HIN|HIN|SAA|SAA
tagudast|-7.13|31.93||HIN|HIN|SAA|SAA
bizu|-7.05|32.083||HIN|HIN|SAA|SAA
tafza|-6.33|32.33||ZEN|WAT|WAT|SAA
afza|-6.5|32.25||ZEN|WAT|WAT|SAA
aytattab|-6.708|32.11||ZEN|ZEN|ZEN|SAA
aytiyad|-6.798|32.2||ZEN|ZEN|ZEN|SAA
rabat|-6.84|34.0|p|WAT|WAT|WAT|SAA
almamura|-6.6|34.25|p|WAT|WAT|WAT|SAA
zarhun|-5.52|34.12||IDR|WAT|WAT|SAA
ksarseghir|-5.56|35.84|p|POR|POR|POR|SAA
tijisasa|-4.93|35.3|p|CHE|CHE|CHE|SAA
targa|-5.02|35.4|p|CHE|CHE|CHE|SAA
aljabha|-4.66|35.21|p|WAT|WAT|WAT|SAA
majjuja|-3.21|35.17||WAT|WAT|WAT|SAA
ghassasa|-3.088|35.278|p|WAT|CAS|WAT|SAA
guercif|-3.35|34.23||WAT|WAT|WAT|SAA
safru|-4.83|33.83||IDR|WAT|WAT|SAA
tazuta|-3.02|35.2||WAT|WAT|WAT|SAA
tawrirt|-2.9|34.41||ZAY|WAT|WAT|SAA
mazdagha|-5.05|33.75||IDR|WAT|WAT|SAA
garsalwin|-4.5|32.35||TAF|TAF|SAA|SAA
banisabih|-5.6|29.95|d|DRA|SAA|SAA|SAA
khanig|-4.35|32.1|d|TAF|TAF|SAA|SAA
matghara|-4.42|31.93|d|TAF|TAF|SAA|SAA
ratab|-4.3|31.62|d|TAF|TAF|SAA|SAA
tabelbala|-3.25|29.4|d|TAF|TAF|SAA|SAA
farkala|-5.0|31.5|d|TAF|TAF|SAA|SAA
tazarin|-5.57|30.8|d|TAF|TAF|SAA|SAA
banigumi|-2.2|30.95|d|FIG|FIG|FIG|FIG
wakda|-2.2|31.65|d|FIG|FIG|FIG|FIG
tasabit|-.2|28.35|d|TUA|TUA|TUA|TUA
timimoun|.24|29.26|d|TUA|TUA|TUA|TUA`;
const FORTN={tadnast:'Kasbah of Tadnast',agadir:'Fort of Agadir',marrakesh:'Kasbah of Marrakesh',meknes:'Kasbah of Meknes',asilah:'Castle of Asilah',sijilmasa:'Fort of Sijilmasa',tuat:'Fort of Tamentit'};
const LVN=['','Village','Town','Large town','City','Great city','Capital'],LVT=[0,1,1,2,3,4,4],LVW=[0,60,90,130,180,240,300],LVG=[0,8,13,20,29,41,56],LVR=[0,10,14,18,23,28,33];
const CONQ=(()=>{const nw=Object.fromEntries(NEWC.split('\n').map(l=>{const a=l.split('|');return[a[0],{lon:+a[1],lat:+a[2],port:a[3]==='p',des:a[3]==='d',r:'M',own:a.slice(4)}]}));const out=[],seen=new Set();
 for(const p in PROVS)PROVS[p].split(' ').forEach((e,j)=>{const[id,n,l]=e.split(':'),b=nw[id]||CBY[id];if(!b)throw Error('no place '+id);seen.add(id);const lv=+l[0];const c={...b,id,n:n.replace(/_/g,' '),lv,tier:LVT[lv],prov:p,seat:!j};out.push(c);
  if(id==='fez')out.push({...CBY.fasjadid,lv:3,tier:2,prov:p,grp:'fez'});if(l[1]==='F')out.push({...c,id:'f_'+id,n:FORTN[id],lon:c.lon+.12,lat:c.lat-.12,port:false,lv:3,tier:2,seat:false,grp:id,fort:1})});
 // Iberia, Tlemcen and Algiers, the Sahara and the Sudan are provisional: the old four sizes stretched over six
 const drop=['dila','moulouya','tadla','fasjadid'];for(const c of CITIES)if(!seen.has(c.id)&&!drop.includes(c.id)){const lv=['lisbon','granada','tlemcen'].includes(c.id)?6:c.tier+1;out.push({...c,lv,tier:LVT[lv],prov:null})}return out})();
const IBER=new Set('lisbon santarem evora beja lagos tavira sevilla cadiz huelva gibraltar cordoba jaen badajoz toledo ciudadreal murcia cartagena valencia alicante ibiza granada malaga almeria ronda'.split(' '));
const UNPLAY=['GRA','ARA','TBK']; // on the map or at court, but not to be played
const unplay=(f,k)=>UNPLAY.includes(f)||k===4&&(f==='OSM'||f==='CAS'); // in 1591 the sultan and Philip II are left to the computer. Games begun as them still load

// before the empire (1471, 1515, 1541) nothing south of the Noon and the Draa is on the map
const SOUTH=new Set('tuat tasabit timimoun marpequena laspalmas tenerife lanzarote taghaza walata araouane timbuktu gao kidal arguin ouadane saguia'.split(' '));
const PNAME={fez:'Fas al-Bali',fasjadid:'Fas al-Jadid'}; // the two walled towns that make up Fez
