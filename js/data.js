// ---------- Factions, units, cities, generals ----------
// cult: ma Moroccan, ib Iberian, ot Ottoman, de desert, so Songhai, gu Guanche | faith M/C/G
const FAC={
WAT:{n:'Wattasid Sultanate',n2:'Wattasid Sultanate of Fez',s:'Wattasids',s2:'Fez',c:'#1f8a5b',cult:'ma',r:'M',cap:'fez',d:'Viziers turned sultans, heirs to the Marinid north. They hold the plains between the Rif and the Umm Rabi, and must face Iberian fleets with a brittle treasury.'},
IDR:{n:'Idrisid Sharifs of Fez',s:'Idrisids',c:'#7cc36a',cult:'ma',r:'M',cap:'fez',d:'In 1465 the people of Fez killed the last Marinid and raised the sharif Muhammad al-Juti. Holy descent, a great city, and almost no army.'},
SAA:{n:'Saadian Sharifs',s:'Saadians',n3:['Saadian Emirate of the Sous','Saadian Emirate of Marrakesh','Saadian Sultanate of Morocco'],s3:['Sous','Marrakesh','Morocco'],c:'#c8372d',cult:'ma',r:'M',cap:'marrakesh',d:'Sharifs from the Draa valley, lifted by the Jazuli brotherhoods to lead the holy war on the coast, and in time to rule from Marrakesh to the Niger.'},
SAB:{n:'Host of Abd al-Malik',s:'Abd al-Malik',c:'#d9822b',cult:'ma',r:'M',cap:'fez',d:'The exiled Saadian prince and the army he trained in the Ottoman manner.'},
PRE:{n:'Partisans of Al-Nasir',s:'Al-Nasir',c:'#8b5a9e',cult:'ma',r:'M',cap:'taza',d:'A Saadian pretender landed from Spain.'},
MUT:{n:'Partisans of Al-Mutawakkil',s:'Al-Mutawakkil',c:'#6f3f8c',cult:'ma',r:'M',cap:'ksar',d:'The deposed sultan and the few who followed him.'},
HIN:{n:'Hintata Emirs of Marrakesh',s:'Hintata',c:'#e08a3c',cult:'ma',r:'M',cap:'marrakesh',d:'Masmuda chiefs of the High Atlas ruling a half-empty imperial city. Rich land, old walls, and hungry neighbors on every side.'},
DUK:{n:'Dukkala Confederation',s:'Dukkala',c:'#b9a13a',cult:'ma',r:'M',cap:'boulaouane',d:'Arab and Berber tribes of the grain plains behind Safi and Azammur, courted and raided by the Portuguese.'},
SHA:{n:'Shawiya Tribes',s:'Shawiya',c:'#8a6fb0',cult:'ma',r:'M',cap:'anfa',d:'Horsemen of the Tamasna plain. Fast, proud, and allergic to tax collectors. On their own open plain they fight 10% better.'},
HAH:{n:'Haha Tribes',s:'Haha',c:'#4fa7a0',cult:'ma',r:'M',cap:'tadnast',d:'Highland Masmuda of the argan coast, neighbors of the shrine of Al-Jazuli.'},
SOU:{n:'Tribes of the Sous',s:'Sous tribes',c:'#d36b8b',cult:'ma',r:'M',cap:'taroudant',d:'Sugar, copper and the head of the Sahara roads. The Sous wants a leader against the Portuguese.'},
TGM:{n:'Sharifs of Tagmadart',s:'Tagmadart',c:'#a4502f',cult:'de',r:'M',cap:'tagmadert',d:'The Banu Zaydan live here among the palms of the upper Draa, a family of descendants of the Prophet whom the neighbors ask to settle quarrels. Two generations later they will be called Saadian.'},
MZG:{n:'Lords of Mazgita',s:'Mazgita',c:'#8a5a34',cult:'de',r:'M',cap:'mazgita',d:'The uppermost palm groves of the Draa, under a line of hereditary headmen, the Amzwar.'},
TNS:{n:'Lords of Tansita',s:'Tansita',c:'#b57a45',cult:'de',r:'M',cap:'tinzulin',d:'The second line of Amzwar in the upper Draa. Massignon names Tansita, but where exactly its lords sat is uncertain, and the game puts them at Tinzulin.'},
BSB:{n:'Bani Sabih',s:'Bani Sabih',c:'#7d6a3c',cult:'de',r:'M',cap:'banisabih',d:'Arabs of the lower Draa. They take their share of the dates and of every caravan, and obey no one for longer than a season.'},
TAF:{n:'Ksour of Tafilalt',s:'Tafilalt',c:'#c9743d',cult:'de',r:'M',cap:'sijilmasa',d:'The oases around ruined Sijilmasa, northern gate of the gold road.'},
FIG:{n:'Jamaa of Figuig',s:'Figuig',c:'#b5894a',cult:'de',r:'M',cap:'figuig',d:'A cluster of walled villages in the palms, governed by its own assembly. It belonged neither to Fez nor to Tlemcen, whatever either of them wrote in letters.'},
MJJ:{n:'Majjuja of the Rif',s:'Majjuja',c:'#5b8f86',cult:'ma',r:'M',cap:'majjuja',d:'A small walled town on a high mountain with iron mines beside it. Its governor fights the Spanish of Ghassasa and Melilla with what he can find, and Fez lets him.'},
DIL:{n:'Zawiya of Dila',s:'Dila',c:'#7b8f2a',cult:'ma',r:'M',cap:'dila',d:'A young Sufi lodge in the Middle Atlas, loved for its hospitality. A century later it would nearly take the throne.'},
CHE:{n:'Emirate of Chefchaouen',s:'Chefchaouen',c:'#3f7fd0',cult:'ma',r:'M',cap:'chaouen',d:'The Banu Rashid founded their mountain town in 1471 as a base against Portuguese Ceuta.'},
ARJ:{n:'Saadian Emirate of Marrakesh',s:'Al-Araj',c:'#e0785a',cult:'ma',r:'M',cap:'marrakesh',d:'Ahmad al-Araj, elder son of Al-Qaim, took Marrakesh in 1525 and rules everything north of the High Atlas for his house. His younger brother rules the Sous under him, on paper.'},
SAF:{n:'Safi of the Banu Farhun',s:'Safi',c:'#7aa0a8',cult:'ma',r:'M',cap:'safi',d:'The trading town of Safi left the sultans about 1460. One family rules it, and Portuguese merchants are its best customers.'},
TET:{n:'Tetouan of the Al-Mandri',s:'Tetouan',c:'#2b5fb5',cult:'ma',r:'M',cap:'tetouan',d:'Granadan exiles rebuilt Tetouan. Under Sayyida al Hurra its galleys rule the western Mediterranean.'},
DEB:{n:'Emirate of Dubdu',s:'Dubdu',c:'#93b8a4',cult:'ma',r:'M',cap:'debdou',d:'A last Marinid branch in the eastern hills, balancing Fez against Tlemcen.'},
ZAY:{n:'Zayyanid Sultanate of Tlemcen',s:'Tlemcen',c:'#6a4fb0',cult:'ma',r:'M',cap:'tlemcen',d:'The old rival of Fez. A graceful court on the trade road, squeezed between Spain and the Turks.'},
THA:{n:"Thaaliba of Algiers",s:"Thaaliba",c:'#9a86c9',cult:'ma',r:'M',cap:'algiers',d:'Arab emirs of a small corsair port with a great future, if someone else does not seize it first.'},
OSM:{n:'Ottoman Empire',s:'Ottomans',c:'#b3132b',cult:'ot',r:'M',cap:'',d:'The sultan in Constantinople, far beyond this map. He rules here through his Regency of Algiers: a war with one is a war with both, and a word from him holds its janissaries back.'},
OTT:{n:'Regency of Algiers',s:'Ottomans',c:'#8f1d3f',cult:'ot',r:'M',cap:'algiers',d:'Janissaries, corsairs and cannon in the name of the sultan in Constantinople. Fez would complete the North African coast.'},
GRA:{n:'Emirate of Granada',s:'Granada',c:'#3fae8c',cult:'ma',r:'M',cap:'granada',d:'The last Muslim realm in Iberia, brilliant, crowded and alone. Hold the mountains and call for help across the strait.'},
CAS:{n:'Crown of Castile',n2:'Spanish Monarchy',s:'Castile',s2:'Spain',c:'#e0b400',cult:'ib',r:'C',cap:'sevilla',d:'From the Guadalquivir to the African presidios, with the best infantry in Europe and enemies on every coast.'},
ARA:{n:'Crown of Aragon',s:'Aragon',c:'#d9603b',cult:'ib',r:'C',cap:'valencia',d:'A maritime crown on the edge of this map, soon to be joined to Castile by marriage.'},
POR:{n:'Kingdom of Portugal',s:'Portugal',c:'#2f6f3e',c:'#5b7f9e',cult:'ib',r:'C',cap:'lisbon',d:'A small kingdom with a long reach. Its fortress towns ring the Moroccan coast and its kings dream of Fez.'},
MAQ:{n:'Maqil Arabs',s:'Maqil',c:'#cfa36b',cult:'de',r:'M',cap:'saguia',d:'Hassani nomads ranging from the Atlantic wells to Walata, masters of the camel and the caravan toll.'},
TUA:{n:'Tuareg and Tuat',s:'Tuareg',c:'#4a5a86',cult:'de',r:'M',cap:'araouane',d:'Veiled lords of the central Sahara and the oases of Tuat.'},
SON:{n:'Songhai Empire',s:'Songhai',c:'#a87b1e',cult:'so',r:'M',cap:'gao',d:'The great power of the Niger bend. Gold, salt, scholars and tens of thousands of horsemen, but no gunpowder.'},
GUA:{n:'Guanche Kingdoms',s:'Guanches',c:'#7d9a7f',cult:'gu',r:'G',cap:'laspalmas',d:'The peoples of the Canary Islands, fighting steel with stone and terrain.'},
// campaign-only powers
BAD:{n:'Emirate of Badis',s:'Badis',c:'#2f9c8f',cult:'ma',r:'M',cap:'badis',d:'Lords of the Rif harbor facing the Peñón.'},
AZM:{n:'Azammur under Mulay Zayyan',s:'Azammur',c:'#a4823a',cult:'ma',r:'M',cap:'azammur',d:'The river city of the Dukkala coast.'},
TFZ:{n:'Tribes of Tadla',s:'Tadla',c:'#8f6b2a',cult:'ma',r:'M',cap:'tafza',d:'The Banu Jabir of the plain and the rich merchant towns under the Atlas, led by Tafza. When Tafza fell to Fez, Ayt Attab fought on alone until about 1515.'},
HSK:{n:'Tribes of Haskura',s:'Haskura',c:'#a4502f',cult:'ma',r:'M',cap:'demnate',d:'Tanners, olive growers and Jewish merchants in mountain towns between the Tansift and the River of Slaves. Each town has its own judges, and each quarrels with the next one. No source gives them a common ruler. The game groups them because Leo Africanus describes Haskura as one land. He also tells how a merchant of Fez took the two largest towns with the sultan’s soldiers and sent him 7,000 ducats a year. That was probably a few years after 1510, so the vassalage of 1510 starts a little early.'},
ANM:{n:'Lords of Animay',s:'Animay',c:'#6e7f3a',cult:'ma',r:'M',cap:'animay',d:'One walled town on the road from Marrakesh to Fez, with the mountain above it. Its lords wage unceasing war on the emirs of Marrakesh. Leo Africanus describes them in the 1510s. That they already stood alone in 1472 is a guess. Leo says that they refused Fez its tribute until the king killed their captain and left a lieutenant there in 1515, so in 1510 they are his subjects in name only.'},
MUY:{n:'Wattasid host of Mulay Yusuf',s:'Mulay Yusuf',c:'#2f8f6a',cult:'ma',r:'M',cap:'anfa',d:'A close kinsman of the Wattasid sultan. The Shawiya rose against him, and he asked Portugal to help punish them.'},
MOT:{n:'Gharbiya and Abda, allies of Safi',s:'Gharbiya and Abda',c:'#d0b25a',cult:'ma',r:'M',cap:'boulaouane',d:'Tribes of Dukkala that made peace with Portugal, paid it wheat and rode with its captain for a share of the plunder.'},
AMI:{n:'Banu Amir',s:'Banu Amir',c:'#c98f3a',cult:'ma',r:'M',cap:'mascara',d:'Arab confederation of the plain of Oran.'},
KAB:{n:'Kabyles of the Ayt Abbas',s:'Ayt Abbas',c:'#7a5230',cult:'ma',r:'M',cap:'',d:'The mountain kingdom of Abd al-Aziz.'},
TUT:{n:'People of Tuat',s:'Tuat',c:'#4a5a86',cult:'de',r:'M',cap:'tamentit',d:'The self-governing oases of Tuat.'},
GHU:{n:'Ghumara tribes',s:'Ghumara',c:'#8c6a3f',cult:'ma',r:'M',cap:'targa',d:'Highlanders of the western Rif.'},
MAL:{n:'Empire of Mali',s:'Mali',c:'#c4571f',cult:'so',r:'M',cap:'',d:'The last strength of an old empire.'},
REB:{n:'Rebels',s:'Rebels',c:'#555555',cult:'ma',r:'M',cap:'',d:'Men with nothing left to lose.'}
};
const RELN={M:'Islam',C:'Christianity',G:'Guanche faith'};
// Terrain
const T={SEA:0,PLAIN:1,FARM:2,HILL:3,MOUNT:4,FOREST:5,STEPPE:6,DESERT:7,OASIS:8,MARSH:9,URBAN:10};
const TN=['Sea','Plain','Farmland','Hills','Mountains','Forest','Steppe','Desert','Oasis','Marsh','City quarter'];
const TC=[1,1,1,1.5,2.5,1.5,1,1.5,1,2,1]; const TDEF=[1,1,1,.85,.7,.8,1,1,.92,1.1,.75];
// id,name,lon,lat,tier,flags(p port,d desert),faith, owners 1471/1515/1541/1578
const CITIES=`fez|Fez|-4.95|34.06|4||M|IDR|WAT|WAT|SAA
fasjadid|Fas al-Jadid|-5.06|34.02|2||M|IDR|WAT|WAT|SAA
meknes|Meknes|-5.55|33.89|3||M|IDR|WAT|WAT|SAA
taza|Taza|-4.01|34.21|2||M|WAT|WAT|WAT|SAA
sale|Salé|-6.80|34.04|3|p|M|WAT|WAT|WAT|SAA
ksar|Ksar el-Kebir|-5.86|34.98|2||M|WAT|WAT|WAT|SAA
larache|Larache|-6.15|35.19|1|p|M|WAT|WAT|WAT|SAA
asilah|Asilah|-6.03|35.47|2|p|M|WAT|POR|POR|POR
tangier|Tangier|-5.81|35.78|2|p|M|WAT|POR|POR|POR
ceuta|Ceuta|-5.31|35.89|2|p|C|POR|POR|POR|POR
tetouan|Tetouan|-5.33|35.57|2|p|M|WAT|TET|TET|SAA
chaouen|Chefchaouen|-5.1|35.17|1||M|CHE|CHE|CHE|SAA
badis|Badis|-4.30|35.19|1|p|M|WAT|CAS|WAT|CAS
melilla|Melilla|-2.94|35.29|2|p|M|WAT|CAS|CAS|CAS
debdou|Dubdu|-3.04|33.99|1||M|DEB|DEB|DEB|SAA
oujda|Oujda|-1.91|34.69|1||M|ZAY|ZAY|ZAY|OTT
marrakesh|Marrakesh|-7.99|31.63|4||M|HIN|HIN|SAA|SAA
demnate|Damnat|-7.0|31.73|1||M|HIN|HIN|SAA|SAA
tadla|Tadla|-6.35|32.45|2||M|ZEN|WAT|WAT|SAA
safi|Safi|-9.2|32.30|2|p|M|DUK|POR|POR|SAA
azammur|Azammur|-8.3|33.29|2|p|M|DUK|POR|POR|SAA
mazagan|Mazagan|-8.7|33.1|1|p|M|DUK|POR|POR|POR
boulaouane|Bulawan|-8.05|32.8|1||M|DUK|DUK|SAA|SAA
anfa|Anfa|-7.58|33.57|1|p|M|SHA|SHA|WAT|SAA
mogador|Mogador|-9.72|31.51|1|p|M|HAH|HAH|SAA|SAA
tadnast|Tadnast|-9.436|31.529|1||M|HAH|HAH|SAA|SAA
agadir|Agadir|-9.58|30.42|2|p|M|SOU|POR|SAA|SAA
taroudant|Taroudant|-8.88|30.47|3||M|SOU|SAA|SAA|SAA
massa|Massa|-9.6|29.95|1|p|M|SOU|SAA|SAA|SAA
ifrane|Ifran|-9.6|29.2|1||M|SOU|SOU|SAA|SAA
marpequena|Mar Pequeña|-12.1|28.05|1|p|M|MAQ|CAS|MAQ|MAQ
tagmadert|Tagmadart|-5.84|30.33|1|d|M|DRA|SAA|SAA|SAA
akka|Akka|-8.26|29.4|1|d|M|DRA|SAA|SAA|SAA
sijilmasa|Sijilmasa|-4.28|31.28|2|d|M|TAF|TAF|SAA|SAA
dades|Tudgha|-5.5|31.5|1|d|M|TAF|TAF|SAA|SAA
figuig|Figuig|-1.227|32.117|1|d|M|FIG|FIG|FIG|FIG
dila|Dila|-5.7|32.8|1||M|ZEN|ZEN|ZEN|DIL
moulouya|Upper Moulouya|-4.75|32.7|1||M|ZEN|ZEN|ZEN|SAA
tuat|Tuat|0.0|28.0|1|d|M|TUA|TUA|TUA|TUA
tlemcen|Tlemcen|-1.32|34.88|3||M|ZAY|ZAY|ZAY|OTT
oran|Oran|-0.64|35.70|2|p|M|ZAY|CAS|CAS|CAS
mostaganem|Mostaganem|0.09|35.93|1|p|M|ZAY|ZAY|OTT|OTT
tenes|Tinas|1.3|36.5|1|p|M|ZAY|ZAY|OTT|OTT
algiers|Algiers|3.06|36.77|3|p|M|THA|THA|OTT|OTT
medea|Medea|2.75|36.2|1||M|THA|THA|OTT|OTT
lisbon|Lisbon|-9.14|38.72|4|p|C|POR|POR|POR|POR
santarem|Santarém|-8.6|39.24|2||C|POR|POR|POR|POR
evora|Évora|-7.91|38.57|2||C|POR|POR|POR|POR
beja|Beja|-7.86|38.0|1||C|POR|POR|POR|POR
lagos|Lagos|-8.67|37.1|2|p|C|POR|POR|POR|POR
tavira|Tavira|-7.65|37.13|1|p|C|POR|POR|POR|POR
sevilla|Seville|-5.99|37.39|4||C|CAS|CAS|CAS|CAS
cadiz|Cádiz|-6.29|36.53|2|p|C|CAS|CAS|CAS|CAS
huelva|Palos|-6.9|37.24|1|p|C|CAS|CAS|CAS|CAS
gibraltar|Gibraltar|-5.35|36.14|1|p|C|CAS|CAS|CAS|CAS
cordoba|Córdoba|-4.78|37.88|3||C|CAS|CAS|CAS|CAS
jaen|Jaén|-3.79|37.77|2||C|CAS|CAS|CAS|CAS
badajoz|Badajoz|-6.97|38.88|2||C|CAS|CAS|CAS|CAS
toledo|Toledo|-4.02|39.8|3||C|CAS|CAS|CAS|CAS
ciudadreal|Ciudad Real|-3.93|38.99|1||C|CAS|CAS|CAS|CAS
murcia|Murcia|-1.13|37.98|2||C|CAS|CAS|CAS|CAS
cartagena|Cartagena|-0.99|37.6|1|p|C|CAS|CAS|CAS|CAS
valencia|Valencia|-0.38|39.47|3|p|C|ARA|CAS|CAS|CAS
alicante|Alicante|-0.48|38.35|1|p|C|ARA|CAS|CAS|CAS
ibiza|Ibiza|1.43|38.95|1|p|C|ARA|CAS|CAS|CAS
granada|Granada|-3.6|37.18|4||M|GRA|CAS|CAS|CAS
malaga|Málaga|-4.42|36.72|3|p|M|GRA|CAS|CAS|CAS
almeria|Almería|-2.46|36.84|2|p|M|GRA|CAS|CAS|CAS
ronda|Ronda|-5.1|36.74|1||M|GRA|CAS|CAS|CAS
funchal|Funchal|-16.95|32.72|1|p|C|POR|POR|POR|POR
laspalmas|Gran Canaria|-15.55|28.0|1|p|G|GUA|CAS|CAS|CAS
tenerife|Tenerife|-16.6|28.25|1|p|G|GUA|CAS|CAS|CAS
lanzarote|Lanzarote|-13.65|29.0|1|p|C|CAS|CAS|CAS|CAS
taghaza|Taghaza|-5.0|23.6|1|d|M|SON|SON|SON|SON
walata|Walata|-7.03|17.6|1|d|M|MAQ|SON|SON|SON
araouane|Araouane|-3.5|19.4|1|d|M|TUA|TUA|TUA|TUA
timbuktu|Timbuktu|-3.0|16.95|3|d|M|SON|SON|SON|SON
gao|Gao|-0.05|16.4|3|d|M|SON|SON|SON|SON
kidal|Tadmekka|1.0|19|1|d|M|TUA|TUA|TUA|TUA
arguin|Arguin|-16.3|20.6|1|p|M|POR|POR|POR|POR
ouadane|Ouadane|-11.6|20.9|1|d|M|MAQ|MAQ|MAQ|MAQ
saguia|Saqiya al-Hamra|-11.6|26.74|1|d|M|MAQ|MAQ|MAQ|MAQ`.split('\n').map(l=>{const a=l.split('|');return{id:a[0],n:a[1],lon:+a[2],lat:+a[3],tier:+a[4],port:a[5].includes('p'),des:a[5].includes('d'),r:a[6],own:a.slice(7)}});
const CBY=Object.fromEntries(CITIES.map(c=>[c.id,c]));
const GRP={fasjadid:'fez'}; // walled cities that belong to a larger one: both must fall
// extra hexes covered by the great cities (besides the center). Algiers grows once the Regency is established
const QUART={fez:2,fasjadid:1,marrakesh:4,tlemcen:3,granada:4,cordoba:3,sevilla:4};
const quartersOf=(id,own)=>id==='algiers'?(own==='OTT'?3:0):QUART[id]||0;
const WMAX=[0,90,150,220,300];
// Skills
const SK={
ghazi:['Ghazi','+15% attack against rulers of another faith'],
siege:['Siege master','+40% damage to walls'],
ambush:['Ambusher','+25% attack from hills, forest or mountains'],
moon:['Half-moon','+25% attack when another friend also touches the target'],
corsair:['Corsair','+20% attack at sea, and loots gold on every kill'],
guide:['Desert guide','No desert penalty or attrition, +1 move'],
rally:['Rally','Friends beside this unit recover 8 HP each turn'],
van:['Vanguard','+1 move'],
stone:['Stonewall','Takes 20% less damage'],
gold:['Golden touch','+20 gold every turn']};
// key,name,culture,faction(s),from,to,[inf,cav,art,nav,siege],skill,note
const GEN={};
`shaykhw|Abu Abd Allah al-Sheikh|ma|WAT|1465|1504|3,4,2,1,3|siege|Founder of the Wattasid sultanate
burtuqali|Muhammad al-Burtuqali|ma|WAT|1495|1526|3,4,4,1,2|ghazi|"The Portuguese", raised a hostage in Lisbon
nasirw|Mulay al-Nasir|ma|WAT|1505|1530|2,4,2,1,2|van|Vizier and brother of the sultan
ahmadw|Abu al-Abbas Ahmad|ma|WAT|1524|1549|2,3,3,1,2|rally|Sultan of Fez, twice captive
hassun|Ali Abu Hassun|ma|WAT|1520|1554|3,4,2,2,2|moon|Lord of Badis, the last Wattasid
juti|Muhammad al-Juti|ma|IDR|1465|1475|2,1,1,0,1|rally|Sharif raised by the people of Fez
qaim|Abu Abdallah al-Qaim|ma|SAA|1505|1517|2,3,1,0,1|rally|Father of the Saadian house
araj|Ahmad al-Araj|ma|SAA,ARJ|1510|1545|3,4,2,0,2|ghazi|First Saadian lord of Marrakesh
shaykhs|Mohammed al-Shaykh|ma|SAA|1510|1557|4,4,4,1,5|siege|Taker of Agadir and Fez
harran|Muhammad al-Harran|ma|SAA|1538|1552|3,4,3,0,3|van|Prince who rode on Tlemcen
abdqadir|Abd al-Qadir|ma|SAA|1536|1556|2,4,2,0,2|ambush|Son of Mohammed al-Shaykh
ghalib|Abdallah al-Ghalib|ma|SAA|1555|1574|3,3,4,1,3|stone|The builder sultan
mutawakkil|Muhammad al-Mutawakkil|ma|SAA,MUT|1570|1578|2,4,3,0,2|van|"The Black Sultan"
malik|Abu Marwan Abd al-Malik|ma|SAB,SAA|1571|1578|5,4,5,2,3|moon|Soldier of Lepanto and Tunis
mansur|Ahmad al-Mansur|ma|SAA,SAB|1575|1603|4,5,4,1,3|gold|"The Victorious", "the Golden"
judar|Judar Pasha|ma|SAA|1580|1603|5,3,4,0,2|guide|Castilian-born eunuch, victor of Tondibi
mahmudz|Mahmud ibn Zarqun|ma|SAA|1588|1595|4,4,2,0,2|guide|Second pasha of the Sudan
mamun|Muhammad al-Ma'mun|ma|SAA|1584|1603|3,4,3,0,2|moon|Heir and viceroy of Fez
radwan|Radwan al-Ilj|ma|SAA|1574|1580|4,2,4,0,2|stone|Renegade commander of the arquebusiers
nasirp|Mulay al-Nasir ibn al-Ghalib|ma|PRE|1590|1596|3,3,2,0,2|rally|Pretender landed at Melilla
shantuf|Nasir Bu Shantuf|ma|HIN|1490|1524|3,3,1,0,1|stone|Emir of Marrakesh
hintati|Emir of the Hintata|ma|HIN|1460|1489|2,3,0,0,1|ambush|Lord of the High Atlas
tafuft|Yahya u Tafuft|ma|DUK,POR|1506|1518|3,5,1,0,1|van|Berber captain who served Portugal
farhun|Ahmad ibn Farhun|ma|SAF,DUK|1460|1500|2,2,1,1,1|rally|Lord of Safi
rashid|Ali ibn Rashid|ma|CHE|1471|1511|3,3,1,1,2|ambush|Founder of Chefchaouen
ibrahim|Mulay Ibrahim ibn Rashid|ma|CHE,WAT|1512|1539|3,4,2,1,2|ghazi|Vizier, brother of Sayyida al Hurra
mandari|Ali al-Mandri|ma|TET,GRA|1475|1512|3,4,2,2,1|ghazi|Granadan captain who rebuilt Tetouan
hurra|Sayyida al Hurra|fe|TET|1512|1550|2,2,2,5,3|corsair|Lady of Tetouan and the western sea
barbarossa|Aruj Barbarossa|ot|THA,OTT|1512|1518|4,2,3,5,3|corsair|Elder Barbarossa
hasanagha|Hasan Agha|ot|OTT|1535|1545|4,2,4,3,2|stone|Defender of Algiers in 1541
salahreis|Salah Rais|ot|OTT|1550|1557|4,3,5,5,3|moon|Taker of Fez in 1554
hasanpasha|Hasan Pasha|ot|OTT|1544|1567|4,3,4,4,2|rally|Son of Hayreddin Barbarossa
ramazan|Ramazan Pasha|ot|OTT|1574|1580|4,3,4,2,2|moon|Beylerbey of Algiers
ulujali|Occhiali|ot|OTT|1565|1587|3,2,3,5,3|corsair|Calabrian galley slave turned admiral
zayyan|Sultan of Tlemcen|ma|ZAY|1465|1550|2,3,1,1,1|stone|Heir of Yaghmurasan
debdu|Muhammad of Dubdu|ma|DEB|1485|1530|2,3,0,0,1|ambush|Marinid of the hills
boabdil|Muhammad XI of Granada|ma|GRA|1482|1492|2,3,2,0,1|stone|Boabdil, last emir
zaghal|Muhammad XII of Granada|ma|GRA|1465|1489|3,5,2,1,2|ambush|"The Valiant"
afonso|Afonso V of Portugal|ib|POR|1455|1481|3,4,3,3,4|siege|"The African"
prince|John II of Portugal|ib|POR|1471|1495|3,4,3,3,2|van|The future John II, knighted at Asilah
noronha|António de Noronha|ib|POR|1500|1530|2,2,3,3,2|stone|Commander at Mamora
ataide|Nuno de Ataíde|ib|POR|1508|1516|3,5,2,2,3|ambush|"Never at rest", captain of Safi
monroy|Gutierre de Monroy|ib|POR|1530|1545|3,2,4,1,2|stone|Captain of Santa Cruz do Cabo de Gué
carvalho|Álvaro de Carvalho|ib|POR|1550|1570|4,2,5,2,1|stone|Defender of Mazagan
sebastian|Sebastian of Portugal|ib|POR|1568|1578|3,5,2,1,2|van|The last crusader king
aveiro|Duke of Aveiro|ib|POR|1570|1578|2,4,1,1,1|ghazi|Cavalry of the right
stukley|Thomas Stukley|ib|POR|1570|1578|3,1,2,3,1|stone|English adventurer with papal troops
cadiz|Rodrigo Ponce de León|ib|CAS|1465|1492|3,5,3,1,4|ambush|Hero of the war of Granada
cordoba|Gonzalo de Córdoba|ib|CAS|1482|1515|5,4,4,2,4|moon|El Gran Capitán
navarro|Pedro Navarro|ib|CAS|1505|1528|4,2,5,3,5|siege|Engineer, taker of Oran
bazan|Álvaro de Bazán|ib|CAS|1535|1588|3,2,3,5,3|corsair|Admiral of the galleys and of the ocean fleet
alcaudete|Count of Alcaudete|ib|CAS|1534|1558|3,3,3,1,2|ghazi|Governor of Oran
alba|Duke of Medina Sidonia|ib|CAS|1475|1600|2,3,2,3,2|rally|Lord of the southern coast
aragon|Viceroy of Valencia|ib|ARA|1465|1516|2,3,2,3,2|stone|Officer of the crown
sonni|Sonni Ali|so|SON|1464|1492|4,5,0,3,4|van|Conqueror of Timbuktu
askia|Askia Muhammad I|so|SON|1493|1528|4,5,0,2,3|rally|Pilgrim king
askiad|Askia Daoud|so|SON|1549|1582|4,4,1,2,2|gold|Builder of libraries
ishaq|Askia Ishaq II|so|SON|1583|1591|3,4,0,1,1|rally|Defender at Tondibi
hassan|Sheikh of the Banu Hassan|de|MAQ|1460|1603|2,4,0,0,1|guide|Lord of the wells
amenokal|Amenokal of the Tuareg|de|TUA|1460|1603|2,5,0,0,1|guide|Veiled chief
filali|Sheikh of Tafilalt|de|TAF|1460|1603|2,3,0,0,1|guide|Keeper of the palm groves
figk|Sheikh of the Jamaa|de|FIG|1460|1603|2,2,0,0,1|rally|Speaker of the assembly of Figuig. Unnamed in the sources
majjk|Lord of Majjuja|ma|MJJ|1460|1603|2,4,1,0,2|ambush|A young man of the royal house, says Leo, who beat a much larger force from Badis with fifty horsemen. He gives no name
chaoui|Sheikh of the Shawiya|ma|SHA|1460|1603|2,4,0,0,1|van|Rider of Tamasna
hahi|Amghar of the Haha|ma|HAH|1460|1603|3,2,0,0,1|ambush|Highland chief
gazuli|Sheikh of the Jazula|ma|SOU|1460|1540|3,3,1,0,1|ghazi|War leader of the Sous
abubakr|Abu Bakr al-Dila'i|ma|DIL|1566|1612|2,2,0,0,1|rally|Founder of the zawiya of Dila
doramas|Doramas|gu|GUA|1460|1481|4,0,0,0,1|ambush|Champion of Gran Canaria
yusufz|Yusuf ibn Zayyan|ma|MUY|1485|1490|3,3,0,0,1|guide|Close kinsman of the sultan of Fez. The Shawiya had risen against him, and he called in the Portuguese
mansurb|Al-Mansur of Badis|ma|BAD|1490|1520|3,2,2,2,1|stone|Lord of Badis
zayyana|Mulay Zayyan|ma|AZM|1505|1514|2,4,1,0,1|ghazi|Lord of Azammur
regraga|Muqaddam of the Ragraga|ma|HAH|1500|1530|3,2,1,0,3|rally|Unnamed in the sources
attar|Qaid al-Attar|ma|WAT|1505|1515|3,4,1,0,1|van|Commander for Fez in Dukkala
amrane|Sheikh of the Awlad Amran|ma|DUK|1510|1520|2,5,0,0,1|ambush|Unnamed in the sources
abdhadi|Saadian field commander|ma|SAA|1555|1560|3,3,3,0,3|siege|Name to be confirmed
zaydan1|Mulay Zaydan ibn al-Araj|ma|SAA,ARJ|1540|1555|2,4,1,0,1|guide|Son of the deposed Al-Araj
arusi|Abd al-Wahid Al-Arusi|ma|WAT|1505|1545|2,4,1,0,1|van|Lord of Ksar el-Kebir
shawi|Abu al-Hasan Al-Shawi|ma|WAT|1505|1534|4,1,0,0,1|stone|Holy man killed at Humar
silveira|António da Silveira|ib|POR|1524|1530|3,4,2,1,1|ambush|Captain of Asilah, 1525 to 1529
nasirz|Al-Nasir ibn al-Araj|ma|SAA,ARJ|1540|1555|2,3,1,0,1|van|Son of the deposed Al-Araj
filaliq|Governor of Sijilmasa|ma|SAA|1550|1560|3,3,2,0,2|guide|Unnamed in the sources
tamentiti|Ahmad al-Tamentiti|de|TUT|1545|1560|3,4,0,0,1|guide|Elected leader of Tuat
amokrane|Abd al-Aziz of the Ayt Abbas|ma|KAB|1550|1559|5,3,2,0,1|ambush|Sultan of the Kabyle mountains
selim|Selim I|ot|OSM|1512|1520|4,4,5,2,4|moon|Sultan in Constantinople
suleiman|Suleiman the Magnificent|ot|OSM|1520|1566|5,4,5,4,5|moon|Sultan in Constantinople
murad|Murad III|ot|OSM|1574|1595|3,2,4,3,3|moon|Sultan in Constantinople
hcorso|Hasan Corso|ot|OTT|1548|1556|5,3,4,1,2|moon|Corsican-born commander of the janissaries
saffa|Qaid Saffa|ot|OTT|1552|1560|4,1,3,0,1|stone|Defender of the Mashwar
raist|Rais of Tetouan|ma|SAA|1560|1570|2,1,2,5,2|corsair|Unnamed in the sources
mustafaf|Al-Mustafa al-Fil|ma|SAA|1595|1603|4,3,3,0,1|van|Led the relief of Jenne
kinba|Muhammad Kinba|so|SAA|1590|1603|3,2,0,1,1|stone|King of Jenne
mahmud4|Mahmud IV|so|MAL|1590|1610|4,4,0,1,2|rally|Last great mansa of Mali
diogo|Diogo de Almeida|ib|POR|1485|1495|3,4,2,2,1|ambush|Commander in the Shawiya
fmeneses|Fernando de Meneses|ib|POR|1485|1500|3,4,2,3,2|van|Raider of Targa
aires|Aires da Silva|ib|POR|1485|1495|3,2,3,4,2|van|Led the first relief fleet to Graciosa, with pardoned criminals among its men
jcastro|João de Castro|ib|POR|1485|1495|3,3,3,4,3|stone|Brought twenty ships to relieve Graciosa
noronhac|António de Meneses|ib|POR|1485|1495|3,3,3,2,2|stone|Captain of Ceuta and brother of Fernando de Meneses
talha|Talha al-Arusi|ma|WAT|1470|1500|3,4,2,0,2|van|Lord of Ksar el-Kebir. The peace of 1489 gave him land
estopinan|Pedro de Estopiñán|ib|CAS|1495|1505|4,1,3,2,3|stone|Conqueror of Melilla
castro|Rodrigo de Castro|ib|POR|1495|1510|3,4,3,1,1|stone|Captain of Tangier
borba|Vasco Coutinho|ib|POR|1495|1514|4,3,3,1,1|stone|Captain of Asilah
coutinho|João Coutinho|ib|POR|1512|1530|4,3,4,1,1|stone|Son of Borba, captain of Asilah
jmeneses|João de Meneses|ib|POR|1495|1514|3,4,2,3,2|ghazi|Veteran of the African wars
sousa|Nicolau de Sousa|ib|POR|1508|1512|3,1,3,1,1|stone|A captain of Castelo Real
braganza|Jaime of Braganza|ib|POR|1510|1520|3,3,4,2,3|siege|Conqueror of Azammur
gouveia|Captain of Santa Cruz|ib|POR|1530|1536|3,2,4,1,1|stone|Name to be confirmed
mascarenhas|Captain of Safi|ib|POR|1530|1538|3,2,4,1,1|stone|Name to be confirmed
mondejar|Luis Hurtado de Mendoza|ib|CAS|1515|1535|3,3,2,2,2|van|Captain general of Granada
marialva|João Coutinho of Marialva|ib|POR|1471|1471|3,4,2,1,2|van|Fell in the mosque of Asilah
monsanto|Álvaro de Castro|ib|POR|1471|1471|4,2,3,1,3|stone|Lord chamberlain, fell at the castle of Asilah
counselor|Counselor of Al-Juti|ma|IDR|1465|1475|3,4,1,0,1|moon|A cousin of Abu Abd Allah al-Sheikh who served the sharif of Fez and once beat his cousin in the field. Leo Africanus does not give his name
musaq|Qaid Musa|ma|WAT|1495|1495|2,3,1,0,1|van|A qaid of Fez who joined the raiders of Chefchaouen and Tetouan
yaqubq|Qaid Yaqub|ma|WAT|1495|1495|2,3,1,0,1|van|A qaid of Fez, called Acobe by the Portuguese
leitao|Pedro Leitão|ib|POR|1495|1495|2,5,1,0,1|van|Adail of Tangier, the officer who led its raids
jnephew|João de Meneses the Younger|ib|POR|1495|1510|2,4,1,1,1|ghazi|Nephew of the captain of Asilah. The Portuguese called him the Thief
fezcap2|Qaid of the Rumat|ma|WAT|1498|1498|4,1,3,0,3|stone|Commander of the rumat, the sultan’s marksmen, who led 500 crossbowmen and 300 arquebusiers up to Dubdu. His identity is unknown
berrio|Rodrigues Berrio|ib|POR|1500|1510|1,1,2,4,1|van|Pilot of Tavira who knew the bar of Azammur
jmasc|João Mascarenhas|ib|POR|1505|1515|3,4,1,1,2|van|Captain of the light horse and son-in-law of the Count of Borba
rmelo|Rodrigo de Melo|ib|POR|1500|1515|3,3,1,1,2|stone|Count of Tentúgal
zaranghi|Qaid Zaranghi|ma|WAT|1509|1512|4,4,2,0,3|moon|The captain whom the king of Fez sent to take Tafza
tafzaq|Elder of Tafza|ma|TFZ|1460|1509|3,1,1,0,1|stone|Head of the party that ruled Tafza. Unnamed in the sources
jabir|Sheikh of the Banu Jabir|ma|TFZ|1509|1540|1,4,0,0,0|van|Leader of the Arabs who came to help Tafza. Unnamed in the sources
barriga|Lopo Barriga|ib|POR|1508|1524|3,5,1,0,2|ambush|Adail of Safi, the officer who led its raids, feared all over the south
sequeira|João Lopes de Sequeira|ib|POR|1505|1513|3,2,3,3,1|gold|Built the castle of Santa Cruz at Agadir at his own cost and later sold it to the crown
lutete|Qaid Lutete|ma|WAT|1514|1514|2,4,1,0,1|van|One of the two qaids beaten on Good Friday of 1514. Lutete is only what the Portuguese wrote. We found no source that gives his name in Arabic
mafonso|Martim Afonso de Melo|ib|POR|1513|1520|3,4,2,1,1|van|Captain of the new castle at Mazagan
psousa|Pedro de Sousa|ib|POR|1514|1520|3,4,2,1,1|van|Captain of Azammur after João de Meneses
ziyan|Sidi Ziyan|ma|WAT|1514|1514|2,5,0,0,0|van|Sheikh of the Banu Abi Zikr and kinsman of the qaid of Ksar el-Kebir. He fled to the Farrobo hills rather than give Mulay al-Nasir two famous colts
ahmadar|Ahmad al-Arusi|ma|WAT|1510|1520|3,4,1,0,1|van|The young qaid of Ksar el-Kebir. The Portuguese called him Hamete Laroz
jazemq|Qaid of Jazem|ma|WAT|1510|1520|2,4,0,0,1|van|The Portuguese called him Alharte
aminl|Al-Amin of Larache|ma|WAT|1510|1520|2,3,1,0,1|guide|Qaid of Larache
bcout|Bernardo Coutinho|ib|POR|1510|1520|2,5,1,0,1|van|Brother of João Coutinho, always the first into a fight
gvaz|Gonçalo Vaz|ib|POR|1508|1516|2,4,1,0,1|ambush|Guide of raids from Asilah. He was caught at sea and killed in Tetouan in 1516
galego|Fernão Galego|ib|POR|1508|1520|2,4,1,0,1|guide|Adail of Asilah, who rode at the head of the column
pmenalm|Pêro de Meneses|ib|POR|1508|1520|2,5,0,0,1|guide|A guide who knew every ford on the road to Ksar el-Kebir. The people there called him Benarroz
dmen|Duarte de Meneses|ib|POR|1508|1521|3,5,2,1,2|ghazi|Captain of Tangier and later governor of India
burjs|Sheikh of Al-Burj|ma|HIN|1514|1514|3,3,0,0,1|ambush|Unnamed in the sources
afmira|Afonso de Mira|ib|POR|1514|1514|2,3,1,0,1|van|Son of the Count of Mira
kabir|Abd al-Kabir|ma|SAA|1510|1517|2,4,0,0,1|van|Eldest son of Abu Abdallah al-Qaim. He was later killed fighting the Portuguese
pbarr|Pedro Barriga|ib|POR|1514|1520|2,4,0,0,1|van|Nephew of Lopo Barriga
jmend|Jorge Mendes|ib|POR|1514|1520|2,4,1,0,1|van|Led one of Lopo Barriga’s squadrons
bujuma|Sidi Bu Jumaa|ma|DUK|1512|1520|2,4,0,0,1|ambush|Sheikh who rode for Portugal. The Portuguese called him Cide Bugima
amagorq|Qaid of Amagor|ma|SAA|1515|1515|4,2,1,0,1|stone|Uncle of Ahmad al-Araj, taken with his castle. His name is not recorded
cerveira|Álvaro Mendes Cerveira|ib|POR|1510|1520|3,4,2,0,2|van|Brought 200 horse and 50 marksmen from Safi
rahhu|Rahhu ibn Shamut|ma|DUK|1510|1530|4,5,0,0,1|ambush|Warrior of the Awlad Amran, whom the Portuguese called Raho Benxamut. He killed Nuno de Ataíde with a javelin and took back his wife. How his name was written in Arabic is a guess
afonsoat|Afonso de Ataíde|ib|POR|1514|1516|2,3,1,0,1|van|Son-in-law of Nuno de Ataíde, killed beside him in May 1516
abdas|Sheikh of the Abda|ma|DUK|1510|1520|2,4,0,0,1|van|Led 600 riders beside the Portuguese in 1515. Unnamed in the sources
maymun|Sidi Maymun|ma|DUK|1510|1520|2,4,0,0,1|van|Sheikh of the Sharqiya, called Cid Meimam by the Portuguese
gharbs|Sheikh of the Gharbiya|ma|DUK|1510|1520|2,4,0,0,1|ambush|Led 1,000 riders beside the Portuguese in 1515. Unnamed in the sources
dukkali|Sheikh of the Dukkala|ma|DUK|1460|1509|2,4,0,0,1|van|Unnamed in the sources
tagmadk|Sharif of Tagmadart|de|TGM|1460|1509|2,3,1,0,2|guide|Head of the Banu Zaydan. The sources name his sons and not much else
amzwar|Amzwar of Mazgita|de|MZG|1460|1540|2,3,0,0,1|stone|Hereditary headman of the upper Draa. Unnamed here
tansitk|Amzwar of Tansita|de|TNS|1460|1540|2,3,0,0,1|stone|Head of the second line of the upper Draa. Unnamed here
sabihk|Sheikh of the Bani Sabih|de|BSB|1460|1540|1,4,0,0,2|van|Unnamed in the sources
merchd|Merchant-lord of Damnat|ma|HSK|1510|1540|2,2,0,0,3|gold|A rich merchant of Fez who lost his bride to the governor of the town, came back with the sultan’s soldiers and stayed as its lord. Leo knew him and gives no name
haskk|Elder of Damnat|ma|HSK|1460|1509|3,1,1,0,2|stone|Speaks for the towns of Haskura when they agree. Unnamed in the sources
animk|Captain of Animay|ma|ANM|1460|1515|3,4,1,0,1|ambush|Leo tells of a young captain who took the town from his uncle at sixteen, beat the Arabs and 300 Portuguese horse with barely a hundred riders, and was shot dead in the war with Fez. He gives no name
sayyaf|Amr al-Sayyaf|ma|HAH|1465|1486|3,2,0,0,3|rally|Amr ibn Sulayman, called the man of the sword. He avenged al-Jazuli and carried the saint’s coffin before his followers for twenty years
attabk|Elder of Ayt Attab|ma|TFZ|1509|1540|3,2,1,0,2|ambush|He kept his town out of the hands of Fez for three years. Unnamed in the sources
thaalibi|Sheikh of the Thaaliba|ma|THA|1460|1499|2,3,0,1,0|rally|Unnamed in the sources
musad|Musa ibn Hammu|ma|DEB|1460|1480|2,3,0,0,1|ambush|Lord of Dubdu who kept the Arabs out of the town after the fall of the Marinids, as Leo Africanus tells it
debdl|Lord of Dubdu|ma|DEB|1531|1563|2,3,1,0,1|ambush|A lord of the house of Dubdu. His name is uncertain
captang|Captain of Tangier|ib|POR|1580|1603|3,3,3,2,1|stone|Governor for Philip II, who also wears the crown of Portugal
mrashid|Muhammad ibn Rashid|ma|CHE|1539|1562|2,3,1,1,1|ambush|Son of Mulay Ibrahim and lord of Chefchaouen. His dates are uncertain
tumi|Salim al-Tumi|ma|THA|1500|1516|2,3,0,1,0|rally|Sheikh of the Thaaliba and lord of Algiers, who accepted a Spanish fort in front of his harbor in 1510
loureiro|Luís de Loureiro|ib|POR|1510|1553|4,4,3,1,1|stone|Served at the siege of Safi as a young man and became captain of Mazagan in 1541
ibntuda|Abd al-Karim ibn Tuda|ma|SAB,MUT|1570|1580|2,3,1,0,1|van|Qaid of Asilah, who opened it to the Portuguese in 1577
hizir|Hızır Pasha|ot|OTT|1589|1596|3,2,4,3,2|stone|Pasha of Algiers from 1589 to 1591 and again later
zidan|Zidan Abu Maali|ma|SAA|1588|1627|3,3,3,1,2|rally|Son of Ahmad al-Mansur and sultan after him, in Marrakesh
abufaris|Abu Faris Abdallah|ma|SAA|1588|1608|2,2,3,0,1|gold|Son of Ahmad al-Mansur, proclaimed sultan against his brother in 1603
fezcap|Qaid of the Mahalla|ma|WAT|1497|1497|3,4,2,1,1|van|Commander of the mahalla, the sultan’s army on the march, sent against the Castilians at Melilla. His identity is unknown
yuza|Yuza ben Hamete|ma|WAT|1497|1500|1,1,2,1,1|guide|Constable of Melilla, known from a letter he wrote to the Castilians. No source we found gives his name in Arabic. The Spanish spelling probably stands for Yusuf ibn Ahmad, يوسف بن أحمد
gsuarez|Gómez Suárez|ib|CAS|1497|1500|3,1,3,1,2|stone|Alcaide of Chiclana, left in command of the new Melilla
lopom|Lopo Martins|ib|POR|1501|1503|3,1,4,0,0|stone|Held the gate of Tangier alone. Pedro de Mariz calls him Rui Martins
mandari2|Ali al-Mandri II|ma|TET,CHE|1508|1540|3,4,2,1,1|ghazi|Qaid of Tetouan after the elder Al-Mandri. The Portuguese called him Almandarim
magellan|Ferdinand Magellan|ib|POR|1505|1517|3,3,2,3,1|van|A knight of the king’s household who served in the army sent against Azammur, years before his voyage round the world
simaog|Simão Gonçalves|ib|POR|1501|1530|3,2,2,3,1|gold|Captain of Funchal, who came to the help of Castelo Real several times with ships and men at his own cost
southernp|Prince in Azammur|ma|AZM|1513|1513|2,3,1,0,0|van|A prince who had come to help Azammur. Leo Africanus says he escaped down the wall by a rope, and gives no name
barreto|Jorge Barreto|ib|POR|1505|1515|3,4,3,1,1|van|Captain of the light horse, first ashore at Asilah in 1508
asqaid|Qaid of Asilah|ma|WAT|1471|1471|4,2,4,0,1|stone|Held the town for Abu Abd Allah al-Sheikh. His identity is unknown
bencomo|Bencomo|gu|GUA|1482|1495|4,0,0,0,1|ambush|Mencey of Taoro`.split('\n').forEach(l=>{const a=l.split('|');GEN[a[0]]={k:a[0],n:a[1],cu:a[2],f:a[3].split(','),y0:+a[4],y1:+a[5],st:a[6].split(',').map(Number),sk:a[7],note:a[8]}});
const CATI={inf:0,cav:1,art:2,nav:3}; const STN=['Infantry','Cavalry','Artillery','Naval','Siege'];
// officers for realms whose captains nobody wrote down: offices, never invented names
const capPool={ma:['Qaid of the horse','Qaid of the foot','Qaid of the guard'],ib:['Captain of the horse','Captain of the foot','Captain of the ordnance'],ot:['Agha of the sipahis','Agha of the janissaries','Reis of the galleys'],de:['Sheikh of the camel riders','Sheikh of the lancers','Guide of the wells'],so:['Captain of the horse','Captain of the spears','Captain of the boats'],gu:['Lord of the slopes','Lord of the ravines','Lord of the shore']};
// Buildings
const BD={
walls:{n:'Kasbah & walls',g:90,ar:15,d:'+70 wall strength and stronger city guns per level'},
souk:{n:'Souk',g:80,ar:0,d:'+30% gold per level'},
farm:{n:'Irrigation & granary',g:65,ar:0,d:'+40% grain per level'},
barr:{n:'Barracks',g:90,ar:10,d:'I arquebusiers · II heavy horse · III elite guns. Recruits start more experienced'},
foun:{n:'Foundry',g:110,ar:10,d:'I field guns · II siege bombards. +6 arms per level'},
port:{n:'Harbor',g:90,ar:5,d:'I galleys · II caravels · III great ships. +15% gold per level',port:1},
madr:{n:'Madrasa',g:85,ar:0,d:'+4 learning per level',nc:'College'},
shri:{n:'Mosque & zawiya',g:70,ar:0,d:'Less unrest, more piety, spreads your faith',nc:'Church & hospital'}};
// Wonders
const WON={
karaouine:{n:'Pavilions of the Qarawiyin',c:'fez',r:'M',g:420,t:4,fx:{baraka:15,learn:8},d:'+8 learning each turn'},
badi:{n:'Al-Badi Palace',c:'marrakesh',r:'M',g:700,t:6,fx:{auth:12},d:'Vassals and rivals think better of you (+1 relations each turn)'},
benyoussef:{n:'Ibn Yusuf Madrasa',c:'marrakesh',r:'M',g:420,t:4,fx:{baraka:10,learn:8},d:'+8 learning each turn'},
sugar:{n:'Sugar mills of the Sous',c:'taroudant',r:'M',g:360,t:3,fx:{gold:45},d:'+45 gold each turn'},
borj:{n:'Bastions of Fez and Larache',c:'larache',r:'M',g:380,t:4,fx:{wall:1},d:'City guns of the whole realm fire harder'},
alhambra:{n:'Nasrid halls of the Alhambra',c:'granada',r:'M',g:450,t:4,fx:{baraka:12,auth:8},d:'Authority and piety'},
sankore:{n:'Library of Sankoré',c:'timbuktu',r:'M',g:400,t:4,fx:{baraka:12,learn:12},d:'+12 learning each turn'},
mansourah:{n:'Great Mosque of Tlemcen restored',c:'tlemcen',r:'M',g:360,t:3,fx:{baraka:18},d:'A burst of piety'},
jeronimos:{n:'Jerónimos Monastery',c:'lisbon',r:'C',g:600,t:6,fx:{baraka:15,gold:30},d:'+30 gold each turn'},
giralda:{n:'Seville Cathedral & Archive',c:'sevilla',r:'C',g:600,t:6,fx:{baraka:12,learn:10},d:'+10 learning each turn'},
penon:{n:'Arsenal of Algiers',c:'algiers',r:'M',g:480,t:4,fx:{gold:35},d:'+35 gold each turn'}};
// Technologies
const TE={
powder:{b:0,n:'Corned powder',c:40,d:'+10% artillery and arquebus attack'},
andalus:{b:0,n:'Andalusi gunners',c:70,q:'powder',d:'Arquebusiers and elite guns cost 20% less'},
bastion:{b:0,n:'Bastioned forts',c:100,q:'powder',d:'+40 walls in every city'},
drill:{b:0,n:'Volley drill',c:140,q:'andalus',d:'+12% infantry attack'},
crescent:{b:0,n:'Crescent battle order',c:190,q:'drill',d:'+15% cavalry attack'},
register:{b:1,n:'Tax registers',c:40,d:'+12% gold'},
khettara:{b:1,n:'Khettara channels',c:60,q:'register',d:'+20% grain'},
caravan:{b:1,n:'Caravan leagues',c:100,q:'register',d:'+10 gold for every desert city'},
corsairs:{b:1,n:'Letters of marque',c:130,q:'caravan',d:'Ships +12% attack, harbors earn more'},
makhzen:{b:1,n:'Reformed makhzen',c:200,q:'khettara',d:'-25% army upkeep'},
scribes:{b:2,n:'Royal scriptorium',c:45,d:'+3 learning each turn'},
orders:{b:2,n:'Network of lodges',c:70,q:'scribes',d:'Unrest falls faster everywhere'},
envoys:{b:2,n:'Resident envoys',c:90,q:'scribes',d:'Gifts are worth 50% more, treaties come easier'},
patron:{b:2,n:'Court poets & astronomers',c:130,q:'orders',d:'+1 piety and +3 glory each turn'},
caliph:{b:2,n:'Claim to the caliphate',nc:'Universal monarchy',c:220,q:'patron',d:'+15 authority, +25 piety, +60 glory'}};
const TB=['War','State','Faith & letters'];

