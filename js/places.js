// ---------- What counts as a walled city, a fort or an open town ----------
// PROVISIONAL: these are placeholders until the designer rules on them (Places screen in the game).
// wall = walled city, fort = stand-alone fortress, open = occupied by walking in, mark = shown but cannot be held
const FORTS='graciosa mamora castelo penon aguz martil asilahkeep mechouar kasbahsafi'.split(' ');
const OPENS='humar makhazin sefrou zarhun camice day buaqba aourir nedroma mascara laban rukn tit misserghin abuazun zadija kabartan bouda adrar timimoun derna animay wadilaw tondibi bamba bourem karabara sanuna kenitra afughal boulaouane anfa dila moulouya aghmat khandaq badis targa akka tagmadert debdou'.split(' ');
let PLC={};try{PLC=JSON.parse(localStorage.getItem('sfw_places')||'{}')}catch(e){}
const PLACE=id=>PLC[id]||{k:FORTS.includes(id)?'fort':OPENS.includes(id)?'open':'wall'};
const PK={wall:'Walled city',fort:'Fort',open:'Open town',mark:'Landmark only'};
