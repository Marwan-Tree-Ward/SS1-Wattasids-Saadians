// ---------- Mission trees ----------
// Three branches for each realm: P political, T territorial, E economic. Each mission needs the one above it.
// Line:  branch | title | what it is about | condition | reward (same short code as in events2.js)
// conditions, joined with &: own:town,town  any:n:town,town  auth:n  pie:n  gold:n  net:n (gold a month)  vas:n  ally:n  rel:XXX:n  tech:n  gone:XXX  calm:XXX  free  count:n (towns)  size:l:n (n towns of level l)  bld:letters:n (n such buildings)  ships:n  army:n  won:key  gov:n (no governor below n)  lv:town:l  lord:XXX (they are our vassal)  still:n (no town above n unrest)
const MSP={P:'Political',T:'Territorial',E:'Economic'};
const MTREE={
OTT:`P|The sultan’s deputies|Constantinople is three weeks away with a good wind.|auth:75|unit:elite:1
P|A prince for Tlemcen|There is always one in exile, and he is always reasonable.|lord:ZAY|a+8 gl+20
P|The brotherhood’s prayers|The Qadiri lodges of the west do not love the sharifs.|pie:60|g+80 p+5
P|Friends beyond the Moulouya|Someone in Fez would rather have Turks than sharifs.|vas:2|a+8 gl+30
P|The arm of the Porte|Three thrones, and one prayer on Friday.|vas:3|gl+50 a+10
T|The road to Tlemcen|First the harbors on the way.|own:mostaganem,tenes|unit:fgun:1
T|Marsa al-Kabir|The best harbor of the coast, and it flies the wrong flag.|own:mersalkabir|gl+30 g+150
T|Oran|The Spaniards have been inside since 1509.|own:oran|gl+50 p+15
T|The rock and the harbor of Badis|From here the galleys can see Málaga.|own:badis|gl+30 unit:xebec:2
T|Fez|Salih Reis did it in 1554, for a few months.|own:fez|gl+70 a+10
E|Shares of the sea|The captains’ guild counts first, the treasury second.|ships:5|g+150
E|The captives’ rooms|Friars come from Spain with purses.|gold:900|g+100 l+10
E|The pay of the janissaries|It comes every two months, or they come.|net:60|a+8
E|Yards and ropewalks|Oak from the Kabyle hills.|bld:H:4|unit:xebec:2
E|Algiers the well-guarded|White, steep, and full of other people’s goods.|lv:algiers:5|gl+30 m+10:120`,
WAT0:`P|The lords of the north|Talha al-Arusi and the qaids of the plain obey when it suits them.|gov:55|a+8
P|A friend on the mountain|Chefchaouen can be a shield or a second court.|lord:CHE|p+8 g+60
P|The scholars of the Qarawiyin|They raised a sharif against the last dynasty.|pie:50|l+40 u-6
P|A dynasty, not a regency|Nobody remembers any more that your fathers were viziers.|auth:75|m+8:80 gl+15
P|Commander of the Muslims|Three realms name you in their prayers.|vas:3|a+10 p+10 gl+25
T|The road to the south|Tadla opens the way to the Atlas.|own:tafza|unit:ljin:1 gl+8
T|The coast of the plain|Salé, Larache and the river mouths must hold.|own:sale,larache,almamura|unit:xebec:1:sale m+4:60
T|Asilah|Your family was taken there.|own:asilah|p+15 gl+20 unit:arq:1:asilah
T|The red city|The Hintata cannot hold Marrakesh forever.|own:marrakesh|a+12 gl+30 m+8:80
T|No cross south of the strait|Ceuta fell in 1415.|own:tangier,ceuta|p+25 gl+50
E|A full treasury|The siege of Fez has emptied it.|gold:600|a+4
E|Work for the exiles|Weavers, gunners and tilers are landing at Badis.|bld:STX:9|l+30 m+5:60
E|The gold road|The caravans of Sijilmasa should end in Fez.|own:sijilmasa|m+12:120
E|Great towns|A sultan is known by his cities.|size:4:4|g+300 gl+10
E|The richest king in Barbary|So Leo will write.|net:260|m+10:200 gl+25`,
WAT1:`P|Emirs who only bow in words|Bring the governors into line.|gov:55|a+8
P|Keep the sharif close|His sons were guests at your court.|rel:SAA:40|p+6
P|Peace with the sea|The Portuguese will not leave because you hate them.|calm:POR|g+120 m+5:48
P|One word from Fez|Authority is worth more than armies.|auth:75|m+8:80 gl+15
P|Sultan of the Far West|No other Muslim prince rules between the Moulouya and the sea.|vas:4|a+10 gl+30
T|The river of Azammur|Your cousin Zayyan sells it by the pound.|own:azammur|a+6 g+100
T|Asilah, a third time|1508, 1509, and now.|own:asilah|p+15 gl+20
T|The strait|Tangier and Ksar es-Seghir.|own:tangier,ksarseghir|p+15 unit:bomb:1:fez
T|The red city|Emir Nasir honors you in words only.|own:marrakesh|a+12 gl+30
T|The whole coast|Safi, Mazagan and Agadir.|own:safi,mazagan,agadir|p+25 gl+50
E|Pay the musketeers|They were promised it in the spring.|gold:500|unit:arq:1:fez
E|Harbors of our own|Salé, Larache and Badis.|bld:H:4|m+5:60
E|Crossbows to cannon|A foundry in Fas al-Jadid.|tech:4|ar+80
E|Great towns|A sultan is known by his cities.|size:4:5|g+300 gl+10
E|The richest king in Barbary|So Leo says.|net:260|m+10:200 gl+25`,
WAT2:`P|The uncle in Badis|Abu Hassun has not forgotten 1526.|gov:50|a+8
P|The lady of Tetouan|A marriage would bring you a fleet.|rel:TET:50|unit:xebec:1:tetouan
P|A second friend|Constantinople, Lisbon or Madrid. Choose your poison.|ally:1|g+150
P|Hold the kingdom together|The sharifs have friends in Tadla.|auth:70|gl+15 u-8
P|Outlive them|The Saadian brothers are gone or bowing.|gone:SAA|a+15 gl+60
T|The border of 1527|Tadla is yours by treaty.|own:tafza,afza|a+5
T|The coast while they quarrel|Safi and Azammur are half empty.|own:azammur|g+120 p+8
T|The red city|Your father’s vassals ruled there.|own:marrakesh|a+15 gl+35
T|Down to the Sous|Take the guns of Agadir.|own:taroudant,agadir|gl+40 ar+100
T|The strait|Asilah, Tangier, Ceuta.|own:asilah,tangier,ceuta|p+25 gl+50
E|Wheat for Lisbon|It feeds the forts and fills your purse.|gold:700|m+4:60
E|Better guns|The Saadians have renegades. So can you.|tech:5|ar+80 unit:fgun:1:fez
E|The road through Taza|Hold the east open.|own:taza,guercif,tawrirt|m+5:60
E|Great towns|A sultan is known by his cities.|size:4:5|g+300
E|The richest king in Barbary|Whatever the poets of the Sous say.|net:280|m+10:200 gl+25`,
SAA1:`P|Fifty chiefs|They swore on the Quran. Keep them.|trb:5|unit:ljin:1
P|A father’s blessing|The Jazuli brotherhoods open every door in the south.|pie:75|unit:spear:2
P|The guest in Fez|Your sons ride with the sultan’s army.|rel:WAT:35|g+80 l+20
P|Nobody’s vassal|A drum and a banner are not a leash.|free&count:18|a+10 gl+15
P|The house of the sharifs|Three peoples follow your sons.|vas:3|a+10 p+10 gl+30
T|Taroudant|The Sous has a capital, and it has been empty of princes for a century.|own:taroudant|a+8 m+6:60
T|The castle at Agadir|Built by a merchant with his own money.|own:agadir|p+18 gl+25 unit:fgun:1:agadir
T|The land of Haha|The tomb of al-Jazuli is there.|own:tadnast,tagulit|p+10 unit:spear:1
T|Marrakesh|It is a huge wall around a small city.|own:marrakesh|a+15 gl+35
T|The crosses of the coast|Safi, Azammur, Mazagan.|own:safi,azammur,mazagan|p+25 gl+50
E|Tithes and gifts|The brotherhoods send barley, dates and sons.|gold:350|gr+80
E|Sugar|It grows between Taroudant and the sea.|bld:A:3&own:taroudant|m+8:80
E|The caravans of the Draa|Gold, salt, and news.|own:tagmadert,akka,tagawust|m+8:80
E|Guns for sugar|The merchants in the harbors ask no questions.|tech:5|ar+100
E|A kingdom that pays for itself|The south can be richer than Fez.|net:180|m+10:200 gl+25`,
SAA2:`P|Two brothers|Taroudant has the cannon and Marrakesh has the title.|gov:55|a+10 gl+15
P|The scholars ask for proof|A sharif must also be just.|pie:70|u-10 l+30
P|No name but ours|Constantinople would like to be mentioned in the prayer.|free&auth:75|gl+20 p+8
P|A Moroccan guard|Nobody who comes from Algiers should stand behind you.|gov:60|unit:elite:1
P|One Morocco|From the Sous to the Rif, one word.|count:70|a+15 gl+60
T|The border of 1527|A line on paper runs through Tadla.|own:tafza,afza|a+10 gl+20
T|The empty forts|Safi and Azammur.|own:safi,azammur|p+15 g+120
T|Fez|Al-Wansharisi will say no. Go anyway.|own:fez,fasjadid|a+15 gl+50
T|Tlemcen|Your son has ridden there before.|own:tlemcen|gl+40 rel:OTT:-30
T|Mazagan|It has a wet moat.|own:mazagan|p+25 gl+40
E|The merchants of Agadir|They come for sugar and pay in iron.|bld:H:2|ar+60 g+80
E|A sugar kingdom|Mills in the Sous, Haha and Shishawa.|bld:A:6|m+10:120
E|The road to Taghaza|The salt that buys gold.|own:tagmadert,sijilmasa|m+8:100
E|The arsenal|Renegades, copper and patience.|tech:7|ar+150 unit:bomb:1
E|The treasury of Marrakesh|Your sons will build with it.|gold:2500|gl+25 m+8:200`,
SAA4:`P|Letters to a son|Al-Ma’mun drinks in Fez. Write to him again.|gov:60|a+8
P|The queen of England|Elizabeth hates the same people.|rel:CAS:-30|ar+80 g+100
P|Caliph of the west|From Bornu to London they should use the title.|pie:75&auth:80|gl+30
P|Three sons|Settle who comes after you while you can.|auth:90|m+6:100 u-10
P|A king of kings|Four realms owe you homage.|vas:4|gl+50 a+10
T|The river|Timbuktu first.|own:timbuktu|m+10:80 gl+20
T|The palace of the Askia|Judar finds it disappointing.|own:gao|gl+25 g+300
T|Jenne|Where the gold is weighed.|own:jenne|m+10:120 gl+20
T|The last Portuguese|Mazagan, after a hundred years.|own:mazagan|p+20 gl+30
T|The strait|Tangier and Ceuta.|own:tangier,ceuta|p+30 gl+60
E|The Incomparable|Al-Badi eats marble, sugar and gold.|won:badi|a+10 gl+30
E|Forts against the Turk and the Christian|Two bastions at Fez, two at Larache.|won:borj|a+5 u-6
E|Gold enough to embarrass Spain|Thirty camels a year.|gold:5000|gl+30
E|The Barbary trade|Sugar out, timber and iron in.|bld:AH:14|m+8:200
E|A library|Four thousand books, all of them annotated.|tech:14|l+120 gl+30`,
ARJ:`P|Bring the Sous to heel|Your brother writes “our conquest” about Agadir.|gone:SAA|a+15 gl+35
P|Three years of truce|Lisbon is tired.|calm:POR|g+120
P|The emir’s word|From Haha to Tafilalt.|auth:70|u-10
P|The descendants of the Prophet|Remind them.|pie:65|p+5 l+30
P|Two brothers, one king|Nobody between the Atlas and the desert owes anybody else.|count:55|gl+40
T|Taroudant|It was yours first.|own:taroudant|a+10
T|Agadir|The guns are still warm.|own:agadir|ar+100 gl+15
T|Tadla|You were there last year with an army.|own:tafza,afza|g+120
T|The coast of Dukkala|Safi and Azammur.|own:safi,azammur|p+18 gl+25
T|Fez|The treaty of 1527 was only paper.|own:fez,fasjadid|gl+60
E|The oases pay|Draa and Tafilalt.|own:tagmadert,sijilmasa|m+6:80
E|Salt|Ask the Askia again.|gold:900|l+30
E|Marrakesh restored|Half of it is orchards.|lv:marrakesh:6|gl+20 m+6:120
E|Better guns than his|He has renegades. Buy some.|tech:6|ar+100
E|The richer brother|Money is an argument.|net:240|gl+25`,
SAB:`P|Pay the Turks and wave|They leave when the last bag is counted.|gold:500|a+8
P|The qaids of the north|They have changed masters once this spring.|gov:55|u-8
P|A letter to everyone|Philip, Elizabeth, Henry, Murad. You can write to them in their own languages.|calm:CAS|g+100 l+30
P|My own coins|Murad’s name can come off now.|free&auth:65|gl+25 p+6
P|The Golden|After you comes a brother who will be called that.|auth:85|m+10:200 gl+30
T|Marrakesh|The nephew is still there.|gone:MUT|a+15 gl+30
T|The gate he will open|Asilah has a weak qaid and a good beach.|own:asilah&gov:45|gl+10
T|The south|Sous, Draa and Tafilalt.|own:taroudant,tagmadert,sijilmasa|a+8 m+6:80
T|Tuat and Gurara|The road to everything.|own:tangier|p+15 gl+20
T|The last fortress|Mazagan.|own:mazagan,ceuta|p+25 gl+50
E|An army in the new way|Drill, pay, and pay on time.|tech:6|unit:arq:2
E|Sugar and saltpeter|Master Hogan is waiting.|bld:A:6|ar+100
E|Rebuild the ports|Larache and Salé.|bld:H:6|m+6:80
E|The ransoms|Dead kings are expensive.|gold:2500|gl+25
E|A palace|There is a Florentine who sells marble by weight.|won:badi|gl+40`,
MUT:`P|Whoever will listen|Madrid, Lisbon, the mountain.|ally:1|g+200
P|Silence the preachers|They have a name for you already.|pie:45|u-8
P|The qaids of the south|Keep them.|gov:50|a+8
P|The rightful sultan|You were your father’s heir.|auth:70|gl+20
P|The uncle is gone|And his Turks with him.|gone:SAB|a+20 gl+60
T|Salé|The first gate of the north.|own:sale,rabat|g+120
T|Fez again|You lost it through treason.|own:fez,fasjadid|a+15 gl+40
T|The north|Tetouan, Ksar el-Kebir, Larache.|own:tetouan,ksar,larache|gl+25
T|No bargain with Lisbon|Whatever you promised about the ports.|own:asilah,mazagan|p+30 gl+30
T|The east|Taza to Oujda.|own:taza,oujda|gl+25
E|The crown jewels|You still have them.|gold:700|unit:elite:1
E|The mills of the Sous|Hold them running.|bld:A:5|m+6:80
E|The guns of Marrakesh|Cast more.|tech:5|ar+100
E|The caravans|They do not care who is sultan.|own:tagmadert,sijilmasa,akka|m+6:80
E|Restore the treasury|You will need it.|net:260|gl+25`,
POR:`P|The council of war|Old captains and young nobles.|auth:65|u-6
P|A friend behind the walls|Some lord out there prefers you to his cousin.|vas:1|g+120 gl+8
P|The other crown|Keep Castile busy elsewhere.|rel:CAS:30|m+4:60
P|King of this side and the other side of the sea|In Africa.|pie:65|gl+20
P|Lords of the plain|Tribute in wheat, horses and hides.|vas:3|m+10:120 gl+30
T|The gates of the strait|Ceuta and Tangier.|own:ceuta,tangier|gl+10
T|Asilah and Larache|The river would be a better harbor.|own:asilah,larache|gl+20 m+5:60
T|The Atlantic towns|Safi and Azammur.|own:safi,azammur|gl+25 m+6:80
T|The southern castle|Agadir, for the caravans.|own:agadir,mazagan|gl+25 g+200
T|Fez|Every king has dreamed of it.|own:fez|p+30 gl+80
E|The tenth of the prizes|Tangier pays for itself only in stories.|gold:900|unit:carav:1:lisbon
E|Harbors|Lisbon, Lagos, Setúbal and more.|bld:H:7|m+5:80
E|The Manueline age|Pepper makes good cloisters.|won:jeronimos|p+10 gl+20
E|Schools|Coimbra, or Lisbon, or both.|tech:8|l+80
E|The richest king in Christendom|For one or two reigns.|net:420|gl+30`,
CAS:`P|A quiet house|The grandees have towers of their own.|auth:70|u-6
P|The faith of the realm|The Council of the Inquisition reports.|pie:65|a+6
P|A useful Muslim|Every emir has a brother.|vas:1|g+150 gl+10
P|The Catholic Monarchy|One crown over the others.|gone:ARA|gl+25 m+6:120
P|All the Spains|Lisbon too.|own:lisbon|gl+70
T|The emirate|Granada, Málaga, Almería.|own:granada,malaga,almeria|p+20 gl+40
T|The islands|Gran Canaria and Tenerife.|own:laspalmas,tenerife|m+5:80 gl+15
T|A foothold|Melilla.|own:melilla|gl+15 unit:arq:1:melilla
T|Oran and its great harbor|Cisneros will pay for it himself.|own:oran,mersalkabir|p+15 gl+25
T|The queen’s will|Tlemcen or Fez.|any:1:tlemcen,fez|gl+60 p+20
E|Wool|The sheep outnumber the peasants.|gold:1500|m+4:60
E|The house of trade|Seville.|bld:STX:18|m+6:120
E|Colleges|Salamanca, Alcalá, Seville.|bld:DL:6|l+80
E|Great towns|Fifteen of them.|size:4:15|gl+20 g+300
E|The treasure fleet|And the debts that come with it.|net:700|gl+30`,
SON:`P|The provinces|Kurmina, Dendi, Bala.|auth:65|m+5:60
P|The scholars|Timbuktu forgives slowly.|pie:55|l+50 u-8
P|Kings who send tribute|Three of them.|vas:3|g+250 gl+15
P|A caliph in the land of Takrur|The sharif of Mecca said so.|pie:80|a+12 gl+30
P|From the salt to the kola|Six realms kneel.|vas:6|gl+50 m+10:200
T|Jenne|The city that was never taken.|own:jenne|m+10:100 gl+25
T|The road of Walata|Its merchants fled there.|own:walata|g+200 gl+10
T|The salt|Taghaza.|own:taghaza|m+10:120 gl+15
T|The Hausa road|Two of the great markets.|any:2:kano,katsina,zaria,birninkebbi|gl+35 g+300
T|The heart of Mali|Niani itself.|own:niani,kangaba|gl+40
E|The fleet|Whoever has the boats has the empire.|ships:4|m+5:60
E|The royal farms|Twelve thousand sunnu of rice a year.|gold:900|gr+150
E|Salt, gold, books|Timbuktu sells all three.|bld:STXL:7|m+8:120
E|Sankore|A library to end all arguments.|won:sankore|l+120 gl+30
E|One weight, one measure|In every market of the empire.|net:180|gl+30 m+8:200`,
MAL:`P|The old oath|The clans still know the words.|auth:65|unit:hcav:1
P|Letters to Portugal|They answer politely.|rel:POR:35|g+120 ar+20
P|The western provinces|Kaabu, Wuli, the Gambia.|any:2:sutukoba,kansala,kita|m+6:80
P|A mansa and not a chief|Two kings remember what the word means.|vas:2|a+12 gl+25
P|The empire of Musa|Four of them.|vas:4|gl+70
T|The upper river|Sinsani.|own:sansanding|gl+10
T|Jenne|It was yours for three hundred years.|own:jenne|gl+35 m+10:100
T|Diara and the north|The horses come from there.|own:diara|unit:hcav:2
T|Timbuktu|Musa built the great mosque.|own:timbuktu|gl+50 p+15
T|Gao|Once a province.|own:gao|gl+60
E|Gold dust|Bure and Bambuk.|gold:500|m+6:80
E|Markets on the Gambia|Salt, cloth and iron bars.|bld:STX:3|m+6:80
E|Weavers and smiths|The castes know their worth.|tech:4|ar+50
E|The road of the pilgrims|It should pass through Niani again.|size:4:2|p+12 gl+15
E|A mansa’s generosity|The price of gold should tremble.|gold:2500|gl+40`,
KAN:`P|An end to the civil wars|Two branches of one family.|auth:65|a+5
P|The courts|Judges who are not courtiers.|pie:60|u-10 l+30
P|A place on the road to Mecca|A hostel in Cairo for the pilgrims of Bornu.|pie:75|gl+20
P|The western kings|Kano pays, and Katsina thinks about it.|vas:2|g+200 gl+20
P|The empire around the lake|Five kings.|vas:5|gl+60
T|A capital|Between two rivers.|own:ngazargamu|gl+10 unit:hcav:1:ngazargamu
T|Njimi|The graves are there.|own:njimi|p+15 gl+35
T|Kawar|Bilma’s salt.|own:bilma,dirku|m+8:120
T|The walled towns of the Logone|They shoot from behind their walls and laugh.|own:makari,logone|gl+25
T|The road to the west|Kano or Agadez.|any:1:kano,agadez|gl+40
E|Horses|A horse from the north costs fifteen captives.|gold:500|unit:hcav:1
E|Gunners from Tripoli|And powder.|tech:5|ar+100 unit:arq:1
E|Red brick|Nobody else builds with it.|lv:ngazargamu:6|gl+20
E|The market of the center|Salt, cloth, copper, books.|bld:STX:3|m+8:120
E|The golden spurs|Leo saw the chains of the dogs.|gold:2500|gl+30`
};
MTREE.WAT3=MTREE.WAT2;MTREE.WAT4=MTREE.WAT2;MTREE.SAA0=MTREE.SAA1;MTREE.SAA3=MTREE.SAA2;
// for every other realm the tree is written around its neighbors
function genericTree(f){const cs=cities(f),c0=cs.find(c=>c.id===FAC[f].cap)||cs.slice().sort((a,b)=>b.lv-a.lv)[0],M1=isC2(f),L=S.cities.filter(c=>!c.grp&&c.own!==f&&c.own!=='REB'&&S.ov[c.own]!==f).sort((a,b)=>M.dist(a.i,c0.i)-M.dist(b.i,c0.i)),near=[...new Set(L.map(c=>c.own))],n1=near[0],n2=near[1]||near[0],big=L.slice(0,25).filter(c=>c.tier>2)[0]||L[4],q=n=>c=>c.n.replace(/\|/g,' '),nm=c=>c.n,sz=cs.length,g0=Math.max(120,Math.round(income(f).g*6)),s=x=>FAC[x]?thef(x):'';
 return`P|A steady hand|Before anything else the realm has to obey.|auth:65|u-6 g+40
P|Good neighbors|A word with ${s(n1)}.|rel:${n1}:35|m+4:48
P|${M1?'A pious prince':'The blessing of the learned'}|They talk about rulers in the ${M1?'churches':'markets and mosques'}.|pie:60|l+30 a+4
P|A sworn friend|An ally, or a vassal.|ally:1|unit:ljin:1
P|Nobody’s servant|Two realms look to ${nm(c0)}.|free&vas:2|a+10 gl+40
T|${nm(L[0])}|The nearest town that is not ours.|own:${L[0].id}|gl+10 g+60
T|${nm(L[1])}|And the next.|own:${L[1].id}|gl+10 unit:spear:1
T|A country, not a town|${sz+4} towns.|count:${sz+4}|a+8 gl+15
T|${nm(big)}|Everyone knows its name.|own:${big.id}|gl+35 m+8:80
T|A power to be reckoned with|${sz+10} towns.|count:${sz+10}|gl+50
E|Something in the chest|For bad years.|gold:${g0}|gr+40
E|${nm(c0)} grows|New walls, new people.|lv:${c0.id}:${Math.min(5,c0.lv+1)}|gl+15 m+5:60
E|New crafts|Three things we did not know before.|tech:3|l+30 ar+20
E|Markets|Somewhere to sell what we make.|bld:STX:${Math.max(3,Math.ceil(sz/3))}|m+6:80
E|A name for wealth|Merchants come without being asked.|gold:${g0*4}|gl+30`}
const isC2=f=>FAC[f].r==='C';
const MC={trb:(f,a)=>trbA(f)?trbF(f).filter(t=>trbL(t)>=60).length>=+a[1]:F(f).auth>=65,own:(f,a)=>own(f,...a[1].split(',').filter(id=>S.cities.some(c=>c.id===id))),any:(f,a)=>a[2].split(',').filter(id=>own(f,id)).length>=+a[1],auth:(f,a)=>F(f).auth>=+a[1],pie:(f,a)=>F(f).baraka>=+a[1],gold:(f,a)=>F(f).gold>=+a[1],net:(f,a)=>income(f).net>=+a[1],vas:(f,a)=>vassals(f).length>=+a[1],ally:(f,a)=>Object.keys(S.facs).filter(g=>S.dip[key2(f,g)]==='ally').length+vassals(f).length+oathers(f).length>=+a[1],rel:(f,a)=>!F(a[1])||!alive(a[1])||(+a[2]<0?RELAT(f,a[1])<=+a[2]:RELAT(f,a[1])>=+a[2]||S.ov[a[1]]===f),tech:(f,a)=>Object.keys(F(f).tech).length>=+a[1],gone:(f,a)=>!F(a[1])||!alive(a[1])||S.ov[a[1]]===f,calm:(f,a)=>!F(a[1])||!alive(a[1])||!atWar(f,a[1]),free:f=>!S.ov[f]||isOath(f),count:(f,a)=>cities(f).length>=+a[1],size:(f,a)=>cities(f).filter(c=>c.lv>=+a[1]).length>=+a[2],bld:(f,a)=>cities(f).reduce((s,c)=>s+(c.bl||[]).filter(b=>a[1].includes(b.k)).length,0)>=+a[2],ships:(f,a)=>armies(f).filter(isNav).reduce((s,u)=>s+parts(u).length,0)>=+a[1],army:(f,a)=>armies(f).reduce((s,u)=>s+parts(u).length,0)>=+a[1],won:(f,a)=>!!F(f).won[a[1]],gov:(f,a)=>Object.values(S.gov||{}).filter(g=>g.f===f).every(g=>g.loy>=+a[1]),lv:(f,a)=>{const c=S.cities.find(c=>c.id===a[1]);return!!c&&c.own===f&&c.lv>=+a[2]},lord:(f,a)=>!F(a[1])||!alive(a[1])||S.ov[a[1]]===f,still:(f,a)=>cities(f).every(c=>c.un<=+a[1])};
const cN=id=>tn5(id);
const MT={trb:a=>`${a[1]} tribes of the Sous at 60 loyalty or more`,own:a=>`Hold ${a[1].split(',').map(cN).join(', ')}`,any:a=>`Hold ${a[1]} of ${a[2].split(',').map(cN).join(', ')}`,auth:a=>`Authority of ${a[1]}`,pie:a=>`Piety of ${a[1]}`,gold:a=>`${a[1]} gold in the treasury`,net:a=>`${a[1]} gold a month, after costs`,vas:a=>`${a[1]} vassal${a[1]>1?'s':''}`,ally:()=>'An ally or a vassal',rel:a=>`Relations with ${fname(a[1],1)} ${+a[2]<0?'at '+sgn(+a[2])+' or worse':'at '+a[2]+' or better'}`,tech:a=>`Know ${a[1]} subjects`,gone:a=>`${fname(a[1],1)} gone, or your vassal`,calm:a=>`No war with ${fname(a[1],1)}`,free:()=>'No overlord',count:a=>`Rule ${a[1]} towns`,size:a=>`${a[2]} towns of level ${['','I','II','III','IV','V','VI'][a[1]]}`,bld:a=>`${a[2]} ${{H:'harbor works',A:'mills, gardens or canals',DL:'schools and libraries',STX:'markets, craft quarters and mints',STXL:'markets, crafts and libraries',AH:'mills and harbor works'}[a[1]]||'buildings'}`,ships:a=>`${a[1]} ships`,army:a=>`${a[1]} companies`,won:a=>`Finish ${WON[a[1]].n}`,gov:a=>`No governor below ${a[1]} loyalty`,lv:a=>`${cN(a[1])} at level ${['','I','II','III','IV','V','VI'][a[2]]}`,lord:a=>`${fname(a[1],1)} as your vassal`,still:a=>`No town above ${a[1]} unrest`};
const misOk=(q,f)=>q.c.split('&').every(s=>{const a=s.split(':');return MC[a[0]](f,a)}),misTxt=q=>q.c.split('&').map(s=>{const a=s.split(':');return MT[a[0]](a)}).join('. ');
function makeMissions(f){const src=MTREE[f+S.date]||MTREE[f]||genericTree(f);const out={P:[],T:[],E:[]};for(const l of src.split('\n')){const a=l.split('|');if(a.length!==5)throw Error('mission '+l);out[a[0]].push({n:a[1],x:a[2],c:a[3],r:a[4],d:0})}
 // a mission about towns that are not on this map, or already met on the first day, is left out
 for(const k in out)out[k]=out[k].filter(q=>{for(const s of q.c.split('&')){const a=s.split(':');if(a[0]==='own'&&!a[1].split(',').some(id=>S.cities.some(c=>c.id===id)))return false;if(a[0]==='lv'&&!S.cities.some(c=>c.id===a[1]))return true;if(a[0]==='won'&&!S.cities.some(c=>c.id===WON[a[1]].c))return false;if(['gone','lord'].includes(a[0])&&(!F(a[1])||!alive(a[1])))return false}return!/^(own|any|gone|lord|count|size|bld)/.test(q.c)||!misOk(q,f)});return out}
