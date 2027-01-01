// ---------- 1591, second part: the small towns of Ottoman Africa, the empire's own cities and Egypt, more of Iberia, more of the Sahara ----------
// Loaded after ottoman.js. Town lines have the same form as there. Events and missions for the realms added here are in maghreb2.js.
// A "~" marks a place that is roughly placed, or of which we only know that it stood before and after 1591.
[['HNS','Hanansha','Hanansha','#9a7b3f','ma','M','qalatsinan','The Harar lead them, and nobody crosses between Constantine and Tunis without them. In the words of the tribe itself, a third of the country is theirs, a third the Sheikh al-Arab’s, and a third the Turks’.'],
['DWD','Dawawida','Dawawida','#c98b2f','ma','M','awladjallal','The Arabs of the Zab and the steppe below the Awras. Their chief is called Sheikh al-Arab. Algiers hands him a robe and is glad when he wears it.'],
['BAM','Bani Amir','Bani Amir','#7c6f9a','ma','M','tasala','Horsemen of the plains behind Oran. Some of them sell Spain grain and some of them sell Algiers news about Spain.'],
['AWR','Jabal Awras','Awras','#5f7f4f','ma','M','manaa','Berber villages with granaries on the cliffs. Each valley has its own elders. The Turks at Biskra can see the mountain from the wall.'],
['WSL','Jabal Wislat','Wislat','#7a8f6a','ma','M','wislat','A mountain in sight of Kairouan that has not paid a tax in anyone’s memory.'],
['ASD','Awlad Said','Awlad Said','#b06a4a','ma','M','jamm','Arabs of the Tunisian coast plain. They took money from Spain while Spain was there, and have never forgiven the Turks for winning.'],
['JRB','Sheikhs of Jarba','Jarba','#4fa0a0','ma','M','jarba','The house of Jallud has led the island since 1560. It answers to Tripoli, though Tunis is nearer.'],
['MHM','Mahamid','Mahamid','#a5823c','de','M','jawsh','The Arabs of the plain between Tripoli and Jabal Nafusa, and the strongest of them all in the west of the province.'],
['ASL','Awlad Sulayman','Awlad Sulayman','#c2703a','de','M','surt','They camp from the gulf of Surt to the gardens of Fezzan, and take their share of the dates wherever they stop.'],
['BRQ','Tribes of Barqa','Barqa','#8fa05a','de','M','darna','The sultan has counted this country as his since he took Egypt. The tribes have heard about it. There is no garrison between Misrata and Alexandria.'],
['SIW','Jamaa of Siwa','Siwa','#d0a86a','de','M','siwa','A town of salt and mud on a rock, ruled by its own elders, with the best dates on the road to Egypt.'],
['SDS','Zawiya of Sidi al-Shaykh','Al-Abyad','#3f8f7a','de','M','abyad','Abd al-Qadir ibn Muhammad, whom everyone calls Sidi al-Shaykh, teaches at Al-Abyad and has more horsemen among his pupils than most sultans have in their pay.']
].forEach(a=>{if(FAC[a[0]])throw Error('realm '+a[0]);FAC[a[0]]={n:a[1],s:a[2],c:a[3],cult:a[4],r:a[5],cap:a[6],d:a[7]};NAFF.add(a[0])});
const NAF2=`tafasra|Tafasra|-1.64|34.69||M|1|OTT
arzaw|Arzaw|-.3|35.85|po|M|1|OTT
tasala|Tasala|-.78|35.25|o~|M|2|BAM
aghbal|Aghbal|-.97|35.47|o~|M|1|BAM
tagdamt|Tagdamt|1.27|35.34|o~|M|1|OTT
wansharis|Wansharis|1.62|35.82|o~|M|1|OTT
majaja|Majaja|1.42|36.27|o|M|1|OTT
takush|Takush|7.38|37.06|po~|M|1|OTT
bastion|Bastion of France|8.52|36.89|p|C|1|OTT
qalma|Qalma|7.43|36.46|o~|M|1|OTT
firjiwa|Firjiwa|5.94|36.42|o~|M|1|OTT
bilizma|Bilizma|6.08|35.62|~|M|1|OTT
qantara|Al-Qantara of the Zab|5.7|35.22|d|M|1|OTT
mansuriya|Al-Mansuriya|5.48|36.66|po~|M|1|OTT
tifash|Tifash|7.78|36.15|~|M|1|HNS
qalatsinan|Qalat Sinan|8.33|35.76||M|3|HNS
suqahras|Souk Ahras|7.95|36.29|o~|M|1|HNS
maskiyana|Maskiyana|7.66|35.64|o~|M|1|HNS
manaa|Manaa|6.0|35.17||M|2|AWR
mashunash|Mashunash|6.0|34.95|d|M|1|AWR
ghasira|Ghasira|6.24|35.07|o|M|1|AWR
baghaya|Baghaya|7.11|35.52|~|M|1|AWR
awladjallal|Awlad Jallal|5.06|34.43|d|M|2|DWD
burjzab|Al-Burj of the Zab|5.22|34.74|d|M|1|DWD
umash|Umash|5.69|34.67|do|M|1|DWD
badiszab|Badis of the Zab|6.77|34.77|d~|M|1|DWD
mansurabiban|Mansura of the Gates|4.47|36.08|o~|M|1|ABB
qarqur|Qarqur|5.05|36.33|o~|M|1|ABB
maqqara|Maqqara|5.08|35.63|o~|M|1|ABB
laghwat|Laghwat|2.87|33.8|d|M|2|ABB
tajmut|Tajmut|2.53|33.88|d~|M|1|ABB
aynmadi|Ayn Madi|2.3|33.79|d|M|1|ABB
zakkar|Zakkar|3.36|34.43|o~|M|1|ABB
masad|Masad|3.5|34.16|do~|M|1|ABB
awrir|Awrir|4.55|36.72|o~|M|1|KUK
buqni|Buqni|3.87|36.5|o~|M|1|KUK
jamaa|Jamaa|6.0|33.53|do|M|1|TGR
qimar|Qimar of Suf|6.8|33.49|do~|M|1|TGR
balidatamr|Balidat Amr|5.97|32.9|do~|M|1|TGR
qulayas|Al-Qulaya of the Desert|2.88|30.58|d|M|1|WRG
abyad|Al-Abyad|.55|32.89|d|M|2|SDS
arbawat|Arbawat|.58|33.1|d|M|1|SDS
shallala|Shallala of the Ksour|.07|33.03|d|M|1|SDS
ghasul|Al-Ghasul|1.2|33.38|d~|M|1|SDS
brizina|Brizina|1.25|33.1|d|M|1|SDS
stitan|Stitan|1.23|33.76|d~|M|1|SDS
ish|Ish|-1.02|32.52|d|M|1|FIG
sfisifa|Sfisifa|-.86|32.73|d|M|1|FIG
mughrar|Mughrar|-.58|32.51|d|M|1|FIG
sharwin|Sharwin|-.27|29.02|d|M|1|SAA
talmin|Talmin|-.53|29.32|d~|M|1|SAA
awjarut|Awjarut|.32|28.75|d|M|1|SAA
tamast|Tamast|-.28|27.5|d~|M|1|SAA
sali|Sali|.02|26.95|d|M|1|SAA
raqqan|Raqqan|.17|26.72|d|M|1|SAA
awlaf|Awlaf|1.08|26.97|d~|M|1|SAA
insalah|In Salah|2.47|27.2|d~|M|2|SAA
janat|Janat|9.48|24.56|d|M|1|AZJ
sirdalis|Sirdalis|10.6|25.78|do|M|1|AZJ
matar|Matar|9.66|37.04|o|M|1|OSM
tuburba|Tuburba|9.84|36.83|o|M|1|OSM
majazbab|Majaz al-Bab|9.61|36.65|o|M|1|OSM
tabursuq|Tabursuq|9.25|36.46||M|1|OSM
zaghwan|Zaghwan|10.14|36.4|o|M|1|OSM
harqala|Harqala|10.5|36.03|po|M|1|OSM
tabulba|Tabulba|10.97|35.64|po|M|1|OSM
jabanyana|Jabanyana|10.9|35.03|o|M|1|OSM
qarqana|Qarqana|11.13|34.72|po|M|1|OSM
thala|Thala|8.67|35.57|o~|M|1|OSM
subayba|Subayba|9.07|35.54|~|M|1|OSM
fariyana|Fariyana|8.56|34.95|do|M|1|OSM
tamaghza|Tamaghza|7.94|34.38|d|M|1|OSM
duz|Duz|9.02|33.46|do~|M|1|OSM
matmata|Matmata|9.97|33.54|o|M|1|OSM
shanini|Shanini|10.27|32.91||M|1|OSM
jarjis|Jarjis|11.11|33.5|po|M|1|OSM
wislat|Jabal Wislat|9.72|35.87|~|M|2|WSL
kisra|Kisra|9.36|35.81||M|1|WSL
jamm|Al-Jamm|10.71|35.3||M|2|ASD
sarman|Surman|12.57|32.76|o|M|1|OSM
zawiyag|Al-Zawiya|12.76|32.76|o|M|1|OSM
lebda|Lebda|14.28|32.64|po|M|1|OSM
tarhuna|Tarhuna|13.63|32.43|o|M|1|OSM
kikla|Kikla|12.71|32.07|o|M|1|OSM
jawsh|Al-Jawsh|11.68|32.0|d|M|2|MHM
tiji|Tiji|11.37|32.02|do|M|1|MHM
mizda|Mizda|12.98|31.44|d|M|1|MHM
qaryat|Al-Qaryat|13.58|30.39|do~|M|1|MHM
kabaw|Kabaw|11.33|31.85||M|1|NFS
zintan|Zintan|12.25|31.93|o|M|1|NFS
sinawan|Sinawan|10.6|31.03|d|M|1|GHD
surt|Surt|16.59|31.2|o~|M|2|ASL
bunujaym|Bu Nujaym|15.42|30.58|do~|M|1|ASL
hun|Hun|15.94|29.12|d|M|1|FZN
zalla|Zalla|17.55|28.55|d|M|1|FZN
fuqaha|Al-Fuqaha|16.35|27.84|d|M|1|FZN
tamassa|Tamassa|15.8|26.37|d|M|1|FZN
umaranib|Umm al-Aranib|14.75|26.13|do~|M|1|FZN
awbari|Awbari|12.77|26.59|d|M|1|FZN
samnu|Samnu|14.9|27.27|d|M|1|FZN
idri|Idri|13.05|27.45|d|M|1|FZN
jalu|Jalu|21.55|29.03|dh|M|1|AWJ
darna|Darna|22.64|32.77|ph|M|2|BRQ
binghazi|Barniq, now Benghazi|20.07|32.12|poh|M|1|BRQ
tukra|Tukra|20.57|32.53|oh~|M|1|BRQ
barqatown|Old Barqa|20.85|32.49|oh~|M|1|BRQ
tulmaytha|Tulmaytha|20.95|32.71|poh~|M|1|BRQ
marsasusa|Marsa Susa|21.97|32.9|poh~|M|1|BRQ
ajdabiya|Ajdabiya|20.22|30.76|doh~|M|1|BRQ
tubruq|Tobruk|23.96|32.08|poh~|M|1|BRQ
uqayla|Al-Uqayla|19.2|30.26|doh~|M|1|BRQ
sallum|Al-Sallum|25.15|31.55|poh~|M|1|BRQ
baratun|Al-Baratun|27.24|31.35|poh~|M|1|BRQ
siwa|Siwa|25.52|29.2|dh|M|2|SIW
qara|Qara|26.5|29.62|dh|M|1|SIW
bahariyya|Al-Bahariyya|28.86|28.35|dh|M|1|OSM
farafra|Al-Farafra|27.97|27.06|dh|M|1|OSM
dakhla|Al-Qasr of Dakhla|28.89|25.7|dh|M|2|OSM
kharja|Al-Kharja|30.55|25.44|dh|M|1|OSM
damanhur|Damanhur|30.47|31.04|h|M|2|OSM
fuwwa|Fuwwa|30.55|31.2|h|M|2|OSM
burullus|Al-Burullus|31.09|31.56|poh|M|1|OSM
mansuram|Al-Mansura|31.38|31.04|h|M|2|OSM
tanta|Tanta|31.0|30.79|oh|M|1|OSM
minuf|Minuf|30.93|30.47|h|M|2|OSM
bilbays|Bilbays|31.56|30.42|h|M|2|OSM
khanqa|Al-Khanqa|31.37|30.22|oh|M|1|OSM
zifta|Zifta|31.24|30.71|oh|M|1|OSM
manzala|Al-Manzala|31.94|31.16|ph|M|1|OSM
salihiyya|Al-Salihiyya|32.0|30.78|oh|M|1|OSM
qatya|Qatya|32.75|30.97|dh|M|1|OSM
suways|Suez|32.55|29.97|ph|M|2|OSM
tur|Al-Tur|33.6|28.24|ph|M|1|OSM
atfih|Atfih|31.25|29.41|oh|M|1|OSM
banisuwayf|Bani Suwayf|31.1|29.07|oh|M|2|OSM
bahnasa|Al-Bahnasa|30.65|28.53|h|M|1|OSM
mallawi|Mallawi|30.84|27.73|oh|M|2|OSM
manfalut|Manfalut|30.97|27.31|h|M|2|OSM
abutij|Abu Tij|31.32|27.04|oh|M|1|OSM
tahta|Tahta|31.5|26.77|oh|M|1|OSM
akhmim|Akhmim|31.75|26.56|h|M|2|OSM
farshut|Farshut|32.16|26.05|oh|M|1|OSM
qina|Qina|32.72|26.16|h|M|2|OSM
qus|Qus|32.76|25.92|h|M|2|OSM
aqsur|Al-Aqsur|32.64|25.69|oh|M|1|OSM
isna|Isna|32.55|25.29|h|M|1|OSM
idfu|Idfu|32.87|24.98|oh|M|1|OSM
aswan|Aswan|32.9|24.09|h|M|2|OSM
silivri|Silivri|28.25|41.07|ph|M|2|OSM
yalova|Yalova|29.27|40.65|poh|M|1|OSM
gemlik|Gemlik|29.15|40.43|poh|M|1|OSM
mihalic|Mihaliç|28.36|40.22|oh|M|2|OSM
bandirma|Bandırma|27.97|40.35|poh|M|1|OSM
biga|Biga|27.24|40.23|oh|M|2|OSM
canakkale|Kale-i Sultaniye|26.41|40.15|ph|M|2|OSM
ezine|Ezine|26.34|39.79|oh|M|1|OSM
edremit|Edremit|27.02|39.6|oh|M|2|OSM
bergama|Bergama|27.18|39.12|h|M|2|OSM
balikesir|Balıkesir|27.89|39.65|oh|M|3|OSM
inegol|İnegöl|29.51|40.08|oh|M|2|OSM
bilecik|Bilecik|29.98|40.14|h|M|2|OSM
eskisehir|Eskişehir|30.52|39.78|oh|M|2|OSM
seyitgazi|Seyitgazi|30.69|39.44|oh|M|1|OSM
geyve|Geyve|30.3|40.51|oh|M|1|OSM
bolu|Bolu|31.61|40.74|oh|M|3|OSM
mudurnu|Mudurnu|31.21|40.46|oh|M|2|OSM
eregli|Ereğli on the Black Sea|31.42|41.28|ph|M|2|OSM
safranbolu|Taraklıborlu|32.69|41.25|oh|M|2|OSM
gerede|Gerede|32.2|40.8|oh|M|2|OSM
beypazari|Beypazarı|31.92|40.17|oh|M|2|OSM
ayas|Ayaş|32.33|40.02|oh|M|1|OSM
cankiri|Çankırı|33.58|40.6|h|M|2|OSM
sivrihisar|Sivrihisar|31.54|39.45|h|M|2|OSM
kochisar|Koçhisar|33.54|38.94|oh|M|1|OSM
larende|Larende|33.22|37.18|h|M|3|OSM
ermenek|Ermenek|32.89|36.64|h|M|2|OSM
mamure|Mamure|32.9|36.08|ph|M|1|OSM
seydisehir|Seydişehir|31.85|37.42|oh|M|2|OSM
beysehir|Beyşehir|31.73|37.68|h|M|2|OSM
aksehir|Akşehir|31.42|38.36|oh|M|2|OSM
ilgin|Ilgın|31.91|38.28|oh|M|1|OSM
karahisar|Afyonkarahisar|30.54|38.76|h|M|3|OSM
sandikli|Sandıklı|30.27|38.47|oh|M|1|OSM
bolvadin|Bolvadin|31.05|38.71|oh|M|1|OSM
isparta|Isparta|30.55|37.76|oh|M|2|OSM
egirdir|Eğirdir|30.85|37.87|h|M|2|OSM
burdur|Burdur|30.29|37.72|oh|M|2|OSM
elmali|Elmalı|29.92|36.74|oh|M|2|OSM
finike|Finike|30.15|36.3|ph|M|1|OSM
megri|Meğri|29.12|36.62|ph|M|1|OSM
mugla|Muğla|28.36|37.21|oh|M|2|OSM
milas|Milas|27.78|37.32|h|M|2|OSM
bodrum|Bodrum|27.43|37.03|ph|M|1|OSM
aydin|Güzelhisar of Aydın|27.84|37.85|oh|M|2|OSM
balat|Balat|27.28|37.5|oh|M|1|OSM
ayasuluk|Ayasuluk|27.37|37.95|h|M|2|OSM
tire|Tire|27.73|38.09|oh|M|3|OSM
birgi|Birgi|28.07|38.25|oh|M|2|OSM
nazilli|Nazilli|28.32|37.91|oh|M|1|OSM
denizli|Denizli|29.09|37.77|h|M|2|OSM
alasehir|Alaşehir|28.52|38.35|h|M|2|OSM
akhisar|Akhisar|27.84|38.92|oh|M|2|OSM
gordes|Gördes|28.29|38.93|oh|M|2|OSM
demirci|Demirci|28.66|39.05|oh|M|1|OSM
simav|Simav|28.98|39.09|oh|M|1|OSM
gediz|Gediz|29.39|38.99|oh|M|1|OSM
usak|Uşak|29.41|38.67|oh|M|2|OSM
foca|Foça|26.75|38.67|ph|M|1|OSM
cesme|Çeşme|26.31|38.32|ph|M|2|OSM
urla|Urla|26.76|38.32|oh|M|1|OSM
tavsanli|Tavşanlı|29.5|39.54|oh|M|1|OSM
manavgat|Manavgat|31.44|36.79|oh|M|1|OSM
limni|Lemnos|25.06|39.87|ph|C|1|OSM
imroz|Imbros|25.9|40.2|oh|C|1|OSM
bozcaada|Tenedos|26.07|39.83|ph|M|1|OSM
tasoz|Thasos|24.7|40.78|poh|C|1|OSM
sisam|Samos|26.98|37.76|poh|C|1|OSM
naksa|Naxos|25.38|37.1|ph|C|2|OSM
andra|Andros|24.93|37.84|ph|C|1|OSM
milos|Milos|24.42|36.74|ph|C|1|OSM
santorini|Santorini|25.43|36.42|ph|C|1|OSM
iskiri|Skyros|24.57|38.9|ph|C|1|OSM
girne|Kyrenia|33.32|35.34|ph|C|1|OSM
limasol|Limassol|33.04|34.68|ph|C|1|OSM
larnaka|Larnaca|33.6|34.92|poh|C|1|OSM
tekirdag|Tekirdağ|27.51|40.98|ph|M|2|OSM
corlu|Çorlu|27.8|41.16|oh|M|2|OSM
luleburgaz|Lüleburgaz|27.36|41.4|oh|M|2|OSM
kesan|Keşan|26.63|40.86|oh|M|1|OSM
enez|Enez|26.08|40.72|ph|M|2|OSM
dimetoka|Dimetoka|26.5|41.35|h|M|2|OSM
gumulcine|Gümülcine|25.41|41.12|h|M|2|OSM
iskece|İskeçe|24.88|41.14|oh|M|1|OSM
drama|Drama|24.15|41.15|h|M|2|OSM
serres|Serres|23.55|41.09|h|M|3|OSM
demirhisar|Demirhisar|23.39|41.24|h|M|1|OSM
ustrumca|Strumica|22.64|41.43|h|M|2|OSM
vardaryenice|Yenice on the Vardar|22.41|40.79|oh|M|2|OSM
vodina|Vodina|22.04|40.8|oh|C|1|OSM
karaferye|Karaferye|22.2|40.52|h|M|2|OSM
serfice|Serfice|21.99|40.19|h|M|1|OSM
kesriye|Kastoria|21.27|40.52|h|C|2|OSM
manastir|Manastır|21.33|41.03|oh|M|3|OSM
pirlepe|Prilep|21.55|41.35|oh|C|2|OSM
ohri|Ohrid|20.8|41.12|h|C|3|OSM
gorice|Korçë|20.78|40.62|oh|M|2|OSM
elbasan|Elbasan|20.08|41.11|h|M|3|OSM
berat|Berat|19.95|40.7|h|M|2|OSM
ergiri|Gjirokastër|20.14|40.08|h|M|2|OSM
himara|Himara|19.74|40.1|oh~|C|1|OSM
narda|Arta|20.99|39.16|h|C|2|OSM
mecova|Metsovo|21.18|39.77|oh|C|1|OSM
tirhala|Trikala|21.77|39.55|h|M|3|OSM
grevena|Grevena|21.43|40.08|oh|C|1|OSM
alasonya|Elassona|22.19|39.89|oh|C|1|OSM
domokos|Domokos|22.3|39.13|h|C|1|OSM
golos|Volos|22.94|39.36|ph|M|1|OSM
izdin|Zitouni|22.43|38.9|h|M|2|OSM
salona|Salona|22.38|38.53|h|C|1|OSM
livadya|Livadia|22.88|38.44|h|C|2|OSM
istefe|Thebes|23.32|38.32|h|C|2|OSM
karpenisi|Karpenisi|21.79|38.91|oh|C|1|OSM
angelokastro|Angelokastro|21.3|38.57|h|C|1|OSM
gordos|Corinth|22.93|37.91|h|C|2|OSM
kalavrita|Kalavryta|22.11|38.03|oh|C|1|OSM
gastuni|Gastouni|21.25|37.85|oh|C|1|OSM
arkadya|Arkadia|21.7|37.25|h|C|2|OSM
navarin|Navarino|21.7|36.94|ph|M|2|OSM
koron|Coron|21.96|36.8|ph|M|2|OSM
kalamata|Kalamata|22.11|37.04|oh|C|1|OSM
mizistra|Mistra|22.37|37.07|h|C|3|OSM
manya|Mani|22.4|36.62|oh~|C|1|OSM
tripolice|Tripolitsa|22.37|37.51|oh|C|1|OSM
siderokapsa|Siderokapsa|23.7|40.54|oh|C|2|OSM
aynaroz|Mount Athos|24.25|40.23|oh|C|1|OSM
karystos|Karystos|24.42|38.01|h|M|1|OSM
sile|Şile|29.61|41.18|poh|M|1|OSM
kandira|Kandıra|30.15|41.07|oh|M|1|OSM
gebze|Gebze|29.43|40.8|oh|M|2|OSM
karamursel|Karamürsel|29.61|40.69|poh|M|1|OSM
catalca|Çatalca|28.46|41.14|oh|M|1|OSM
akcakoca|Akçakoca|31.12|41.09|poh|M|1|OSM
duzce|Düzce|31.16|40.84|oh|M|1|OSM
hendek|Hendek|30.75|40.8|oh|M|1|OSM
tarakli|Taraklı|30.49|40.4|oh|M|1|OSM
goynuk|Göynük|30.78|40.4|oh|M|2|OSM
nallihan|Nallıhan|31.35|40.19|oh|M|1|OSM
mihaliccik|Mihalıççık|31.5|39.86|oh|M|1|OSM
sogut|Söğüt|30.18|40.02|oh|M|2|OSM
yenisehirb|Yenişehir of Bursa|29.65|40.26|oh|M|2|OSM
bozuyuk|Bozüyük|30.04|39.9|oh|M|1|OSM
kirmasti|Kirmastı|28.4|40.04|oh|M|2|OSM
manyas|Manyas|27.97|40.05|oh|M|1|OSM
gonen|Gönen|27.65|40.1|oh|M|1|OSM
bigadic|Bigadiç|28.13|39.39|oh|M|1|OSM
sindirgi|Sındırgı|28.18|39.24|oh|M|1|OSM
soma|Soma|27.61|39.19|oh|M|1|OSM
kirkagac|Kırkağaç|27.67|39.1|oh|M|1|OSM
ayazmend|Ayazmend|26.78|39.22|oh|M|1|OSM
ayvacik|Ayvacık|26.4|39.6|oh|M|1|OSM
bayramic|Bayramiç|26.61|39.81|oh|M|1|OSM
lapseki|Lapseki|26.69|40.34|poh|M|1|OSM
menemen|Menemen|27.07|38.61|oh|M|2|OSM
turgutlu|Turgutlu|27.7|38.5|oh|M|1|OSM
kula|Kula|28.65|38.55|oh|M|2|OSM
selendi|Selendi|28.87|38.74|oh|M|1|OSM
esme|Eşme|28.97|38.4|oh|M|1|OSM
bayindir|Bayındır|27.65|38.22|oh|M|1|OSM
sultanhisar|Sultanhisar|28.16|37.89|oh|M|1|OSM
bozdogan|Bozdoğan|28.31|37.67|oh|M|1|OSM
karacasu|Karacasu|28.61|37.73|oh|M|1|OSM
cine|Çine|28.06|37.61|oh|M|1|OSM
soke|Söke|27.41|37.75|oh|M|1|OSM
kusadasi|Kuşadası|27.26|37.86|poh|M|1|OSM
seferihisar|Seferihisar|26.84|38.2|oh|M|1|OSM
karaburun|Karaburun|26.51|38.64|oh|M|1|OSM
tavas|Tavas|29.07|37.57|oh|M|1|OSM
buldan|Buldan|28.83|38.05|oh|M|1|OSM
calc|Çal|29.4|38.08|oh|M|1|OSM
honaz|Honaz|29.27|37.76|h|M|1|OSM
koycegiz|Köyceğiz|28.68|36.97|oh|M|1|OSM
acipayam|Karaağaç of Denizli|29.35|37.43|oh|M|1|OSM
datca|Datça|27.69|36.73|oh|M|1|OSM
golhisar|Gölhisar|29.51|37.15|oh|M|1|OSM
tefenni|Tefenni|29.78|37.31|oh|M|1|OSM
istanos|İstanos|30.2|37.07|oh|M|1|OSM
kasa|Andifli|29.64|36.2|poh|M|1|OSM
serik|Serik|31.1|36.92|oh|M|1|OSM
akseki|Akseki|31.79|37.05|oh|M|1|OSM
selinti|Selinti|32.32|36.27|oh|M|1|OSM
bozkir|Bozkır|32.25|37.19|oh|M|1|OSM
hadim|Hadim|32.46|36.99|oh|M|1|OSM
mut|Mut|33.44|36.64|h|M|2|OSM
gulnar|Gülnar|33.4|36.34|oh|M|1|OSM
karapinar|Sultaniye|33.55|37.72|oh|M|2|OSM
doganhisar|Doğanhisar|31.68|38.15|oh|M|1|OSM
yalvac|Yalvaç|31.18|38.29|oh|M|2|OSM
karaagac|Karaağaç of Yalvaç|31.37|38.08|oh|M|1|OSM
uluborlu|Uluborlu|30.45|38.08|h|M|2|OSM
keciborlu|Keçiborlu|30.3|37.94|oh|M|1|OSM
aglasun|Ağlasun|30.53|37.65|oh|M|1|OSM
bucak|Bucak|30.6|37.46|oh|M|1|OSM
geyikler|Geyikler|30.17|38.07|oh|M|1|OSM
isikli|Işıklı|29.85|38.32|oh|M|1|OSM
banaz|Banaz|29.75|38.74|oh|M|1|OSM
emet|Emet|29.26|39.34|oh|M|1|OSM
kadinhani|Kadınhanı|32.21|38.24|oh|M|1|OSM
cubuk|Çubuk|33.03|40.24|oh|M|1|OSM
kalecik|Kalecik|33.41|40.1|h|M|2|OSM
bala|Bala|33.12|39.55|oh|M|1|OSM
yabanabad|Yabanabad|32.65|40.47|oh|M|1|OSM
cerkes|Çerkeş|32.89|40.81|oh|M|1|OSM
viransehir|Viranşehir of Bolu|32.53|40.95|oh|M|1|OSM
mengen|Mengen|32.08|40.94|oh|M|1|OSM
devrek|Devrek|31.96|41.22|oh|M|1|OSM
arac|Araç|33.33|41.24|oh|M|1|OSM
kursunlu|Kurşunlu|33.26|40.84|oh|M|1|OSM
keskin|Keskin|33.58|39.67|oh|M|1|OSM
malkara|Malkara|26.9|40.89|oh|M|1|OSM
ipsala|İpsala|26.38|40.92|oh|M|2|OSM
hayrabolu|Hayrabolu|27.11|41.21|oh|M|2|OSM
ferecik|Ferecik|26.17|40.89|h|M|2|OSM
zihna|Zihna|23.83|41.0|h|C|2|OSM
avrethisar|Avrethisar|22.9|40.95|h|C|1|OSM
doyran|Doyran|22.72|41.18|oh|C|1|OSM
langaza|Langaza|23.07|40.75|oh|C|1|OSM
platamon|Platamon|22.6|40.0|ph|C|1|OSM
florina|Florina|21.41|40.78|oh|C|2|OSM
pogradec|Pogradec|20.65|40.9|oh|M|1|OSM
ermiye|Almyros|22.76|39.18|oh|M|1|OSM
vonica|Vonitsa|20.89|38.92|ph|C|1|OSM
androusa|Androusa|21.94|37.11|h|C|1|OSM
londar|Leontari|22.14|37.32|h|C|1|OSM
karitena|Karytaina|22.04|37.48|h|C|1|OSM
qarabulli|Al-Qarabulli|13.72|32.75|o~|M|1|OSM
ujaylat|Al-Ujaylat|12.38|32.76|o~|M|1|OSM
haraba|Al-Haraba|11.85|31.9|o~|M|1|NFS
wazin|Wazin|10.67|31.95||M|1|NFS
shakshuk|Shakshuk|11.9|32.05|do~|M|1|MHM`;
const ids2=[];
for(const l of NAF2.split('\n')){const a=l.split('|'),F0=a[4];if(a.length!==8||CONQ5.some(c=>c.id===a[0])||!FAC[a[7]])throw Error('town '+l);ids2.push(a[0]);if(+a[6]<3)MINOR91.push(a[0]);CONQ5.push({id:a[0],n:a[1],lon:+a[2],lat:+a[3],port:F0.includes('p'),des:F0.includes('d'),open:F0.includes('o'),rough:F0.includes('~'),r:a[5],lv5:[0,0,0,0,+a[6]],own5:['OSM','OSM','OSM','OSM',a[7]],prov:null,naf:1,...(F0.includes('h')?{hm:1}:{})})}
// towns that were already on the map and change hands, or are inhabited again
{const own=(id,f)=>{const c=CONQ5.find(c=>c.id===id);if(!c)throw Error(id);c.own5=[0,1,2,3].map(k=>own5(c,k)).concat(f)},T=CONQ5.find(c=>c.id==='taoudenni');own('jarba','JRB');own('boussemghoun','SDS');own('taoudenni','SON');T.lv5=[0,0,0,0,1]}
// ---------- Iberia ----------
// The same lines as in towns.js: sizes for 1472, 1510, 1541, 1576 and 1591, and the crown. Towns north of 41.1 are only on the old map of the Iberian Union in 1591
const IBT=`pombal|Pombal|-8.63|39.92||C|11111|POR
torresnovas|Torres Novas|-8.54|39.48||C|11222|POR
alcobaca|Alcobaça|-8.98|39.55|o|C|11111|POR
peniche|Peniche|-9.38|39.36|p|C|11122|POR
cascais|Cascais|-9.42|38.7|p|C|11222|POR
trancoso|Trancoso|-7.35|40.78||C|22222|POR
almeida|Almeida|-6.91|40.73||C|11222|POR
crato|Crato|-7.64|39.27||C|11111|POR
avis|Avis|-7.89|39.06||C|11111|POR
arraiolos|Arraiolos|-7.98|38.72||C|11111|POR
vilavicosa|Vila Viçosa|-7.42|38.78||C|12222|POR
campomaior|Campo Maior|-7.07|39.02||C|12222|POR
ourique|Ourique|-8.23|37.65|o|C|11111|POR
odemira|Odemira|-8.64|37.6||C|11111|POR
alcoutim|Alcoutim|-7.47|37.47||C|11111|POR
portimao|Vila Nova de Portimão|-8.54|37.14|p|C|11222|POR
buarcos|Buarcos|-8.88|40.17|p|C|11111|POR
lamego|Lamego|-7.81|41.09||C|22333|POR
brihuega|Brihuega|-2.87|40.76||C|22222|CAS
siguenza|Sigüenza|-2.64|41.07||C|33333|CAS
alarcon|Alarcón|-2.08|39.55||C|22211|CAS
sanclemente|San Clemente|-2.43|39.4|o|C|11222|CAS
hellin|Hellín|-1.7|38.51||C|12222|CAS
jumilla|Jumilla|-1.33|38.47||C|22222|CAS
mula|Mula|-1.49|38.04||C|22222|CAS
mojacar|Mojácar|-1.85|37.14||M|21111|GRA,CAS,CAS,CAS,CAS
purchena|Purchena|-2.36|37.35||M|22211|GRA,CAS,CAS,CAS,CAS
huescar|Huéscar|-2.54|37.81||M|22222|GRA,CAS,CAS,CAS,CAS
adra|Adra|-3.02|36.75|p|M|21111|GRA,CAS,CAS,CAS,CAS
motril|Motril|-3.52|36.75||M|11222|GRA,CAS,CAS,CAS,CAS
ugijar|Ugíjar|-3.05|36.96|o|M|11111|GRA,CAS,CAS,CAS,CAS
coin|Coín|-4.76|36.66||M|21111|GRA,CAS,CAS,CAS,CAS
moron|Morón de la Frontera|-5.45|37.12||C|22222|CAS
estepa|Estepa|-4.88|37.29||C|22222|CAS
marchena|Marchena|-5.42|37.33||C|22333|CAS
lebrija|Lebrija|-6.08|36.92||C|22222|CAS
ayamonte|Ayamonte|-7.4|37.21|p|C|11222|CAS
gibraleon|Gibraleón|-6.97|37.38||C|22222|CAS
aracena|Aracena|-6.56|37.89||C|11222|CAS
constantina|Constantina|-5.62|37.87||C|22222|CAS
fuenteobejuna|Fuente Obejuna|-5.42|38.27|o|C|22222|CAS
montoro|Montoro|-4.38|38.02||C|12222|CAS
priego|Priego de Córdoba|-4.2|37.44||C|11223|CAS
almaden|Almadén|-4.83|38.78|o|C|11222|CAS
medellin|Medellín|-5.96|38.96||C|22222|CAS
alburquerque|Alburquerque|-7.0|39.22||C|22222|CAS
guadalupe|Guadalupe|-5.33|39.45|o|C|22222|CAS
villaserena|Villanueva de la Serena|-5.8|38.97|o|C|11222|CAS
bejar|Béjar|-5.76|40.39||C|22222|CAS
arevalo|Arévalo|-4.72|41.06||C|33322|CAS
torrijos|Torrijos|-4.28|39.98||C|12222|CAS
consuegra|Consuegra|-3.61|39.46||C|22222|CAS
alcazarsj|Alcázar de San Juan|-3.21|39.39||C|12222|CAS
infantes|Villanueva de los Infantes|-3.01|38.74|o|C|11222|CAS
escorial|El Escorial|-4.13|40.59|o|C|00012|CAS
alcoy|Alcoi|-.47|38.7||C|22222|ARA,CAS,CAS,CAS,CAS
segorbe|Segorbe|-.49|39.85||C|22222|ARA,CAS,CAS,CAS,CAS
alcaniz|Alcañiz|-.13|41.05||C|22222|ARA,CAS,CAS,CAS,CAS
cullera|Cullera|-.25|39.16|p|C|11111|ARA,CAS,CAS,CAS,CAS
palma|Palma|2.65|39.57|p|C|44444|ARA,CAS,CAS,CAS,CAS
alcudia|Alcúdia|3.12|39.85|p|C|22222|ARA,CAS,CAS,CAS,CAS
inca|Inca|2.91|39.72|o|C|11222|ARA,CAS,CAS,CAS,CAS
machico|Machico|-16.77|32.72|po|C|11111|POR
portosanto|Porto Santo|-16.34|33.06|po|C|11111|POR
betancuria|Betancuria|-14.06|28.42|o|C|11111|CAS
gomera|San Sebastián de La Gomera|-17.11|28.09|p|C|11111|CAS
lapalma|Santa Cruz de La Palma|-17.77|28.68|p|C|01122|CAS,CAS,CAS,CAS,CAS
porto|Porto|-8.61|41.15|p|C|00004|POR
guimaraes|Guimarães|-8.29|41.44||C|00003|POR
braga|Braga|-8.42|41.55||C|00003|POR
viana|Viana do Castelo|-8.83|41.69|p|C|00003|POR
vilareal|Vila Real|-7.74|41.3||C|00002|POR
chaves|Chaves|-7.47|41.74||C|00002|POR
braganca|Bragança|-6.76|41.81||C|00003|POR
miranda|Miranda do Douro|-6.27|41.5||C|00002|POR
zamora|Zamora|-5.75|41.5||C|00004|CAS
toro|Toro|-5.39|41.52||C|00003|CAS
valladolid|Valladolid|-4.72|41.65||C|00005|CAS
medinacampo|Medina del Campo|-4.91|41.31||C|00004|CAS
rioseco|Medina de Rioseco|-5.04|41.88||C|00003|CAS
cuellar|Cuéllar|-4.31|41.4||C|00002|CAS
aranda|Aranda de Duero|-3.69|41.67||C|00002|CAS
osma|El Burgo de Osma|-3.07|41.59||C|00002|CAS
soria|Soria|-2.46|41.76||C|00003|CAS
almazan|Almazán|-2.53|41.49||C|00002|CAS
calatayud|Calatayud|-1.64|41.35||C|00003|CAS
daroca|Daroca|-1.41|41.11||C|00002|CAS
zaragoza|Zaragoza|-.88|41.65||C|00005|CAS
tarazona|Tarazona|-1.73|41.88||C|00003|CAS
caspe|Caspe|-.04|41.23||C|00002|CAS
lleida|Lleida|.62|41.61||C|00003|CAS
cervera|Cervera|1.27|41.67||C|00002|CAS
tarragona|Tarragona|1.25|41.12|p|C|00003|CAS
montblanc|Montblanc|1.16|41.38||C|00002|CAS
vilafranca|Vilafranca del Penedès|1.7|41.35||C|00002|CAS
manresa|Manresa|1.83|41.73||C|00002|CAS
barcelona|Barcelona|2.17|41.38|p|C|00005|CAS
mataro|Mataró|2.44|41.54|p|C|00002|CAS
ciutadella|Ciutadella|3.84|40.0|p|C|22222|ARA,CAS,CAS,CAS,CAS
mahon|Maó|4.26|39.89|p|C|22222|ARA,CAS,CAS,CAS,CAS
cagliari|Cagliari|9.11|39.22|p|C|00000|ARA,CAS,CAS,CAS,CAS
iglesias|Iglesias|8.54|39.31||C|00000|ARA,CAS,CAS,CAS,CAS
oristano|Oristano|8.59|39.9||C|00000|ARA,CAS,CAS,CAS,CAS
bosa|Bosa|8.5|40.3|p|C|00000|ARA,CAS,CAS,CAS,CAS
alghero|Alghero|8.31|40.56|p|C|00000|ARA,CAS,CAS,CAS,CAS
sassari|Sassari|8.56|40.73||C|00000|ARA,CAS,CAS,CAS,CAS
castelsardo|Castellaragonese|8.71|40.91|p|C|00000|ARA,CAS,CAS,CAS,CAS
orosei|Orosei|9.7|40.38|o|C|00000|ARA,CAS,CAS,CAS,CAS
terranova|Terranova|9.5|40.92|p|C|00000|ARA,CAS,CAS,CAS,CAS
posada|Posada|9.72|40.63||C|00000|ARA,CAS,CAS,CAS,CAS
tempio|Tempio|9.1|40.9|o|C|00000|ARA,CAS,CAS,CAS,CAS
ozieri|Ozieri|9.0|40.58|o|C|00000|ARA,CAS,CAS,CAS,CAS
nuoro|Nuoro|9.33|40.32|o|C|00000|ARA,CAS,CAS,CAS,CAS
macomer|Macomer|8.78|40.26||C|00000|ARA,CAS,CAS,CAS,CAS
orani|Orani|9.18|40.18|o|C|00000|ARA,CAS,CAS,CAS,CAS
laconi|Laconi|9.05|39.85||C|00000|ARA,CAS,CAS,CAS,CAS
ales|Ales|8.82|39.77|o|C|00000|ARA,CAS,CAS,CAS,CAS
sanluri|Sanluri|8.9|39.56||C|00000|ARA,CAS,CAS,CAS,CAS
villacidro|Villacidro|8.73|39.46|o|C|00000|ARA,CAS,CAS,CAS,CAS
mandas|Mandas|9.13|39.65|o|C|00000|ARA,CAS,CAS,CAS,CAS
tortoli|Tortolì|9.66|39.93|o|C|00000|ARA,CAS,CAS,CAS,CAS
muravera|Muravera|9.57|39.42|o|C|00000|ARA,CAS,CAS,CAS,CAS
alaior|Alaior|4.1|39.95|o|C|11111|ARA,CAS,CAS,CAS,CAS
soller|Sóller|2.71|39.77|po|C|11112|ARA,CAS,CAS,CAS,CAS
pollenca|Pollença|3.01|39.88|o|C|22222|ARA,CAS,CAS,CAS,CAS
sineu|Sineu|3.01|39.64|o|C|22222|ARA,CAS,CAS,CAS,CAS
manacor|Manacor|3.21|39.57|o|C|11222|ARA,CAS,CAS,CAS,CAS
felanitx|Felanitx|3.15|39.46|o|C|11111|ARA,CAS,CAS,CAS,CAS
arta|Artà|3.35|39.69|o|C|11111|ARA,CAS,CAS,CAS,CAS
llucmajor|Llucmajor|2.89|39.49|o|C|11111|ARA,CAS,CAS,CAS,CAS
andratx|Andratx|2.42|39.58|o|C|11111|ARA,CAS,CAS,CAS,CAS
santanyi|Santanyí|3.12|39.34|o|C|11111|ARA,CAS,CAS,CAS,CAS
santaeularia|Santa Eulària|1.53|39.0|o|C|00011|ARA,CAS,CAS,CAS,CAS
santantoni|Sant Antoni|1.31|38.98|o|C|11111|ARA,CAS,CAS,CAS,CAS
galdar|Gáldar|-15.65|28.145|o|C|21111|GUA,CAS,CAS,CAS,CAS
telde|Telde|-15.42|27.99|o|C|01122|CAS
aguimes|Agüimes|-15.45|27.88|o|C|01111|CAS
orotava|La Orotava|-16.52|28.39|o|C|12222|GUA,CAS,CAS,CAS,CAS
garachico|Garachico|-16.76|28.37|p|C|01122|CAS
guimar|Güímar|-16.41|28.3|o|C|11111|GUA,CAS,CAS,CAS,CAS
adeje|Adeje|-16.72|28.12|o|C|11111|GUA,CAS,CAS,CAS,CAS
losllanos|Los Llanos|-17.91|28.66|o|C|01111|CAS
valverde|Valverde|-17.91|27.81|o|C|11111|CAS
vallehermoso|Vallehermoso|-17.27|28.18|o|C|00011|CAS
laoliva|La Oliva|-13.93|28.61|o|C|00001|CAS
haria|Haría|-13.5|29.15|o|C|01111|CAS
arrecife|Arrecife|-13.5|28.94|po|C|00011|CAS
pontadosol|Ponta do Sol|-17.1|32.68|o|C|11111|POR
calheta|Calheta|-17.18|32.73|po|C|11111|POR
saovicente|São Vicente|-17.04|32.8|o|C|11111|POR
santana|Santana|-16.88|32.81|o|C|00011|POR`;
for(const l of IBT.split('\n')){const a=l.split('|'),o=a[7].split(','),F0=a[4];if(a.length!==8||a[6].length!==5||CONQ5.some(c=>c.id===a[0]))throw Error('town '+l);if(+a[6][4]<3)MINOR91.push(a[0]);if(+a[2]>-13)IBER.add(a[0]);CONQ5.push({id:a[0],n:a[1],lon:+a[2],lat:+a[3],port:F0.includes('p'),des:false,open:F0.includes('o'),rough:F0.includes('~'),r:a[5],lv5:[...a[6]].map(Number),own5:o.length>1?o:[o[0],o[0],o[0],o[0],o[0]],prov:null})}
// the capitals of the Canaries stand where they stood, and carry the name of the island before the conquest
for(const[id,lo,la,n5]of[['laspalmas',-15.43,28.12,['Gran Canaria','Las Palmas','Las Palmas','Las Palmas','Las Palmas']],['tenerife',-16.32,28.49,['Tenerife','La Laguna','La Laguna','La Laguna','La Laguna']],['lanzarote',-13.56,29.05,0],['orotava',0,0,['Taoro','La Orotava','La Orotava','La Orotava','La Orotava']]]){const c=CONQ5.find(c=>c.id===id);if(lo){c.lon=lo;c.lat=la}if(n5){c.n5=n5;c.n=n5[4]}else if(id==='lanzarote')c.n='Teguise'}
// ---------- the Sahara and the Sudan ----------
const SUD2=`ijil|Ijil|-12.9|22.68|do~|M|1|MAQ
ujaft|Ujaft|-13.05|20.03|d~|M|1|MAQ
azugi|Azugi|-13.1|20.55|d~|M|1|MAQ
tagidda|Tagidda|6.8|17.43|do~|M|1|AGA
ifarwan|Ifarwan|8.42|19.05|d~|M|1|AGA
timya|Timya|8.78|18.12|d~|M|1|AGA
zuwar|Zuwar|16.53|20.45|d~|M|1|TED
awzu|Awzu|17.43|21.82|d~|M|1|TED
bebeji|Bebeji|8.27|11.67||M|2|KNO
burumburum|Burumburum|8.72|11.35||M|1|KNO
kankarofi|Kankarofi|8.93|11.78|~|M|1|KNO
gwarzo|Gwarzo|7.93|12.17|~|M|1|KNO
kura|Kura|8.43|11.77|o~|M|1|KNO
bichi|Bichi|8.24|12.23|o~|M|1|KNO
dutsinma|Dutsin Ma|7.5|12.45|~|M|1|KTS
kankiya|Kankiya|7.82|12.55|~|M|1|KTS
runka|Runka|7.28|12.38|~|M|1|KTS
zango|Zango|8.53|13.03|~|M|1|DAU
kajuru|Kajuru|7.68|10.32|~|M|1|ZAZ
kuryar|Kuryar Madaro|6.37|12.68|~|M|1|ZAM
gande|Gande|4.98|12.92|~|M|1|KEB
gujba|Gujba|11.93|11.5|~|M|1|KAN
bamako|Bamako|-8.0|12.64|o~|G|1|MAL
kulikoro|Kulikoro|-7.56|12.86|o~|G|1|MAL
niagassola|Niagassola|-9.12|12.32|o~|G|1|MAL
barrakunda|Barrakunda|-14.0|13.48|o~|M|1|WUL
bintang|Bintang|-16.22|13.25|o~|G|1|KAS
tankular|Tankular|-16.03|13.42|o~|M|1|NIU`;
for(const l of SUD2.split('\n')){const a=l.split('|'),F0=a[4];if(a.length!==8||CONQ5.some(c=>c.id===a[0])||!FAC[a[7]])throw Error('town '+l);MINOR91.push(a[0]);CONQ5.push({id:a[0],n:a[1],lon:+a[2],lat:+a[3],port:false,des:F0.includes('d'),open:F0.includes('o'),rough:F0.includes('~'),r:a[5],lv5:[0,0,0,0,+a[6]],own5:[a[7],a[7],a[7],a[7],a[7]],prov:null})}
Object.assign(QUART,{barcelona:2,zaragoza:2,porto:2,valladolid:2});
// ---------- roads ----------
const NAFR2=`constantinople gebze izmit
constantinople sile kandira
constantinople catalca corlu
yalova karamursel izmit
izmit hendek duzce bolu
duzce akcakoca eregli
geyve tarakli goynuk mudurnu
beypazari nallihan goynuk
nallihan mihaliccik sivrihisar
iznik yenisehirb inegol
bilecik sogut bozuyuk eskisehir
mihalic kirmasti
mihalic manyas gonen biga
balikesir bigadic sindirgi akhisar
bergama soma kirkagac akhisar
edremit ayazmend bergama
edremit ayvacik ezine
ezine bayramic edremit
biga lapseki canakkale
izmir menemen bergama
izmir turgutlu manisa
alasehir kula selendi demirci
kula esme usak
tire bayindir izmir
aydin sultanhisar nazilli bozdogan karacasu tavas denizli
aydin cine mugla
ayasuluk kusadasi soke balat
urla seferihisar ayasuluk
cesme karaburun
alasehir buldan denizli
denizli honaz calc isikli banaz usak
mugla koycegiz megri
denizli acipayam tefenni golhisar elmali
marmaris datca
antalya istanos tefenni burdur
elmali kasa finike
antalya serik manavgat akseki seydisehir
alanya selinti mamure
konya bozkir hadim ermenek mut larende
mut gulnar mamure
konya karapinar
aksehir doganhisar beysehir
aksehir yalvac karaagac beysehir
isparta uluborlu keciborlu burdur
isparta aglasun bucak antalya
keciborlu geyikler isikli
karahisar geyikler
tavsanli emet gediz
ilgin kadinhani konya
ankara cubuk cankiri
ankara kalecik keskin
ankara bala kochisar
ankara yabanabad gerede
gerede cerkes kursunlu cankiri
cerkes viransehir safranbolu
mengen devrek eregli
bolu mengen gerede
safranbolu arac
tekirdag malkara kesan ipsala ferecik gumulcine
tekirdag hayrabolu luleburgaz
drama zihna serres
selanik langaza serres
selanik avrethisar doyran ustrumca
karaferye platamon yenisehir
florina manastir
ohri pogradec gorice
golos ermiye izdin
narda vonica
kalamata androusa londar tripolice
londar karitena
tripoli qarabulli lebda
zuwara ujaylat sarman
jadu haraba kabaw
nalut wazin
jadu shakshuk jawsh
tlemcen tafasra
oran arzaw mostaganem
oran tasala tlemcen
oran aghbal arashqul
mascara tagdamt wansharis miliana
mazuna majaja miliana
bona takush astura
bona bastion tabarka
bona qalma constantine
qalma suqahras tifash tibissa
suqahras kaf
kaf qalatsinan tibissa
constantine maskiyana tibissa
mila firjiwa jijel
jijel mansuriya bijaya
satif bilizma naqaus
naqaus qantara biskra
biskra mashunash ghasira baghaya maskiyana
qantara manaa baghaya
sidiuqba badiszab tamaghza tawzar
biskra umash awladjallal
dusan awladjallal busaada
tulqa burjzab dusan
burjhamza mansurabiban majjana
satif qarqur aqbu
msila maqqara naqaus
busaada zakkar laghwat aynmadi tajmut
awladjallal masad zakkar
laghwat stitan ghasul brizina abyad boussemghoun
abyad arbawat stitan
boussemghoun shallala tiyut2 sfisifa ish figuig
mughrar tiyut2
figuig mughrar
kuku awrir bijaya
algiers buqni kuku
mghayyar jamaa tuggurt
tuggurt qimar nafta
tamasin balidatamr wargla
wargla qulayas timimoun
qulayas laghwat
timimoun sharwin talmin banigumi
timimoun awjarut tasabit
tuat tamast sali raqqan awlaf insalah
raqqan 0.0,24.0 -.6,21.5 -1.25,19.47 arawan
insalah 3.6,24.6 6.4,21.0 7.6,18.9 tagidda agadez
qulayas insalah
ghat janat 8.9,22.4 ifarwan assode timya agadez
jarma awbari sirdalis ghat
sabha samnu sukna
birak idri awbari
murzuq umaranib tamassa zawila
tamassa fuqaha hun
waddanf zalla awjila
sukna hun waddanf
tunis tuburba majazbab tabursuq kaf
majazbab baja
tunis matar banzart
tunis zaghwan qayrawan
hammamat harqala susa
munastir tabulba mahdiyat
mahdiyat jabanyana safaqis
safaqis qarqana
susa jamm safaqis
qayrawan wislat kisra kaf
qayrawan subayba thala tibissa
qafsa fariyana tibissa
qafsa tamaghza
nafzawa duz matmata qabis
matmata shanini nalut
qabis jarjis zuwara
zuwara sarman zawiyag janzur
tripoli tarhuna baniwalid
masallata lebda zlitan
gharyan kikla yafran
gharyan mizda qaryat 13.6,29.0 birak
mizda sinawan ghadames
jadu jawsh tiji
yafran zintan jadu
nalut kabaw jadu
taworgha surt uqayla ajdabiya
baniwalid bunujaym hun
surt zalla
ajdabiya binghazi tukra tulmaytha barqatown darna tubruq sallum baratun iskenderiye
barqatown marsasusa darna
ajdabiya jalu awjila
awjila 23.6,29.4 siwa qara baratun
siwa bahariyya fayyum
bahariyya farafra dakhla kharja asyut
jalu 23.2,28.6 farafra
iskenderiye damanhur minuf misir
rashid2 fuwwa tanta zifta mansuram dimyat
rashid2 burullus dimyat
tanta mahalla
misir khanqa bilbays salihiyya qatya
mansuram manzala
misir suways tur
misir atfih banisuwayf bahnasa minya mallawi manfalut asyut abutij tahta akhmim jirja farshut qina qus aqsur isna idfu aswan
qina 33.5,26.1
constantinople silivri corlu luleburgaz edirne
silivri tekirdag kesan enez
corlu tekirdag
gelibolu kesan
edirne dimetoka gumulcine iskece kavala
kavala drama serres demirhisar ustrumca
serres selanik
selanik siderokapsa aynaroz
selanik vardaryenice vodina manastir ohri elbasan dirac
manastir pirlepe
selanik karaferye serfice alasonya yenisehir
karaferye vodina
serfice kesriye gorice berat avlonya
kesriye manastir
gorice elbasan
berat ergiri yanya
avlonya himara ergiri
yanya narda preveze
yanya mecova grevena kesriye
mecova tirhala yenisehir
yenisehir golos
yenisehir domokos izdin livadya istefe atina
izdin salona inebahti
karpenisi izdin
narda angelokastro inebahti
istefe egriboz karystos
atina gordos anabolu
gordos mora gastuni arkadya navarin moton koron kalamata mizistra benefse
gordos tripolice mizistra
mora kalavrita tripolice
mizistra manya
gelibolu canakkale ezine edremit bergama izmir
canakkale biga bandirma mihalic bursa
mudurnu bolu gerede cankiri
izmit geyve mudurnu beypazari ayas ankara
bolu eregli safranbolu gerede
bursa gemlik yalova izmit
bursa inegol bilecik eskisehir seyitgazi karahisar
eskisehir sivrihisar ankara
ankara cankiri
ankara kochisar
bursa balikesir bergama
balikesir edremit
balikesir demirci gordes akhisar manisa
kutahya tavsanli bursa
kutahya gediz simav demirci
gediz usak alasehir birgi tire ayasuluk
manisa alasehir denizli
usak karahisar bolvadin aksehir ilgin konya
karahisar sandikli burdur isparta egirdir beysehir konya
beysehir seydisehir manavgat
konya larende ermenek mamure alanya
burdur antalya elmali finike
elmali megri mugla milas balat ayasuluk izmir
mugla marmaris
milas bodrum
ayasuluk aydin nazilli denizli burdur
izmir foca
izmir urla cesme
nicosia girne
nicosia larnaka limasol baf
porto coimbra
porto braga viana
porto guimaraes vilareal braganca zamora
vilareal chaves
braganca miranda zamora
porto lamego viseu
zamora toro medinacampo valladolid
valladolid rioseco
salamanca medinacampo arevalo avila
segovia cuellar valladolid aranda osma almazan
soria almazan siguenza guadalajara
soria tarazona zaragoza
siguenza calatayud zaragoza
calatayud daroca teruel
zaragoza lleida cervera manresa barcelona
zaragoza caspe alcaniz morella
tortosa tarragona vilafranca barcelona mataro
lleida montblanc tarragona
cagliari sanluri oristano macomer bosa alghero sassari castelsardo
cagliari iglesias
sanluri villacidro iglesias
oristano ales sanluri
cagliari mandas laconi orani nuoro orosei
cagliari muravera tortoli orosei posada terranova
macomer ozieri sassari
ozieri tempio terranova
macomer nuoro
palma inca pollenca alcudia
palma soller
palma andratx
palma llucmajor felanitx manacor arta
llucmajor santanyi
inca sineu manacor
ciutadella alaior mahon
ibiza santaeularia
ibiza santantoni
laspalmas galdar
laspalmas telde aguimes
tenerife orotava garachico adeje
tenerife guimar adeje
lapalma losllanos
gomera vallehermoso
lanzarote haria
lanzarote arrecife
betancuria laoliva
funchal machico santana
funchal pontadosol calheta
granada motril almunecar
granada guadix ugijar adra almeria
madrid escorial segovia
toledo torrijos talavera guadalupe trujillo medellin merida
toledo consuegra alcazarsj infantes ubeda
almagro almaden fuenteobejuna cordoba
cordoba montoro andujar
sevilla constantina llerena
sevilla aracena badajoz
sevilla utrera lebrija jerez
sevilla marchena osuna
niebla gibraleon ayamonte castromarim
cuenca alarcon sanclemente albacete
hellin jumilla murcia
mula murcia
huescar baza purchena vera mojacar
priego lucena
coimbra pombal leiria alcobaca obidos peniche
tomar torresnovas santarem
guarda trancoso lamego
almeida ciudadrodrigo
portalegre crato avis evora
evora vilavicosa elvas campomaior
beja ourique lagos
xativa alcoy alicante
valencia cullera gandia
valencia segorbe teruel
agadez tagidda
bebeji kano
kano bichi katsina
kura rano
katsina dutsinma runka
kulikoro bamako kangaba
taghaza taoudenni arawan
chinguetti azugi
chinguetti ujaft tishit
wadan ijil`;
{const C={};for(const c of CONQ5)C[c.id]=[c.lon,c.lat];for(const l of NAFR2.split('\n')){const r=l.split(' ').map(k=>{const p=C[k]||(k.includes(',')?k.split(',').map(Number):null);if(!p)throw Error('road '+k+' in '+l);return p});const ib=l.split(' ').some(k=>IBER.has(k)||ISLW.has(k));if(!ib||r.some(p=>p[1]>41.09))r.naf=1;ROADS2.push(r)}}
// ---------- what stood in the towns ----------
Object.assign(BLD5,{
qalatsinan:'K Table mountain with one gate;A Cisterns',tifash:'K Byzantine fort',manaa:'K Granary on the cliff;M Mosque of Manaa',baghaya:'K Byzantine walls',bilizma:'K Old castle',awladjallal:'S Sheep and date market;A Palm groves',badiszab:'A Palm groves',bastion:'H Coral boats;S French store house',
majaja:'Z Zawiya of Muhammad ibn Ali al-Majaji',laghwat:'K Two quarters, two walls;A Palm gardens',aynmadi:'K Ksar of Ayn Madi',abyad:'Z Zawiya of Sidi al-Shaykh;A Gardens',awrir:'P Old house of Ibn al-Qadi',qulayas:'K Ksar on the rock',insalah:'A Palm groves',
tuburba:'A Gardens on the Majarda',tabursuq:'K Byzantine fort;A Olive groves',zaghwan:'A Springs of Zaghwan',jamm:'K Amphitheater, used as a fort',wislat:'K Villages on the cliff',kisra:'K Granaries of Kisra',shanini:'S Fortified granary',subayba:'M Old mosque',tabulba:'H Fishing harbor',
tarhuna:'A Olive groves',mizda:'K Two ksour',surt:'Z Ruins of the Fatimid town',kabaw:'S Fortified granary of Kabaw',tamassa:'A Palm groves',
darna:'A Springs and gardens;H Open anchorage;M Old mosque',siwa:'K Shali, the town of salt and mud;A Springs and palms;M Old mosque',dakhla:'M Mosque of Nasr al-Din;A Springs',kharja:'S Road of the Forty Days',bahariyya:'A Springs',
damanhur:'S Cotton market',fuwwa:'H River harbor',tanta:'Z Shrine of Ahmad al-Badawi;S Fair of the saint',bilbays:'S First halt on the road to Syria',khanqa:'Z Sufi house of Sultan Barsbay',suways:'H Arsenal of the Red Sea',tur:'H Harbor of the pilgrims',akhmim:'T Weavers',farshut:'P House of the Hawwara',qina:'Z Shrine of Abd al-Rahim;S Road to the Red Sea',qus:'M Al-Amri Mosque',aqsur:'Z Shrine of Abu al-Hajjaj',isna:'M Old mosque',aswan:'H End of the river boats;S Market of the Nubian road',manfalut:'A Orchards',
silivri:'H Harbor;K Castle',canakkale:'K Castle of the Conqueror',bergama:'M Great Mosque;K Acropolis',balikesir:'M Mosque of Zaganos Pasha;T Felt makers',bolu:'M Great Mosque;A Forests',karahisar:'K Castle on the black rock;M Great Mosque',larende:'K Castle;D Hatuniye Madrasa',beysehir:'M Eşrefoğlu Mosque',aksehir:'Z Tomb of Nasreddin Hodja',tire:'S Market and inns;T Cord makers',ayasuluk:'M Mosque of Isa Bey;K Castle',milas:'M Great Mosque',mamure:'K Castle of Mamure',bodrum:'K Castle of the Knights',denizli:'T Weavers',birgi:'M Great Mosque;D Madrasa of Birgivi',seyitgazi:'Z Shrine of Seyyid Battal Gazi',usak:'T Carpet looms',gordes:'T Carpet looms',cesme:'K Castle;H Harbor facing Chios',safranbolu:'S Saffron market',
enez:'K Castle;H Harbor',dimetoka:'K Castle;M Çelebi Sultan Mehmed Mosque',serres:'S Covered market;M Mosque of Mehmed Bey',vardaryenice:'Z Tomb of Evrenos',manastir:'S Covered market;M Mosque of Ishak Çelebi',ohri:'M Saint Sophia, now a mosque;M Church of Saint Clement',elbasan:'K Castle of the Conqueror',berat:'K Castle',ergiri:'K Castle',kesriye:'T Furriers',narda:'M Church of Parigoritissa;K Castle',tirhala:'M Mosque of Osman Shah;K Castle',istefe:'T Silk weavers',gordos:'K Acrocorinth',navarin:'K New castle;H Bay of Navarino',koron:'K Sea castle',mizistra:'P Palace of the despots;M Churches of Mistra',siderokapsa:'F Silver mines and mint',aynaroz:'M Twenty monasteries',naksa:'K Castle of Chora',santorini:'K Castle of Skaros',girne:'K Castle',
alaior:'M Church of Saint Eulalia',soller:'A Orange gardens;H Harbor',pollenca:'M Church of Saint Mary',sineu:'P Royal palace;S Wednesday market',garachico:'H Main harbor of Tenerife;K4 Castle of Saint Michael',galdar:'M1-4 Church of Saint James;P0 House of the guanarteme;A1-4 Sugar mills',telde:'M1-4 Church of Saint John;A1-4 Sugar mills',orotava:'A1-4 Vineyards',valverde:'M Church',arrecife:'K3-4 Castle of Saint Gabriel',pontadosol:'M Church of Our Lady of Light;A Sugar mills',calheta:'A Sugar mills',sanluri:'K Castle',posada:'K Castle of the Fava',ales:'M Cathedral',macomer:'B Horse breeders',ozieri:'K Castle',palma:'M Cathedral of Palma;P Almudaina Palace;S Exchange of the merchants;H Harbor;K Bellver Castle',alcudia:'K Walls',escorial:'M4 Monastery of Saint Lawrence;P4 Royal palace;L4 Royal library',almaden:'F Mercury mines',guadalupe:'M Monastery of Guadalupe;I Hospitals of the monastery',siguenza:'M Cathedral;K Castle',lamego:'M Cathedral;K Castle',vilavicosa:'P Palace of the dukes of Braganza;K Castle',alcobaca:'M Monastery of Alcobaça',moron:'K Castle',segorbe:'M Cathedral',lapalma:'H Harbor;A Sugar mills',cascais:'K Citadel',peniche:'K Fortress',torrijos:'M Collegiate church',
porto:'M Cathedral;H Shipyards on the Douro;S Wine and cloth merchants;K Walls of Ferdinand',braga:'M Cathedral, oldest in Portugal;P Archbishop’s palace',guimaraes:'K Castle;P Palace of the dukes',viana:'H Harbor of the cod fishers',braganca:'K Castle',zamora:'M Cathedral;K Walls',toro:'M Collegiate church',valladolid:'P Royal palace;L University and its library;M San Pablo;S Silversmiths;P Royal chancery',medinacampo:'S Fair of Medina;K La Mota Castle',soria:'S Wool merchants;K Castle',zaragoza:'P Aljafería, seat of the Inquisition;M Cathedral of the Savior;M Our Lady of the Pillar;S Exchange;D University;P Hall of the Deputies',calatayud:'K Ayyub’s castle;M Collegiate church',tarazona:'M Cathedral',lleida:'M Old cathedral;D University',tarragona:'M Cathedral;K Roman walls',barcelona:'H Royal shipyards;M Cathedral;M Santa Maria del Mar;S Exchange;P Palace of the Generalitat;K Montjuïc watchtower;T Guild houses',cervera:'K Walls',manresa:'M Collegiate church',cagliari:'K Castle quarter;M Cathedral;H Harbor;P Palace of the viceroy',sassari:'M Cathedral;D College of the Jesuits;K Walls',alghero:'K Walls and towers;M Cathedral;H Coral boats',oristano:'K Tower of Mariano;M Cathedral',castelsardo:'K Castle',mahon:'H Long harbor;K Fort of Saint Philip',
taoudenni:'A4 Salt pits',ijil:'A4 Salt pan of Ijil',tagidda:'A4 Salt springs',bebeji:'K4 Walls'});
// ---------- people ----------
// The qaids and captains come from Haedo's two lists of Algiers in 1581. Who of them was still alive ten years later is not recorded, except for the two admirals.
`mferhat|Muhammad ibn Farhat|ot|OTT|1588|1608|4,4,3,0,3|van|Bey of Constantine from 1588. He was killed under the walls of Bona in 1607 or 1608
muradless|Murad the Younger|ot|OTT|1575|1600|1,2,2,4,1|corsair|Greek renegade, captain of Algiers in Haedo’s list of 1581
maltrap|Murad Maltrapillo|ot|OTT|1575|1595|1,2,2,4,2|ambush|Spanish renegade from Murcia, captain of Algiers in Haedo’s list of 1581
hasanginoes|Hasan the Genoese|ot|OTT|1575|1595|1,1,2,4,2|corsair|Genoese renegade, captain of Algiers in Haedo’s list of 1581
mamigancho|Mami Gancho|ot|OTT|1575|1595|1,2,2,4,1|corsair|Venetian renegade, captain of Algiers in Haedo’s list of 1581
montez|Jafar Montez|ot|OTT|1575|1595|1,1,2,4,1|guide|Sicilian renegade from Trapani, captain of Algiers in Haedo’s list of 1581
remolar|Yusuf Remolar|ot|OTT|1575|1595|1,1,1,4,2|stone|Neapolitan renegade. Remolar means oar maker. Captain of Algiers in Haedo’s list of 1581
qdawud|Qaid Dawud|ot|OTT|1575|1595|3,2,3,2,1|stone|A Turk, one of the 23 qaids of Algiers whom Haedo names in 1581. Which towns he governed is not said, and his post here is a guess
qkhidr|Qaid Khidr|ot|OTT|1575|1595|2,3,2,3,1|van|Son of a Turk and a renegade woman, among the qaids of Algiers and the captains of 1581. His post here is a guess
qjafar|Jafar Agha the Corsican|ot|OTT|1575|1595|3,3,3,0,2|rally|Corsican renegade, among the qaids of Algiers in 1581. His post here is a guess
qmahmud|Mahmud Bey|ot|OTT|1575|1595|3,3,3,0,2|van|A Turk, among the qaids of Algiers in 1581. His post here is a guess
qbiskri|Qaid Mohammed of Tlemcen|ma|OTT|1575|1595|2,3,2,0,1|guide|One of the two Moors among the qaids of Algiers in 1581. His post here is a guess
hajjimurad|Hajji Murad|ot|OTT|1560|1585|3,2,4,1,1|gold|Slavonian renegade, qaid and ambassador, the richest man of Algiers. His daughter married Abd al-Malik, later sultan of Morocco
benali91|Ahmed ibn Ali Bu Ukkaz|ma|DWD|1581|1602|4,4,2,0,2|van|Sheikh al-Arab after his father Ali, who died in 1581. Under him no one else counted for much in the desert of Constantine
hnsk|Sheikh of the Hanansha|ma|HNS|1540|1620|3,4,2,0,2|ambush|He came from the house of the Harar. Unnamed in what we could read for 1591
bamk|Sheikh of the Bani Amir|ma|BAM|1540|1620|2,4,1,0,1|ambush|Unnamed in the sources
awrk|Elder of Manaa|ma|AWR|1540|1620|3,2,0,0,2|stone|The villages of the Awras were ruled by their elders. Unnamed in the sources
wslk|Elder of Jabal Wislat|ma|WSL|1540|1620|3,2,0,0,2|stone|Unnamed in the sources
asdk|Sheikh of the Awlad Said|ma|ASD|1540|1640|2,4,1,0,1|ambush|Unnamed in the sources
jalludk|Sheikh of the house of Jallud|ma|JRB|1560|1620|3,1,2,3,2|gold|Musa ibn Umar ibn Jallud became sheikh of Jarba in 1560. Who led the house in 1591 is not clear
mhmk|Sheikh of the Mahamid|de|MHM|1540|1640|2,4,1,0,1|van|Unnamed in the sources
aslk|Sheikh of the Awlad Sulayman|de|ASL|1540|1640|2,4,0,0,1|guide|Unnamed in the sources
brqk|Sheikh of Derna|de|BRQ|1540|1640|2,3,0,0,1|guide|A bey for this coast is mentioned now and then in the sixteenth century. Nobody writes his name. The tribes had sheikhs
siwk|Sheikh of Siwa|de|SIW|1540|1640|2,1,0,0,2|gold|The elders of Siwa ruled it together. Unnamed in the sources
sidishaykh|Sidi al-Shaykh|de|SDS|1565|1616|3,3,0,0,2|moon|Abd al-Qadir ibn Muhammad, born near Arbawat in 1544 or a few years earlier, buried at Al-Abyad in 1616. The founder of the Awlad Sidi al-Shaykh
hafizp|Hafız Ahmed Pasha|ot|OSM|1590|1613|3,2,3,2,2|gold|Governor of Cyprus, then of Egypt from 1590 or 1591 to 1594
siyavus|Siyavuş Pasha|ot|OSM|1580|1602|3,2,2,1,2|rally|Kanijeli Siyavuş, three times grand vizier, between 1582 and 1593
cerrah|Cerrah Mehmed Pasha|ot|OSM|1580|1604|2,1,3,1,3|moon|The sultan’s surgeon, later grand vizier
tiryaki|Tiryaki Hasan Pasha|ot|OSM|1580|1611|5,4,4,0,5|stone|The man who would hold Kanije in 1601 against an army ten times the size of his own
medsid|Duke of Medina Sidonia, the seventh|ib|CAS|1580|1615|3,2,3,3,2|gold|Alonso Pérez de Guzmán, captain general of the coast of Andalusia. In 1588 he led the Armada, which he had asked not to lead
abazan|Alonso de Bazán|ib|CAS|1565|1604|3,3,3,5,2|corsair|Brother of the Marquis of Santa Cruz. At the end of August 1591 he caught the English fleet off Flores in the Azores and took the Revenge
gdoria|Giovanni Andrea Doria|ib|CAS|1560|1606|3,1,3,4,2|corsair|Genoese admiral in the service of Spain, who stood before Algiers in 1601 and left again
avargas|Alonso de Vargas|ib|CAS|1567|1595|4,4,4,0,3|siege|The general whom Philip sent into Aragon in November 1591. He entered Zaragoza without a battle
albertv|Albert, Viceroy of Portugal|ib|CAS|1583|1595|3,2,3,2,2|rally|Archduke and cardinal, nephew of Philip, and viceroy at Lisbon until 1593
lcueva|Luis de la Cueva|ib|CAS|1589|1594|3,2,3,1,2|stone|First captain general of the Canaries, sent there in 1589 with six hundred soldiers whom the islanders had to feed
fmoncada|Francisco de Moncada|ib|CAS|1580|1595|3,2,3,1,2|gold|Marquis of Aytona and viceroy of Valencia from 1580 to 1595
gmoncada|Gastón de Moncada|ib|CAS|1590|1610|3,2,3,2,2|stone|Son of the viceroy of Valencia, and viceroy of Sardinia from 1590 to 1595
fandrade|Francisco de Andrade|ib|CAS|1591|1592|3,3,2,1,1|guide|Captain of Ceuta for a short time in 1591 and 1592`.split('\n').forEach(l=>{const a=l.split('|');if(GEN[a[0]]||a.length!==9)throw Error('man '+a[0]);GEN[a[0]]={k:a[0],n:a[1],cu:a[2],f:a[3].split(','),y0:+a[4],y1:+a[5],st:a[6].split(',').map(Number),sk:a[7],note:a[8]}});
for(const k of['hafizp','siyavus','cerrah','tiryaki'])COURT91.add(k);
Object.assign(LEAD[4],{HNS:'hnsk',DWD:'benali91',BAM:'bamk',AWR:'awrk',WSL:'wslk',ASD:'asdk',JRB:'jalludk',MHM:'mhmk',ASL:'aslk',BRQ:'brqk',SIW:'siwk',SDS:'sidishaykh',CAS:'medsid'});
ONLYF[4].alba='-'; // the duke of 1591 has a card of his own
// ---------- ties at the beginning of 1591 ----------
{const B=BOND[4];B.vas.push(['FIG','SAA',54],['HNS','OTT',24],['DWD','OTT',40],['JRB','OSM',48],['MHM','OSM',30],['ASL','OSM',14],['BRQ','OSM',10],['FZN','OSM',12]);
B.truce.push(['OSM','ASD',6],['OSM','WSL',4]);
B.rel=B.rel.filter(r=>!(r[0]==='FIG'&&r[1]==='SAA'));
B.rel.push(['FIG','SAA',30],['HNS','SHB',20],['HNS','ABB',25],['HNS','OTT',-20],['HNS','OSM',-20],['DWD','ABB',-10],['DWD','OTT',5],['DWD','TGR',5],['BAM','CAS',22],['BAM','OTT',-28],['BAM','SAA',8],['AWR','OTT',-35],['AWR','SHB',15],['WSL','OSM',-50],['WSL','SHB',10],['ASD','OSM',-45],['ASD','SHB',15],['ASD','CAS',12],['JRB','OSM',5],['JRB','TUN',-15],['MHM','OSM',-15],['MHM','NFS',-20],['ASL','FZN',5],['ASL','OSM',-15],['BRQ','OSM',-5],['BRQ','AWJ',15],['SIW','OSM',5],['SIW','AWJ',20],['SDS','SAA',15],['SDS','CAS',-40],['SDS','OTT',-5],['SDS','FIG',-12],['TUA','SON',-30]);
B.tr.push(['SIW','AWJ'],['FIG','SAA']);
// 1576: Abd al-Malik holds Fez and the east, and the jamaa swears to whoever holds them
BOND[3].vas.push(['FIG','SAB',40]);BOND[3].rel.push(['FIG','SAB',20],['FIG','OTT',-10])}
Object.assign(PURSE[4],{HNS:[40,20,10,0,5],DWD:[40,20,0,5,5],SDS:[0,10,0,10,35],JRB:[90,0,10,0,0],ASD:[-20,0,0,0,0],BAM:[30,20,0,-5,0],SIW:[60,20,0,0,0],CAS:[-60,0,50,0,0]});
{const H=HOST[4],i=H.indexOf('OSM jarba musta 1');if(i>=0)H[i]='OSM tripoli musta 1';H.push('HNS qalatsinan hcav hcav lance 1','DWD awladjallal hcav lance lance 1','BAM tasala hcav hcav 1','ASD jamm hcav lance 1','JRB jarba galiot 0','SDS abyad hcav foot 1','CAS lisbon tercio arqs 1','CAS cadiz galley 1','CAS cartagena galley galley 1','CAS zaragoza arqs 0','CAS cagliari arqs 0')}
{const G4=GOVS[4],c=G4.findIndex(g=>g[0]==='constantine');if(c>=0)G4.splice(c,1);G4.push(['constantine','mferhat',60,.25,'','Three years in the post, and he means to make it thirty.'],['misir','hafizp',70,.2,'','New to Cairo. The soldiers there threw stones at the last governor.'],
['lisbon','albertv',88,.05,'','A cardinal with an admiral’s desk.'],['valencia','fmoncada',82,.1],['cagliari','gmoncada',80,.1],['laspalmas','lcueva',76,.2,'','The islanders count the days and the rations.'],['ceuta','fandrade',80,.1])}
POST[4].push('OTT constantine mferhat','OTT algiers dali muradless maltrap hasanginoes mamigancho montez remolar qjafar','OTT tlemcen qdawud','OTT mostaganem qkhidr','OTT biskra qbiskri','OTT medea qmahmud','DWD awladjallal benali91','HNS qalatsinan hnsk','SDS abyad sidishaykh','JRB jarba jalludk','OSM misir hafizp','OSM constantinople siyavus cerrah tiryaki','CAS cadiz medsid','CAS elpuerto mpadilla','CAS lisbon abazan albertv','CAS zaragoza avargas','CAS cartagena gdoria','CAS valencia fmoncada','CAS cagliari gmoncada','CAS laspalmas lcueva','CAS ceuta fandrade','CAS tangier bfranca','CAS mazagan dlcarv','CAS oran comares3');
// offices that existed, for towns whose governor of 1591 we cannot name
{const q='Algiers sent qaids with Turkish garrisons to its larger towns',s='The empire was divided into sanjaks, each under a bey';
for(const a of[['medea','Bey of Titteri',1548,1640,'OTT','The south of Algiers had a bey at Medea since 1548'],['mazuna','Bey of the West',1563,1640,'OTT','The first bey sat at Mazuna from about 1563. The order of those who followed him is uncertain'],['tlemcen','Qaid of Tlemcen',1555,1640,'OTT',q],['mostaganem','Qaid of Mostaganem',1555,1640,'OTT',q],['miliana','Qaid of Miliana',1555,1640,'OTT',q],['cherchell','Qaid of Sharshal',1555,1640,'OTT',q],['tenes','Qaid of Tinas',1555,1640,'OTT',q],['jijel','Qaid of Jijel',1555,1640,'OTT',q],['qull','Qaid of Al-Qull',1555,1640,'OTT',q],
['kutahya','Beylerbey of Anatolia',1460,1640,'OSM','The governor of the province of Anatolia lived at Kütahya'],['konya','Beylerbey of Karaman',1480,1640,'OSM','Konya was the seat of the province of Karaman'],['nicosia','Beylerbey of Cyprus',1571,1640,'OSM','Cyprus was a province of its own since 1571'],['jirja','Governor of Upper Egypt',1576,1640,'OSM','Since 1576 the south of Egypt had an Ottoman governor at Jirja instead of the emirs of the Hawwara'],['iskenderiye','Captain of Alexandria',1520,1640,'OSM','One of the sanjak beys sent out from Constantinople'],['dimyat','Captain of Damietta',1520,1640,'OSM','One of the sanjak beys sent out from Constantinople'],['suways','Captain of Suez',1530,1640,'OSM','The admiral of the Red Sea and of Egypt'],
...[['selanik','Salonica'],['yenisehir','Larissa'],['tirhala','Trikala'],['yanya','Ioannina'],['avlonya','Vlorë'],['elbasan','Elbasan'],['ohri','Ohrid'],['inebahti','Lepanto'],['egriboz','Negroponte'],['mora','the Morea'],['mizistra','Mistra'],['gelibolu','Gallipoli'],['rhodes','Rhodes'],['midilli','Mytilene'],['sakiz','Chios'],['manisa','Saruhan'],['aydin','Aydın'],['mugla','Menteşe'],['antalya','Teke'],['alanya','Alaiye'],['isparta','Hamid'],['karahisar','Karahisar'],['bursa','Hüdavendigâr'],['balikesir','Karesi'],['bolu','Bolu'],['ankara','Ankara'],['cankiri','Çankırı'],['aksehir','Akşehir'],['biga','Biga']].map(x=>[x[0],'Bey of '+x[1],1450,1640,'OSM',s]),
['palma','Viceroy of Mallorca',1571,1640,'CAS','Mallorca had a viceroy and captain general'],['zaragoza','Viceroy of Aragon',1517,1640,'CAS','The king was represented in Aragon by a viceroy'],['barcelona','Viceroy of Catalonia',1479,1640,'CAS','The king was represented in Catalonia by a viceroy'],['cadiz','Governor of Cádiz',1550,1640,'CAS','Cádiz was governed for the crown'],['funchal','Governor of Madeira',1581,1640,'CAS','Since 1581 one governor for the whole island']])if(!OFFICE91.some(o=>o[0]===a[0]))OFFICE91.push(a);
const c=OFFICE91.find(o=>o[0]==='constantine');if(c)c[5]='The east of the province had a bey of its own by the later sixteenth century'}
// ---------- troops ----------
{const T9={HNS:'KAB',DWD:'KAB',BAM:'KAB',AWR:'KAB',WSL:'KAB',ASD:'KAB',JRB:'KAB',MHM:'TUA',ASL:'TUA',BRQ:'TUA',SIW:'TUA',SDS:'FIG'};for(const f in T9)for(const t in UTREE)for(const u of UTREE[t])if(u.fx&&u.fx.includes(T9[f])&&!u.fx.includes(f))u.fx.push(f)}
Object.assign(SHAKEN[4],{ABB:1.45,DWD:1.15,HNS:1.1,AWR:1.25,WSL:1.35,SDS:1.15,SIW:1.2,JRB:1.1});
Object.assign(WORD[4],{FZN:'You spent your exile in Katsina, and came home when the garrison was dead. Constantinople still writes you down as a tributary. Tripoli counts every year that you have not sent anything.',
HNS:'Two governments send you robes, and each asks what the other one sent. Your rock has one gate.',DWD:'They call you Sheikh al-Arab, lord of the Arabs. Algiers chose the words, and you chose to answer to them.',
BAM:'Spain is inside the walls of Oran and hungry. Algiers is outside and angry. You own the wheat.',AWR:'The granary is on the cliff, the ladder is inside, and the Turks are at Biskra.',WSL:'From up here one can count the minarets of Kairouan, and the tax collectors leaving it.',
ASD:'Your grandfathers were paid by Spain to fight the Turks, and by the Turks to stop. Nobody has paid you for years.',JRB:'Tripoli owns you on paper. Tunis would like to. Malta comes without any paper.',
MHM:'Whoever goes from Tripoli to the mountain goes through your tents.',ASL:'From the sea at Surt to the palms of Fezzan it is twenty days, and every well on the way is yours.',BRQ:'Somebody in Constantinople has colored your country in on a map. There have been no other consequences so far.',
SIW:'Alexander came here to ask whether he was a god. People still come with questions of that kind, and leave with dates.',SDS:'You teach, you feed whoever comes, and ten thousand riders kiss your hand. The ksour quarrel about water. Spain is four days away in Oran, and that troubles you more.',
CAS:'Your master in the Escorial reads every letter himself. There are letters from Lisbon, Oran, Zaragoza, Paris and Mexico, and the sharif in Marrakesh has just sent an army somewhere.',FIG:'The sharif’s men rode through here on their way to Tuat, ten years ago. Since then you pray for him, pay him something, and quarrel about water as before.'});
const GOAL91B=f=>({HNS:[GO('Hold Qalat Sinan for 15 years','keep',[30,'qalatsinan'],80),GO('The grain road: Al-Kaf and Al-Urbus','own',['kaf','urbus'],100),GO('Tibissa','own',['tibissa'],80),GO('Bow to no one after 12 years','free',24,70),GO('Constantine','own',['constantine'],150)],
DWD:[GO('The whole of the Zab: Biskra, Tulqa and Sidi Uqba','own',['biskra','tulqa','sidiuqba'],110),GO('Hold Awlad Jallal for 15 years','keep',[30,'awladjallal'],80),GO('Tuggurt','own',['tuggurt'],100),GO('Bow to no one after 12 years','free',24,70),GO('A treasury of 1,000 gold','gold',1000,60)],
BAM:[GO('The old town of your sultans: Tlemcen','own',['tlemcen'],120),GO('The plain and the hills: Mascara','own',['mascara'],90),GO('Oran, which buys your wheat','own',['oran'],130),GO('Hold Tasala for 15 years','keep',[30,'tasala'],80),GO('A treasury of 800 gold','gold',800,50)],
JRB:[GO('Hold Jarba for 15 years','keep',[30,'jarba'],90),GO('The gulf: Qabis and Jarjis','own',['qabis','jarjis'],90),GO('Bow to no one after 12 years','free',24,80),GO('A treasury of 1,200 gold','gold',1200,70)],
BRQ:[GO('Hold Derna for 15 years','keep',[30,'darna'],80),GO('The road of the pilgrims: Awjila and Jalu','own',['awjila','jalu'],80),GO('Siwa','own',['siwa'],80),GO('Bow to no one after 12 years','free',24,70),GO('Alexandria','own',['iskenderiye'],170)],
SDS:[GO('The saint of all the ksour: Figuig and Laghwat','own',['figuig','laghwat'],110),GO('Piety of 90','bar',90,70),GO('The struggle for Oran','own',['oran','mersalkabir'],150),GO('Hold Al-Abyad for 15 years','keep',[30,'abyad'],80),GO('Rule 14 towns','count',14,80)],
FIG:[GO('Hold Figuig for 15 years','keep',[30,'figuig'],80),GO('All the ksour: Busimghun and Al-Abyad','own',['boussemghoun','abyad'],90),GO('The palms of Gurara: Timimoun','own',['timimoun'],90),GO('Bow to no one after 12 years','free',24,70),GO('A treasury of 800 gold','gold',800,50)],
CAS:[GO('The fortresses of Africa: hold Oran, Ceuta, Tangier and Mazagan for 15 years','keep',[30,'oran','ceuta','tangier','mazagan'],90),GO('Larache, before the Turks or the English have it','own',['larache'],90),GO('Your father’s unfinished business: Algiers','own',['algiers'],160),GO('The pirates’ river: Salé and Al-Mamura','own',['sale','almamura'],110),GO('La Goletta and Tunis again','own',['halqwadi','tunis'],140)]})[f]||null;
// what the setup page says about the new order of things
SIT91[0]='Ottoman Africa';SIT91[1]='Since 1587 Algiers, Tunis and Tripoli each get a pasha from Constantinople for three years. Tunis and Tripoli are governed from there, as far as the soldiers let them be. Algiers has its own council, its own captains and its own wars, and the game treats it as a subject of the sultan. Between and behind the garrisons almost nobody is governed. The Hanansha and the Dawawida take robes from Algiers and do as they like. Kuku, Bani Abbas, the Awras and Jabal Wislat hold their mountains. Jarba has its own sheikhs. Fezzan and the tribes of Barqa are Ottoman in the registers of Constantinople and hardly anywhere else. Spain is at Oran, and a Genoese fort at Tabarka.';
// Figuig: its own assembly in every year, but not its own master in every year
{const d0=FAC.FIG.d;Object.defineProperty(FAC.FIG,'d',{get:()=>typeof S!=='undefined'&&S&&S.mode==='conquest'&&S.date>=3?'A cluster of walled villages in the palms, governed by its own assembly. Since the days of Muhammad al-Shaykh it swears allegiance to the Saadians, and since al-Mansur sent his army to Tuat he means it to be kept.':d0,set(){},enumerable:true,configurable:true})}
Object.defineProperty(FAC.FZN,'d',{value:'The Awlad Muhammad rule the oases on the road from Tripoli to Bornu. An Ottoman bey took them in 1577, and lost them again when his garrison was killed a few years later. Constantinople still counts them as tributaries. They have not paid.',writable:true,enumerable:true,configurable:true});