// Titles of the English Wikipedia articles, looked up on December 27, 2026. REL: no article on the person, so the link goes to a related one
const WIKI={"shaykhw": "Abu Abd Allah al-Sheikh Muhammad ibn Yahya", "burtuqali": "Abu Abd Allah al-Burtuqali Muhammad ibn Muhammad", "ahmadw": "Abu al-Abbas Ahmad ibn Muhammad", "hassun": "Ali Abu Hassun", "qaim": "Abu Abdallah al-Qaim", "araj": "Ahmad al-Araj", "shaykhs": "Mohammed al-Shaykh", "ghalib": "Abdallah al-Ghalib", "mutawakkil": "Abu Abdallah Muhammad II Saadi", "malik": "Abu Marwan Abd al-Malik I Saadi", "mansur": "Ahmad al-Mansur", "judar": "Judar Pasha", "mamun": "Muhammad al-Shaykh al-Ma'mun", "rashid": "Ali ibn Rashid al-Alami", "mandari": "Ali al-Mandri", "hurra": "Sayyida al Hurra", "barbarossa": "Aruj Barbarossa", "hasanagha": "Hasan Agha", "salahreis": "Salah Rais", "hasanpasha": "Hasan Pasha (son of Barbarossa)", "ulujali": "Occhiali", "boabdil": "Muhammad XI of Granada", "zaghal": "Muhammad XII of Granada", "afonso": "Afonso V of Portugal", "prince": "John II of Portugal", "sebastian": "Sebastian, King of Portugal", "stukley": "Thomas Stukley", "cordoba": "Gonzalo Fernández de Córdoba", "navarro": "Pedro Navarro", "bazan": "Álvaro de Bazán, Marquis of Santa Cruz", "cadiz": "Rodrigo Ponce de León, Duke of Cádiz", "mondejar": "Luis Hurtado de Mendoza, 2nd Marquess of Mondéjar", "braganza": "Jaime, Duke of Braganza", "sonni": "Sonni Ali", "askia": "Askia Muhammad I", "askiad": "Askia Daoud", "ishaq": "Askia Ishaq II", "doramas": "Doramas", "bencomo": "Bencomo", "selim": "Selim I", "suleiman": "Suleiman the Magnificent", "murad": "Murad III", "hcorso": "Hasan Corso", "mahmud4": "Mahmud IV (mansa)"},WREL={"marialva": "Count of Marialva", "alba": "Duke of Medina Sidonia", "aveiro": "Duke of Aveiro", "amokrane": "Kingdom of Beni Abbas", "abubakr": "Zawiya Dila'iya"};