const misNext=()=>Object.keys(S.mis||{}).map(k=>[k,S.mis[k].findIndex(q=>!q.d)]).filter(x=>x[1]>=0);
const misReady=()=>S.mis?misNext().filter(([k,i])=>misOk(S.mis[k][i],S.player)):[];
function claimMission(k,i){const q=S.mis[k]&&S.mis[k][i];if(!q||q.d||S.mis[k].slice(0,i).some(x=>!x.d)||!misOk(q,S.player))return false;q.d=S.turn;const p=F(S.player);fxRun2(q.r,p,S.player);fixP(p);S.glory+=6+i*3;news(`Mission accomplished: ${q.n}`,1);return true}
// ---------- Trees of learning ----------
// Two trees. t 0 = technology and government, 1 = arms. x,y = place in the tree
const TEN={
register:{t:0,x:0,y:0,c:40},dawawin:{t:0,x:0,y:1,q:'register',c:80,n:'Provincial registers',nc:'Chanceries of the provinces',d:'Large realms waste less on governors and courts'},post:{t:0,x:0,y:2,q:'dawawin',c:120,n:'Royal couriers',d:'Governors gain loyalty faster'},makhzen:{t:0,x:0,y:3,q:'post',c:220,nc:'A paid administration'},
khettara:{t:0,x:1,y:0,c:50,q:null,nc:'Canals and water wheels'},sugar:{t:0,x:1,y:1,q:'khettara',c:90,n:'Sugar presses',ns:'Royal estates',d:'+1.5 gold a month for every mill, garden or canal'},granary:{t:0,x:1,y:2,q:'sugar',c:110,n:'State granaries',d:'Stores hold half as much again, and hunger does less harm'},masonry:{t:0,x:1,y:3,q:'granary',c:170,n:'Masters of brick and tile',ns:'Masters of banco',nc:'Masters of stone and tile',d:'Buildings cost 20% less and are finished sooner'},
caravan:{t:0,x:2,y:0,c:60,q:null,nc:'Merchant houses',d:'+3 gold a month for every desert town, and every trade treaty is worth 2 more'},guilds:{t:0,x:2,y:1,q:'caravan',c:90,n:'Craft guilds',d:'+1.5 gold a month for every craft quarter and mint'},coin:{t:0,x:2,y:2,q:'guilds',c:140,n:'Sound coinage',d:'+7% gold'},consul:{t:0,x:2,y:3,q:'coin',c:180,n:'Foreign merchants’ houses',d:'Harbors earn 15% more, +4 arms a month if you hold one'},
scribes:{t:0,x:3,y:0,c:45},orders:{t:0,x:3,y:1,q:'scribes',c:80,nc:'Reformed monasteries'},printing:{t:0,x:3,y:2,q:'orders',c:120,n:'Workshops of copyists',nc:'Printing presses',d:'+1 learning a month, and learned towns count more'},patron:{t:0,x:3,y:3,q:'printing',c:160},caliph:{t:0,x:3,y:4,q:'patron',c:300},
envoys:{t:0,x:4,y:0,c:60,q:null},maristan:{t:0,x:4,y:1,q:'envoys',c:90,n:'Hospitals and physicians',d:'Resting companies recover faster in towns'},astro:{t:0,x:4,y:2,q:'maristan',c:130,n:'Astronomers and maps',d:'Every unit sees one hex further'},
powder:{t:1,x:0,y:0,c:45},andalus:{t:1,x:0,y:1,q:'powder',c:90,nc:'Master gunners',ns:'Gunners from the north'},drill:{t:1,x:0,y:2,q:'andalus',c:160},sakaliba:{t:1,x:0,y:3,q:'drill',c:230,n:'A standing guard',d:'Guards and heavy horse cost 20% less'},
bombard:{t:1,x:1,y:0,c:60,q:null,n:'Great bombards',ns:'Rams, ladders and fire',d:'+20% damage to walls'},sapping:{t:1,x:1,y:1,q:'bombard',c:100,n:'Mines and trenches',d:'Besiegers lose a quarter less to the guns of a town'},bastion:{t:1,x:1,y:2,q:'sapping',c:150},supply:{t:1,x:1,y:3,q:'bastion',c:200,n:'Siege trains',d:'Guns move one hex further'},
jinete:{t:1,x:2,y:0,c:50,q:null,n:'Riding a la jineta',ns:'Quilted armor for horses',d:'+8% cavalry attack'},mountain:{t:1,x:2,y:1,q:'jinete',c:90,n:'Mountain companies',d:'Foot can climb the high peaks, at a price'},crescent:{t:1,x:2,y:2,q:'mountain',c:190,nc:'Combined arms',d:'+15% cavalry attack'},
desertm:{t:1,x:3,y:0,c:60,q:null,n:'Desert marches',d:'Counts as one more precaution in the empty desert'},scouts:{t:1,x:3,y:1,q:'desertm',c:100,n:'Scouts and couriers',d:'+1 move for foot and horse far from any enemy'},camels:{t:1,x:3,y:2,q:'scouts',c:150,n:'Guns on camels',nc:'Baggage trains',d:'Guns suffer no thirst on the trade roads'},
yards:{t:1,x:4,y:0,c:50,q:null,n:'Shipyards',ns:'Boat builders',d:'Ships cost 20% less'},corsairs:{t:1,x:4,y:1,q:'yards',c:120},pilots:{t:1,x:4,y:2,q:'corsairs',c:160,n:'Pilots and sea charts',d:'Ships move two hexes further'}};
for(const k in TEN)TE[k]={...(TE[k]||{}),...TEN[k],b:TEN[k].t};
const TCOL=[['Government','Land and water','Trade','Letters and faith','Diplomacy and knowledge'],['Powder and drill','Sieges and walls','Horse and mountain','Marches','The sea']];
const TTREE=['Technology','Arms'];
const teN=(k,f)=>{const t=TE[k];return FAC[f].r==='C'&&t.nc||FAC[f].cult==='so'&&t.ns||t.n};
