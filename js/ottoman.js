// ---------- 1591: the three Ottoman provinces of the Maghreb, their neighbors, and the empire behind them ----------
// Everything here belongs to the start of 1591 only. Events and missions for it are in ottoman2.js, links in wiki.js, sources in sources.js and notes.js.
// Who was governed from Constantinople: since 1587 Algiers, Tunis and Tripoli each received a pasha from the capital for three years.
// The game gives Tunis and Tripoli to the empire itself, and keeps Algiers as a subject with a government of its own, because its soldiers and captains already decided most things there.
// In October 1591 the soldiers of Tunis did the same. From then on Tunis is a realm of its own as well (see tunisCoup in ottoman2.js).
[['TUN','Regency of Tunis','Tunis','#d0553a','ot','M','tunis','Since the soldiers broke into the council in 1591, the pasha signs and the dey decides. The Friday prayer still names the sultan.'],
['KUK','Kingdom of Kuku','Kuku','#4f8f5a','ma','M','kuku','The house of Ibn al-Qadi rules the high Jurjura. It has fought beside the Turks of Algiers, and against them, and can be at the gates of Algiers in two days.'],
['ABB','Kingdom of Bani Abbas','Bani Abbas','#a8763a','ma','M','qalaabbas','A rock with a town on it, and the Iron Gates on the only road from Algiers to Constantine. Ahmed Amokrane has just outlasted a siege by fifteen thousand men.'],
['TGR','Sultanate of Tuggurt','Tuggurt','#c9a04a','de','M','tuggurt','The Bani Jallab rule the palm groves of Wadi Righ. Since 1552 they send Algiers a tribute, when Algiers looks.'],
['WRG','Sultanate of Wargla','Wargla','#8f7a3a','de','M','wargla','The last great oasis before the Sudan. Its sultan reigns, and its councils decide. It has owed Algiers a tribute since 1552.'],
['SHB','Shabbiya','Shabbiya','#6f9a4a','ma','M','arqu','A Sufi brotherhood that once ruled Kairouan, and since then lives in the saddle. Abd al-Samad leads the tribes between Constantine and the Jarid against whatever pasha there is.'],
['FZN','Sultanate of Fezzan','Fezzan','#b5622f','de','M','murzuq','The Awlad Muhammad rule the oases on the road from Tripoli to Bornu. They lost them to a Turkish bey in 1577, and got them back a few years later when the garrison was killed.'],
['GHD','Jamaa of Ghadames','Ghadames','#d9b27a','de','M','ghadames','One town, one spring and merchants in every market from Tripoli to Kano. It pays whoever can reach it, and few can.'],
['NFS','Jabal Nafusa','Nafusa','#7f8f9f','ma','M','jadu','Ibadi villages on the edge of the escarpment south of Tripoli. Each has its sheikhs, and together they have the mountain.'],
['AZJ','Azjar Tuareg','Azjar','#4f6a8f','de','M','ghat','Under the Imanan, whom the Arabs call sultans, they hold Ghat and the wells between Fezzan and the Air.'],
['AWJ','Jamaa of Awjila','Awjila','#c08f5f','de','M','awjila','Three palm groves in the emptiest part of the road between Fezzan and Egypt. Its people guide the pilgrims.'],
['TBK','Tabarka of the Lomellini','Tabarka','#c0455a','ib','C','tabarka','An island fort a stone’s throw from the shore. The Lomellini of Genoa hold it from the king of Spain and fish for coral under the guns of everybody.']
].forEach(a=>{FAC[a[0]]={n:a[1],s:a[2],c:a[3],cult:a[4],r:a[5],cap:a[6],d:a[7]}});
const MINOR91=[];
// men of the capital, who never came to the Maghreb themselves in these years: only the Ottoman player has them
const COURT91=new Set('murad suleiman sinanp ferhad ibrahimpd cigala venezia2'.split(' '));
const NAFF=new Set('TUN KUK ABB TGR WRG SHB FZN GHD NFS AZJ AWJ TBK'.split(' '));
const in91=()=>typeof S!=='undefined'&&S&&S.mode==='conquest'&&S.date===4;
// in 1591 the empire stands on the map itself, so it needs other words than in 1541 and 1576
{const d0=FAC.OSM.d,d1=FAC.OTT.d,put=(f,k,a,b)=>Object.defineProperty(FAC[f],k,{get:()=>in91()?b:a,set(){},enumerable:true,configurable:true});
put('OSM','d',d0,'Sultan Murad III appoints the pashas of Tunis and Tripoli himself, and sends one to Algiers too. His own cities lie far to the east. Most of their wealth goes to the borders of Persia and Hungary.');
put('OTT','d',d1,'The westernmost province of the empire. A pasha arrives from Constantinople every three years. The janissaries and the captains of the sea are already here, and were here before him.');
put('OTT','s','Ottomans','Algiers');put('OSM','cap','','constantinople')}
// id|name|lon|lat|flags (p harbor, d oasis, o open, ~ roughly placed, h a home city of the empire, seen only by the Ottoman player)|faith|size|owner
const NAFT=`constantine|Constantine|6.61|36.365||M|5|OTT
bona|Bona|7.76|36.9|p|M|3|OTT
bijaya|Bijaya|5.08|36.75|p|M|4|OTT
jijel|Jijel|5.77|36.82|p|M|2|OTT
qull|Al-Qull|6.57|37.0|po|M|2|OTT
astura|Astura|6.88|36.9|po~|M|1|OTT
dellys|Tadallis|3.91|36.915|p|M|2|OTT
mila|Mila|6.26|36.45||M|2|OTT
satif|Satif|5.41|36.19||M|1|OTT
zammura|Zammura|4.83|36.27||M|1|OTT
burjhamza|Burj Hamza|3.9|36.38||M|1|OTT
naqaus|Naqaus|5.61|35.56||M|2|OTT
tibissa|Tibissa|8.12|35.4||M|2|OTT
biskra|Biskra|5.73|34.85|d|M|3|OTT
tulqa|Tulqa|5.38|34.72|d|M|2|OTT
sidiuqba|Sidi Uqba|5.9|34.75|do|M|1|OTT
dusan|Dusan|5.1|34.61|d|M|1|OTT
kuku|Kuku|4.43|36.58||M|3|KUK
sahrij|Jumaa al-Sahrij|4.35|36.68|o|M|2|KUK
azaffun|Azaffun|4.42|36.9|po|M|1|KUK
qalaabbas|Qala of Bani Abbas|4.68|36.27||M|4|ABB
majjana|Majjana|4.67|36.13|o|M|1|ABB
msila|Masila|4.54|35.7||M|2|ABB
aqbu|Aqbu|4.53|36.46|o|M|1|ABB
busaada|Bu Saada|4.18|35.21|d~|M|1|ABB
tuggurt|Tuggurt|6.06|33.1|d|M|4|TGR
tamasin|Tamasin|6.02|33.02|d|M|2|TGR
mghayyar|Al-Mughayyar|5.92|33.95|do|M|1|TGR
wargla|Wargla|5.33|31.95|d|M|4|WRG
ngusa|Naqusa|5.31|32.14|d|M|1|WRG
arqu|Jabal Arqu|7.95|35.05|~|M|3|SHB
tizagraran|Tizagraran|7.15|34.95|o~|M|1|SHB
tabarka|Tabarka|8.76|36.96|p|C|2|TBK
tunis|Tunis|10.17|36.8|p|M|5|OSM
halqwadi|Halq al-Wadi|10.305|36.82|p|M|1|OSM
banzart|Banzart|9.87|37.27|p|M|3|OSM
ghar|Ghar al-Milh|10.19|37.17|po|M|1|OSM
baja|Baja|9.18|36.73||M|3|OSM
kaf|Al-Kaf|8.71|36.17||M|3|OSM
urbus|Al-Urbus|8.95|36.05||M|1|OSM
hammamat|Hammamat|10.62|36.4|p|M|2|OSM
nabil|Nabil|10.74|36.45|o|M|1|OSM
qalibiya|Qalibiya|11.1|36.85|p|M|2|OSM
qayrawan|Kairouan|10.1|35.68||M|4|OSM
susa|Susa|10.64|35.83|p|M|3|OSM
munastir|Munastir|10.83|35.78|p|M|3|OSM
mahdiyat|Mahdia|11.06|35.5|po|M|2|OSM
safaqis|Safaqis|10.76|34.73|p|M|3|OSM
maharis|Al-Maharis|10.5|34.53|p|M|1|OSM
qabis|Qabis|10.1|33.88|pdo|M|2|OSM
hamma|Al-Hamma|9.8|33.89|d|M|2|OSM
qafsa|Qafsa|8.78|34.42|d|M|3|OSM
tawzar|Tawzar|8.13|33.92|d|M|3|OSM
nafta|Nafta|7.88|33.87|do|M|2|OSM
nafzawa|Nafzawa|8.97|33.7|do|M|1|OSM
jarba|Jarba|10.86|33.88|p|M|3|OSM
tripoli|Tripoli|13.19|32.9|p|M|4|OSM
tajura|Tajura|13.35|32.88|p|M|2|OSM
janzur|Janzur|13.02|32.82|o|M|1|OSM
zuwara|Zuwara|12.08|32.93|p|M|1|OSM
gharyan|Gharyan|13.02|32.17|o|M|2|OSM
masallata|Masallata|14.03|32.6|o|M|1|OSM
zlitan|Zlitan|14.57|32.47|o|M|1|OSM
misrata|Misrata|15.09|32.38|po|M|2|OSM
taworgha|Tawargha|15.08|32.02|do|M|1|OSM
baniwalid|Bani Walid|14.0|31.76|do|M|1|OSM
jadu|Jadu|12.03|31.95||M|2|NFS
yafran|Yafran|12.53|32.06|o|M|1|NFS
nalut|Nalut|10.98|31.87||M|1|NFS
ghadames|Ghadames|9.5|30.13|d|M|3|GHD
daraj|Daraj|10.45|30.17|do|M|1|GHD
murzuq|Murzuq|13.92|25.92|d|M|3|FZN
zawila|Zawila|15.12|26.17|d|M|2|FZN
sabha|Sabha|14.43|27.04|d|M|1|FZN
taraghin|Taraghin|14.43|25.93|d|M|1|FZN
jarma|Jarma|13.07|26.53|d|M|1|FZN
birak|Birak|14.27|27.55|do|M|1|FZN
sukna|Sukna|15.78|29.07|d|M|1|FZN
waddanf|Waddan of Fezzan|16.14|29.16|d|M|1|FZN
qatrun|Al-Qatrun|14.63|24.93|do|M|1|FZN
ghat|Ghat|10.18|24.96|d|M|2|AZJ
awjila|Awjila|21.29|29.11|dh|M|2|AWJ
constantinople|Constantinople|28.96|41.01|ph|M|6|OSM
edirne|Edirne|26.56|41.49|h|M|5|OSM
gelibolu|Gallipoli|26.67|40.41|ph|M|3|OSM
bursa|Bursa|29.06|40.18|h|M|5|OSM
iznik|Iznik|29.72|40.43|h|M|2|OSM
izmit|Izmit|29.93|40.77|ph|M|2|OSM
kutahya|Kütahya|29.98|39.42|h|M|3|OSM
ankara|Ankara|32.86|39.94|h|M|3|OSM
konya|Konya|32.48|37.87|h|M|4|OSM
manisa|Manisa|27.43|38.61|h|M|3|OSM
izmir|Smyrna|27.14|38.42|ph|M|2|OSM
antalya|Antalya|30.7|36.89|ph|M|3|OSM
alanya|Alanya|32.0|36.54|ph|M|2|OSM
sakiz|Chios|26.14|38.37|ph|C|3|OSM
midilli|Mytilene|26.55|39.11|ph|C|2|OSM
marmaris|Marmaris|28.27|36.85|ph|M|1|OSM
rhodes|Rhodes|28.22|36.44|ph|M|3|OSM
istankoy|Kos|27.29|36.89|ph|M|1|OSM
baf|Paphos|32.42|34.76|ph|C|1|OSM
nicosia|Nicosia|33.36|35.17|h|C|3|OSM
selanik|Salonica|22.94|40.63|ph|M|4|OSM
kavala|Kavala|24.41|40.94|ph|M|2|OSM
yenisehir|Larissa|22.42|39.64|h|M|3|OSM
yanya|Ioannina|20.85|39.67|h|C|3|OSM
preveze|Preveza|20.75|38.96|ph|M|1|OSM
avlonya|Vlorë|19.49|40.47|ph|M|2|OSM
dirac|Durrës|19.45|41.32|ph|M|1|OSM
inebahti|Lepanto|21.83|38.39|ph|M|2|OSM
atina|Athens|23.73|37.98|h|C|3|OSM
egriboz|Negroponte|23.6|38.46|ph|M|3|OSM
mora|Patras|21.73|38.25|ph|C|2|OSM
anabolu|Nafplio|22.8|37.57|ph|M|2|OSM
moton|Modon|21.7|36.82|ph|M|2|OSM
benefse|Monemvasia|23.04|36.69|ph|C|2|OSM
misir|Cairo|31.26|30.05|h|M|6|OSM
iskenderiye|Alexandria|29.9|31.2|ph|M|3|OSM
rashid2|Rosetta|30.42|31.4|ph|M|3|OSM
dimyat|Damietta|31.81|31.42|ph|M|3|OSM
mahalla|Al-Mahalla|31.17|30.97|h|M|3|OSM
fayyum|Fayyum|30.84|29.31|h|M|2|OSM
minya|Minya|30.75|28.1|h|M|2|OSM
asyut|Asyut|31.18|27.18|h|M|3|OSM
jirja|Jirja|31.9|26.34|h|M|2|OSM`;
for(const l of NAFT.split('\n')){const a=l.split('|'),F0=a[4];if(a.length!==8||CONQ5.some(c=>c.id===a[0]))throw Error('town '+l);CONQ5.push({id:a[0],n:a[1],lon:+a[2],lat:+a[3],port:F0.includes('p'),des:F0.includes('d'),open:F0.includes('o'),rough:F0.includes('~'),r:a[5],lv5:[0,0,0,0,+a[6]],own5:['OSM','OSM','OSM','OSM',a[7]],prov:null,naf:1,...(F0.includes('h')?{hm:1}:{})})}
for(const id of 'astura satif zammura burjhamza sidiuqba dusan azaffun majjana aqbu busaada mghayyar ngusa tizagraran halqwadi ghar urbus nabil maharis nafzawa janzur zuwara masallata zlitan taworgha baniwalid yafran nalut daraj sabha taraghin jarma birak sukna waddanf qatrun istankoy marmaris preveze dirac baf'.split(' '))MINOR91.push(id);
Object.assign(QUART,{tunis:2,constantine:1,constantinople:6,misir:5,edirne:2,bursa:2,selanik:2});
// Roads, drawn over the country like the others
const NAFR=`algiers burjhamza aqbu bijaya
burjhamza 4.5,36.18 majjana satif mila constantine
algiers dellys azaffun bijaya jijel qull astura bona
dellys sahrij kuku
majjana qalaabbas
majjana zammura
majjana msila busaada
constantine qull
constantine bona tabarka
constantine 7.7,36.2 kaf
constantine naqaus biskra
naqaus msila
msila medea
biskra tulqa dusan busaada
biskra sidiuqba tizagraran arqu tibissa
constantine tibissa kaf
biskra mghayyar tuggurt tamasin wargla
wargla ngusa tuggurt
tuggurt 7.0,33.45 nafta tawzar qafsa
nafta nafzawa hamma qabis
kaf urbus qayrawan
kaf baja tunis
baja tabarka
tunis banzart
tunis ghar banzart
tunis halqwadi
tunis hammamat susa munastir mahdiyat safaqis maharis qabis
hammamat nabil qalibiya
susa qayrawan qafsa
qayrawan 9.6,35.2 tibissa
tawzar hamma
qabis 10.5,33.35 zuwara janzur tripoli tajura masallata zlitan misrata taworgha
tripoli gharyan yafran jadu nalut ghadames
gharyan baniwalid sukna waddanf
jadu 11.3,31.0 daraj ghadames
sukna 15.0,28.3 sabha murzuq
birak sabha
jarma sabha
jarma murzuq
murzuq taraghin zawila
murzuq qatrun 14.1,23.9 segedin
jarma 11.6,25.6 ghat
ghadames 10.0,27.6 ghat
ghat 9.3,22.6 assode
wargla 7.2,31.2 ghadames
wargla 3.6,30.7 1.6,29.9 timimoun
taworgha 16.6,31.15 19.4,30.3 20.1,30.8 21.0,32.3 23.0,32.4 25.2,31.55 27.3,31.25 iskenderiye
zawila 18.0,27.4 awjila 25.5,29.2 29.0,29.9 misir
waddanf 18.4,28.9 awjila
20.1,30.8 awjila
iskenderiye rashid2 dimyat
iskenderiye mahalla misir
dimyat mahalla
misir fayyum minya asyut jirja
constantinople 27.9,41.15 edirne
edirne 25.4,41.1 kavala selanik
edirne gelibolu
constantinople izmit iznik bursa kutahya
iznik 30.9,40.0 ankara
kutahya 31.0,38.6 konya
ankara konya
konya antalya
konya alanya antalya
bursa 28.0,39.6 manisa izmir
izmir 27.85,37.8 marmaris
selanik yenisehir egriboz atina
yenisehir yanya avlonya dirac
yanya preveze inebahti
atina 23.0,37.93 anabolu benefse
mora moton
mora 22.6,37.95 atina
selanik 21.3,41.0 20.1,41.1 dirac`;
{const C={};for(const c of CONQ5)C[c.id]=[c.lon,c.lat];for(const l of NAFR.split('\n')){const r=l.split(' ').map(k=>{const p=C[k]||(k.includes(',')?k.split(',').map(Number):null);if(!p)throw Error('road '+k);return p});r.naf=1;ROADS2.push(r)}}
// what stood in the towns (letters as in towns.js)
Object.assign(BLD5,{
constantine:'K Kasbah of Constantine;M Great Mosque;B Janissary barracks;S Market of the wool and grain merchants;T Tanneries above the gorge;A Gardens on the Rummal',
bona:'M Mosque of Sidi Abu Marwan;K Kasbah of Bona;H Anchorage of the coral boats;S Friday market',
bijaya:'K Kasbah;K Burj Mussa;H Shipyard;M Great Mosque',jijel:'K Castle on the rock;H Harbor',qull:'H Harbor of the Genoese;S Hides and wax',tibissa:'K Byzantine walls',mila:'M Mosque of Sidi Ghanim;K Byzantine walls',
dellys:'H Harbor;M Great Mosque',naqaus:'M Mosque of the Seven Sleepers;A Walnut groves',biskra:'K Turkish fort;A Palm groves;B Garrison',tulqa:'Z Zawiya of Tulqa;A Palm groves',sidiuqba:'Z Shrine of Uqba ibn Nafi',
kuku:'P House of Ibn al-Qadi;M Mosque of Kuku;F Powder mills',sahrij:'S Friday market;A Springs',azaffun:'H Landing place',
qalaabbas:'K Cliffs and ramparts;M Great Mosque of the Qala;F Gun workshops;P Palace of Amokrane;S Market of the exiles from Spain',msila:'K Walls of Masila',
tuggurt:'P Palace of the Bani Jallab;K Moat and wall;A Palm groves of Wadi Righ;S Date market',tamasin:'K Moat;A Palm groves',wargla:'K Wall and seven gates;M Great Mosque of the Malikis;S Market of the Sudan road;A Palm groves',
arqu:'K Stronghold of the Shabbiya',tizagraran:'Z Zawiya of Al-Masud al-Shabbi',tabarka:'K Genoese fort;H Coral boats;S House of the Lomellini',
tunis:'M Al-Zaytuna Mosque;K Kasbah of Tunis;B Janissary barracks;S Souk of the perfumers;T Dyers’ quarter;D Al-Shamma Madrasa;Z Shrine of Sidi Mahriz;H Arsenal of the lake',halqwadi:'K New fort of Sinan Pasha',
banzart:'K Fort of Spain;K Kasbah;H Old harbor;M Great Mosque',baja:'K Kasbah;S Grain market',kaf:'K Kasbah of Al-Kaf;M Great Mosque',hammamat:'K Kasbah;M Great Mosque',qalibiya:'K Fort of Qalibiya;H Harbor',
qayrawan:'M Great Mosque of Kairouan;M Mosque of the Three Doors;Z Shrine of Sidi Sahib;S Carpet and leather souks;A Aghlabid basins',susa:'K Ribat of Susa;K Kasbah;M Great Mosque;H Harbor',
munastir:'K Ribat of Munastir;M Great Mosque;Z Cemetery of Imam al-Mazari',mahdiyat:'M Great Mosque;K Burj al-Kabir;H Fatimid harbor',safaqis:'K Walls and kasbah;M Great Mosque;H Harbor;A Olive groves',
qabis:'A Palm groves by the sea;Z Shrine of Sidi Bu Lubaba',hamma:'A Hot springs',qafsa:'K Kasbah;A Roman pools;M Great Mosque',tawzar:'A Springs of the Jarid;M Great Mosque;S Date fair',nafta:'Z Shrine of Sidi Bu Ali;A Palm groves',
jarba:'K Burj al-Kabir;M Mosque of Fadlun;S Market of Humt al-Suq;T Wool weavers;H Anchorage',
tripoli:'K Red Castle;M Mosque of Dragut;H Harbor and mole;S Souk of the Turks;B Janissary barracks',tajura:'M Mosque of Murad Agha;A Palm gardens',gharyan:'T Potters;A Saffron and olives',misrata:'S Market of the caravans',masallata:'A Olive groves',
jadu:'M Old mosque of Jadu;S Fortified granary',nalut:'S Fortified granary of Nalut',yafran:'A Olive terraces',ghadames:'A Spring of the Mare;M Great Mosque;S Houses of the merchants',
murzuq:'P Castle of the Awlad Muhammad;S Market of the three roads',zawila:'Z Tombs of the Bani Khattab;M Great Mosque',jarma:'K Clay castle of Jarma',sabha:'A Palm groves',ghat:'S Fair of Ghat;K Ksar',awjila:'M Mosque of Abdallah ibn Abi al-Sarh;A Palm groves',
constantinople:'P Topkapi Palace;M Ayasofya;M Süleymaniye Mosque;S Covered Market;F Tophane, the cannon foundry;H Imperial Arsenal;B Barracks of the janissaries;D Madrasas of the Conqueror',
edirne:'P New Palace of Edirne;M Selimiye Mosque;S Covered market;I Hospital of Bayezid II',gelibolu:'H Arsenal of Gallipoli;K Castle',bursa:'M Great Mosque;Z Green Tomb;S Silk market;T Silk looms',iznik:'T Tile kilns;M Green Mosque',izmit:'H Timber yards',
konya:'Z Shrine of Mawlana Rumi;M Mosque of Ala al-Din',manisa:'M Muradiye Mosque;P Palace of the princes',ankara:'T Mohair weavers;K Citadel',kutahya:'T Potters;K Castle',izmir:'K Castle on the harbor;H Harbor',antalya:'H Harbor;K Walls',alanya:'K Citadel;H Red Tower and shipyard',
sakiz:'S Mastic villages;H Harbor;K Castle',marmaris:'K Castle of Suleiman',rhodes:'K Walls of the Knights;H Harbor of the galleys;M Mosque of Suleiman',midilli:'K Castle',istankoy:'K Castle',nicosia:'K Venetian walls;M Selimiye, once Saint Sophia',baf:'K Harbor fort',
selanik:'K Walls and the White Tower;T Cloth weavers of the janissaries;S Jewish merchants’ quarter;H Harbor',kavala:'A Aqueduct;K Castle',yenisehir:'M Mosque of Turahan;S Fair',yanya:'K Castle on the lake',preveze:'K Fort of Bucephalus',avlonya:'H Shipyard;K Fort of Suleiman',dirac:'K Venetian walls',
inebahti:'H Harbor;K Castle',atina:'K Acropolis;S Wheat market',egriboz:'K Bridge fort;H Station of the admiral',mora:'K Castle',anabolu:'K Castles of Nafplio;H Harbor',moton:'K Sea fortress;H Harbor',benefse:'K Rock of Monemvasia',
misir:'P Citadel of Cairo;M Al-Azhar;S Khan al-Khalili;T Sugar and linen works;D Madrasa of Sultan Hasan;B Barracks of the seven regiments;A Canal of Cairo',iskenderiye:'K Fort of Qaitbay;H Two harbors',rashid2:'H River harbor;S Rice market',dimyat:'H River harbor;A Rice fields',mahalla:'T Linen weavers',asyut:'S Market of the Darfur road',jirja:'P Seat of the sheikhs of the Hawwara',fayyum:'A Canals of Joseph'});
// ---------- people ----------
`mehmedt|Mohammed Pasha of Tunis|ot|OSM,TUN|1586|1591|3,2,3,2,1|gold|Pasha of Tunis from 1588. The soldiers broke into his council in October 1591 and killed eighty of its members
sakizli|Mehmed Pasha of Chios|ot|OSM|1584|1595|3,2,3,3,2|stone|Pasha of Tripoli three times. His last term began in October 1590 and ended in 1595. His name says that he came from Chios
dalia|Dali Ahmed Pasha|ot|OSM|1584|1597|4,3,2,4,2|corsair|Pasha of Algiers from 1587 to 1589, who raided Naples, Sicily and Corsica in person. He was then sent to Tripoli against the marabout Yahya, won, and was killed by a lance. The books give 1589 or 1592 for it
venezia2|Hasan Veneziano, the admiral|ot|OSM|1588|1591|2,2,3,5,2|corsair|The Venetian renegade who had ruled Algiers twice became grand admiral of the empire in 1588. He died in the summer of 1591
cigala|Cigalazade Yusuf Sinan|ot|OSM|1578|1605|3,4,3,5,3|moon|Born Scipione Cicala in Genoa or Messina, taken at sea as a boy, and grand admiral from 1591
sinanp|Koca Sinan Pasha|ot|OSM|1574|1596|4,3,5,3,5|siege|The conqueror of Tunis in 1574, grand vizier five times
ferhad|Ferhad Pasha|ot|OSM|1582|1595|4,3,4,0,3|stone|Commander against Persia, and grand vizier in 1591
ibrahimpd|Damat Ibrahim Pasha|ot|OSM|1583|1601|4,3,3,3,3|rally|Son-in-law of the sultan, once governor of Egypt and grand admiral, later grand vizier
ramdanb|Ramadan Bey|ot|OSM,TUN|1585|1613|3,4,2,0,2|van|Bey of the camp at Tunis. Twice a year he rode out with janissaries and horsemen to collect the taxes of the tribes
muradc|Murad the Corsican|ot|TUN,OSM|1595|1631|3,5,3,1,3|ambush|Giacomo Santi of Corsica, freedman of Ramadan Bey. He followed him as bey, and his family ruled Tunis for the rest of the next century
rodesli|Ismail the Rhodian|ot|TUN|1591|1593|4,1,2,1,1|rally|The first of the deys of Tunis. Others call him Ibrahim. He left after about two years, for Mecca it is said
musadey|Musa Dey|ot|TUN|1591|1594|3,1,2,1,1|gold|Dey of Tunis for a few months in 1593
uthmandey|Uthman Dey|ot|TUN|1591|1610|5,3,4,3,3|moon|He pushed the other deys aside, ruled Tunis alone until 1610, and took in the Muslims expelled from Spain
yusufdey|Yusuf Dey|ot|TUN|1600|1637|4,2,4,3,3|gold|Born at Tripoli, a soldier like the rest, dey of Tunis from 1610 and a great builder
shabanp|Shaban Pasha|ot|OTT|1592|1595|4,3,3,2,2|stone|Pasha of Algiers after Hızır. Plague, famine, a storm that took the harbor mole, and a siege of Medea all fell into his years
mustafap|Mustafa Pasha of Algiers|ot|OTT|1593|1599|3,3,3,1,2|stone|Kinsman of Shaban and pasha after him. Building the fort on the road to Constantine is put down to him
mamicorso|Mami Corso|ot|OTT|1580|1600|1,1,2,4,1|corsair|Corsican renegade and captain of Algiers, who built himself a famous house
maminap|Mami Napolitano|ot|OTT|1580|1600|1,1,2,4,1|gold|Neapolitan renegade and captain of Algiers
ibnqadi|Ibn al-Qadi of Kuku|ma|KUK|1560|1598|3,4,1,0,2|ambush|The lord of Kuku always came from this house. Who he was in 1591 is not clear from what we could read
ammarq|Ammar ibn Ammar|ma|KUK|1596|1618|4,4,2,1,3|ambush|Lord of Kuku around 1600, who wrote to Spain, offered it a harbor, and beat the Turks in his own mountains
amokran91|Ahmed Amokrane|ma|ABB|1559|1596|5,4,3,0,4|stone|Ruler of Bani Abbas since his brother fell on the walls in 1559. Under him the kingdom reached its widest. Algiers could not take his rock in 1590
nasira|Al-Nasir Amokrane|ma|ABB|1590|1624|3,4,2,0,2|guide|Son of Ahmed Amokrane, who cared more for the caravans of the south than for the rock
tuggk|Sultan of Tuggurt|de|TGR|1560|1620|2,3,0,0,1|gold|Of the house of Bani Jallab. The lists have no name for 1591. Unnamed in the sources
warglk|Sultan of Wargla|de|WRG|1560|1620|2,3,0,0,1|guide|Unnamed in the sources
samad|Abd al-Samad al-Shabbi|ma|SHB|1574|1616|4,5,1,0,2|ambush|Born about 1551 at Kairouan. He rode with Sinan Pasha against the Spaniards in 1574, was refused the country he had been hoping for, and fought the Turks for the forty-two years that were left to him
masudsh|Al-Masud al-Shabbi|ma|SHB|1574|1619|2,2,0,0,1|gold|Brother of Abd al-Samad. He led the brotherhood with prayers from his lodge in the Aures and left the riding to others
nasirf|Al-Nasir of Fezzan|de|FZN|1582|1599|3,4,0,0,3|guide|Sultan of Fezzan, of the Awlad Muhammad. He waited in Katsina until the Turkish garrison was dead and then came home
mansurf|Al-Mansur of Fezzan|de|FZN|1595|1613|4,4,1,0,3|rally|Son of Al-Nasir. He stopped the tribute to Tripoli, and died fighting the army that came to collect it
ghadk|Sheikh of Ghadames|de|GHD|1560|1620|2,2,0,0,1|gold|Unnamed in the sources
nafk|Sheikh of Jadu|ma|NFS|1560|1620|3,2,0,0,2|stone|Unnamed in the sources
azjk|Sultan of the Imanan|de|AZJ|1560|1620|2,4,0,0,1|ambush|The chief of the Azjar Tuareg. Unnamed in the sources
awjk|Sheikh of Awjila|de|AWJ|1560|1620|1,3,0,0,1|guide|Unnamed in the sources
captabk|Governor of Tabarka|ib|TBK|1545|1620|3,1,3,2,1|stone|The Lomellini kept a governor in the fort. Unnamed here
comares3|Diego Fernández de Córdoba, the younger|ib|CAS|1573|1601|4,3,3,1,2|stone|Third Marquis of Comares, governor of Oran for the second time from 1589 to 1594`.split('\n').forEach(l=>{const a=l.split('|');if(GEN[a[0]]||a.length!==9)throw Error('man '+a[0]);GEN[a[0]]={k:a[0],n:a[1],cu:a[2],f:a[3].split(','),y0:+a[4],y1:+a[5],st:a[6].split(',').map(Number),sk:a[7],note:a[8]}});
Object.assign(LEAD[4],{OSM:'murad',OTT:'hizir',KUK:'ibnqadi',ABB:'amokran91',TGR:'tuggk',WRG:'warglk',SHB:'samad',FZN:'nasirf',GHD:'ghadk',NFS:'nafk',AZJ:'azjk',AWJ:'awjk',TBK:'captabk'});
Object.assign(RULER[4],{OSM:'Sultan Murad III',OTT:'Hızır Pasha, for Sultan Murad III',TBK:'The Lomellini family of Genoa'});
// ---------- who stands how with whom at the beginning of 1591 ----------
{const B=BOND[4];
B.war.push(['OTT','CAS']);
B.truce.push(['OSM','SHB',2],['OTT','ABB',18],['OSM','CAS',5]);
B.vas.push(['OTT','OSM',46],['KUK','OTT',26],['TGR','OTT',42],['WRG','OTT',36],['NFS','OSM',24],['TBK','CAS',66]);
B.tr.push(['GHD','KNO'],['FZN','KAN'],['OSM','GHD']);
B.rel.push(['OSM','SHB',-55],['SAA','OSM',12],['SAA','OTT',-22],['ABB','OTT',-45],['ABB','KUK',-45],['ABB','CAS',18],['KUK','CAS',16],['KUK','OTT',-45],['FZN','OSM',-50],['FZN','KAN',30],['FZN','KTS',30],['FZN','GHD',10],['GHD','OSM',-15],['SHB','OTT',-25],['SHB','ABB',12],['NFS','OSM',-50],['TBK','OSM',15],['TBK','OTT',-5],['TGR','WRG',-20],['TGR','OTT',-40],['WRG','OTT',-45],['OSM','KAN',-12],['AZJ','FZN',-15],['AZJ','AGA',-10],['FIG','OTT',-15],['TUA','OTT',-15])}
Object.assign(PURSE[4],{OSM:[160,60,80,4,5],OTT:[120,0,50,-6,0],ABB:[-90,-40,10,14,5],KUK:[0,10,10,0,0],FZN:[90,10,10,8,5],TGR:[80,0,0,0,0],WRG:[60,0,0,-8,0],SHB:[-20,20,10,4,26],GHD:[140,0,0,10,5],TBK:[80,0,30,10,0]});
HOST[4].push('OSM tunis jan jan azab spahi field 1','OSM tunis galiot galiot 1','OSM tripoli jan jan azab darb 2','OSM tripoli galiot 1','OSM qayrawan jan spahi 1','OSM jarba musta 1','OTT algiers jan jan spahi field 2','OTT algiers galiot galiot galiot 2','OTT constantine jan spahi azab 1','OTT biskra jan 0','OTT tlemcen jan spahi 1','ABB qalaabbas zwawa zwawa anda 2','KUK kuku zwawa zwawa 1','CAS oran arqs piq jin 1','CAS mersalkabir arqs 1','SHB arqu lance lance mkh lance foot 2');
GOVS[4].push(['oran','comares3',82,.1],['tunis','mehmedt',54,.4,'','The soldiers have not forgiven him his officers, and his officers have not noticed.'],['tripoli','sakizli',74,.2,'','He has had this post twice before, and knows which doors to lock.'],['tizagraran','masudsh',70,.3,'','He would have his brother pray more and ride less.'],['tamasin','Sultan of Tamasin',34,.7,'','A few thousand paces of palm trees lie between his wall and that of Tuggurt, and two hundred years of insults.']);
POST[4].push('OSM tunis ramdanb','OSM tripoli dalia','OSM constantinople cigala sinanp ferhad ibrahimpd venezia2','OTT algiers hizir arnaut murat mamicorso maminap','ABB qalaabbas amokran91 nasira','KUK kuku ibnqadi','SHB arqu samad','FZN murzuq nasirf');
const OFFICE91=[['constantine','Bey of Constantine',1567,1640,'OTT','The east of the province had a bey of its own by the later sixteenth century. His name in 1591 is not known to us'],['bijaya','Qaid of Bijaya',1555,1640,'OTT','Algiers sent qaids with Turkish garrisons to its larger towns'],['bona','Qaid of Bona',1555,1640,'OTT','Algiers sent qaids with Turkish garrisons to its larger towns'],['biskra','Qaid of Biskra',1552,1640,'OTT','Algiers sent qaids with Turkish garrisons to its larger towns'],['jarba','Sheikh of Jarba',1560,1640,'OSM,TUN','The island kept its own sheikhs, who answered to Tripoli until 1613 and to Tunis afterward'],['qayrawan','Governor of Kairouan',1574,1640,'OSM,TUN','Known from the next generation, when a son of the bey governed Kairouan, Susa, Munastir and Safaqis'],['mersalkabir','Alcaide of Marsa al-Kabir',1505,1640,'CAS','Every fortress of the crown in Africa had its captain']];
// ---------- troops: the smaller realms raise the same kinds of men as a neighbor the sources say more about ----------
{const T9={TUN:'OTT',KUK:'KAB',ABB:'KAB',NFS:'KAB',SHB:'KAB',TBK:'CAS',TGR:'FIG',WRG:'FIG',FZN:'TUA',GHD:'TUA',AZJ:'TUA',AWJ:'TUA'};for(const f in T9)for(const t in UTREE)for(const u of UTREE[t])if(u.fx&&u.fx.includes(T9[f])&&!u.fx.includes(f))u.fx.push(f);
for(const t in UTREE)for(const u of UTREE[t])if(u.fx&&u.fx.includes('OTT')&&u.fx.includes('OSM')&&!u.fx.includes('TUN'))u.fx.push('TUN')}
Object.assign(SHAKEN[4],{SHB:1.35,ABB:1.2,KUK:1.1});
// what the two sides say of themselves before the first turn
Object.assign(WORD[4],{OSM:'Peace with Persia, signed last year, has given you one quiet year. Tunis and Tripoli are yours to govern, and nobody else’s. Your soldiers in Tunis think otherwise.',
OTT:'You have been before the rock of Bani Abbas all winter and come home with their money instead of their heads. Spain still sits in Oran, and the sharif in Marrakesh is building palaces.',
ABB:'Fifteen thousand men stood below your cliffs for two months. They have gone, for a price. Algiers will be back, and the road to Constantine still runs through your gates.',
KUK:'Your cousins on the other rock have been besieged, and you are not sorry. But you could see the smoke from here.',
SHB:'Your grandfathers ruled Kairouan. You have a horse, a prayer and nine tribes, and two Turkish governments whose border runs through your tents.',
FZN:'You spent your exile in Katsina, and came home when the garrison was dead. Tripoli counts every year of tribute that you have not sent.',
TGR:'Algiers is twenty-five days away. Its gunners came once, in your grandfather’s time.',WRG:'Everyone who goes to Agadez buys his camels here. Everyone who comes back sells his gold here.',
GHD:'The spring has been divided by the hour since before anyone wrote it down. So has everything else.',NFS:'The escarpment is steep, the granaries are full, and the Turks are down there in the heat.',
AZJ:'Ghat is a fair with a wall around it. You own the silence on every side.',AWJ:'The pilgrims need you once a year, and Tripoli has heard of you.'});
// the goals of these realms, read by makeGoals in conquest.js
const GOAL91=f=>({OSM:[GO('Hold what is yours: Tunis and Tripoli for 15 years','keep',[30,'tunis','tripoli'],90),GO('The holy city of the Maghreb: bring peace to Kairouan and break the Shabbiya','gone','SHB',90),GO('Make the tribute of Fezzan more than a line in a register: bring its loyalty to 60','tie',['FZN',60],90),GO('Finish what 1563 left undone: Oran and Marsa al-Kabir','own',['oran','mersalkabir'],120),GO('The Friday prayer in Fez, in the sultan’s name','own',['fez'],160)],
TUN:[GO('Hold Tunis for 15 years','keep',[30,'tunis'],80),GO('Break the Shabbiya','gone','SHB',90),GO('Jarba and the gulf','own',['jarba','qabis'],70),GO('The coral island: Tabarka','own',['tabarka'],80),GO('Bow to no one after 12 years','free',24,70)],
OTT:[GO('Throw Spain out of Oran and Marsa al-Kabir','own',['oran','mersalkabir'],120),GO('The rock of Bani Abbas','own',['qalaabbas'],100),GO('The Iron Gates: an open road from Algiers to Constantine','own',['majjana','satif','constantine'],60),GO('The gates of the Sudan: Tuggurt and Wargla','own',['tuggurt','wargla'],80),GO('Settle with the sharif: Fez','own',['fez'],150)],
ABB:[GO('Hold the Qala for 15 years','keep',[30,'qalaabbas'],80),GO('Masters of the Iron Gates: Satif and Zammura','own',['satif','zammura'],80),GO('One Kabylia: Kuku','own',['kuku'],90),GO('The harbor your fathers asked for: Bijaya','own',['bijaya'],120),GO('Algiers','own',['algiers'],160)],
KUK:[GO('Hold Kuku for 15 years','keep',[30,'kuku'],80),GO('Bow to no one after 8 years','free',16,70),GO('A harbor: Tadallis','own',['dellys'],70),GO('Algiers again, as in 1520','own',['algiers'],160),GO('The other rock: the Qala of Bani Abbas','own',['qalaabbas'],110)],
SHB:[GO('Kairouan, the city of our fathers','own',['qayrawan'],130),GO('The Jarid: Tawzar, Nafta and Qafsa','own',['tawzar','nafta','qafsa'],110),GO('A country of our own: 8 towns','count',8,90),GO('Piety of 85','bar',85,60),GO('Tunis','own',['tunis'],160)],
FZN:[GO('Hold Murzuq for 15 years','keep',[30,'murzuq'],90),GO('The northern gate: Ghadames','own',['ghadames'],80),GO('The western gate: Ghat','own',['ghat'],70),GO('A treasury of 1,500 gold','gold',1500,80),GO('The sea: Misrata','own',['misrata'],130)]})[f]||null;
const SIT91=['The Ottoman Maghreb','Since 1587 Algiers, Tunis and Tripoli each get a pasha from Constantinople for three years. Tunis and Tripoli are governed from there, as far as the soldiers let them be. Algiers has its own council, its own captains and its own wars, and the game treats it as a subject of the sultan. Beside them stand Kuku and Bani Abbas in Kabylia, the Shabbiya on the steppe, the sultans of Tuggurt, Wargla and Fezzan, Spain at Oran and a Genoese fort at Tabarka.'];