// fuller forms of names shortened on the map
const FULLN={"shaykhw": "Abu Abd Allah al-Sheikh Muhammad ibn Yahya", "burtuqali": "Abu Abd Allah al-Burtuqali Muhammad ibn Muhammad", "ahmadw": "Abu al-Abbas Ahmad ibn Muhammad", "mutawakkil": "Abu Abdallah Muhammad II Saadi", "malik": "Abu Marwan Abd al-Malik I Saadi", "mamun": "Muhammad al-Shaykh al-Ma'mun", "nasirp": "Mulay al-Nasir ibn al-Ghalib", "rashid": "Ali ibn Rashid al-Alami", "ataide": "Nuno Fernandes de Ataíde", "cadiz": "Rodrigo Ponce de León, Duke of Cádiz", "cordoba": "Gonzalo Fernández de Córdoba", "bazan": "Álvaro de Bazán, Marquis of Santa Cruz", "sebastian": "Sebastian, King of Portugal", "yusufz": "Mulay Abu al-Hajjaj Yusuf ibn Zayyan", "arusi": "Abd al-Wahid ibn Talha al-Arusi", "shawi": "Sheikh Abu al-Hasan al-Shawi", "tamentiti": "Qaid Ahmad ibn Umar al-Tamentiti", "mustafaf": "Qaid al-Mustafa al-Fil", "kinba": "Jenne-koi Muhammad Kinba", "diogo": "Diogo Fernandes de Almeida", "jcastro": "João de Castro, Count of Monsanto", "borba": "Vasco Coutinho, Count of Borba", "braganza": "Jaime, Duke of Braganza", "mondejar": "Luis Hurtado de Mendoza, 2nd Marquess of Mondéjar", "marialva": "João Coutinho, Count of Marialva", "monsanto": "Álvaro de Castro, Count of Monsanto"};
