// ---------- 1576-1578: the road to Wad al-Makhazin ----------
// The one battle of the game that history is allowed to push for. Each step below happened, and roughly in the month given here.
// st 0 waiting, 1 Sebastian has landed, 2 the armies have met, 3 over
const K3G=['sebastian','mutawakkil','malik'];
const K3P={ford:[-5.9,35.045],camp:[-5.885,34.955],land:[-6.045,35.405]};
const K3=()=>S&&S.mode==='conquest'&&S.date===3&&S.kind!=='s'?S.k3||(S.k3={st:0}):null;
const k3on=()=>{const k=K3();return!!k&&(k.st===1||k.st===2)};
// the chain needs a sultan in Fez or somewhere to be fought. If the player has ended the story early, the older single event takes over
const k3dead=()=>{const k=K3();return!k||k.st===4||!alive('SAB')};
const k3at=n=>M.place(K3P[n][0],K3P[n][1],{no:i=>CAT[i]||OCC[i]||M.riv[i]===2});
const k3u=f=>S.units.filter(u=>u.k3&&(!f||(f==='P'?u.f==='POR'||u.f==='MUT':u.f===f)));
const k3men=L=>L.reduce((a,u)=>a+u.hp,0);
function k3host(f,g,ts,at,lv){for(const u of S.units)if(u.g===g)delete u.g;let lead=null;for(const t of ts){const h=M.place(at[0],at[1],{no:i=>CAT[i]||OCC[i]||M.riv[i]===2});if(h<0)continue;const u=mk(f,t,h,{lv});u.k3=1;u.act=0;u.mv=moves(u);if(!lead){lead=u;if(g)u.g=g}else join(lead,u,0)}if(lead)lead.k3=1;return lead}
function k3say(l){if([ 'SAB','POR','MUT','CAS'].includes(S.player))S.say=(S.say||[]).concat(l)}
// al-Mutawakkil in exile: his own player keeps the game even without a town
function k3exile(f){const k=K3();if(f!=='MUT'||!k||k.st>1||S.turn>30)return false;k.exile=1;if(S.player!=='MUT')return false;S.home.MUT=1;F('MUT').alive=1;news('You have lost your last town, but not your claim. Over the Atlas, through the Rif and past the Peñón de Vélez you reach Ceuta. King Sebastian will hear you.',1);return true}
const k3b=(t,x,fx)=>[t,x,fx];
const EV3=[
{id:'k3guad',n:10,f:['POR','CAS'],t:'Two kings at Guadalupe',x:'Sebastian and his uncle Philip have met at the monastery of Guadalupe. Philip offers fifty galleys and five thousand men, on conditions: Larache only, this year only, and nobody marches inland.',
 o:[k3b('Accept the conditions','+15 relations between the crowns',()=>addRel('POR','CAS',15)),k3b('Conditions are for other people','+6 authority, −10 relations',(p,f)=>{p.auth+=6;addRel('POR','CAS',-10)})],ai:1,w:'Sebastian of Portugal and Philip II have met at Guadalupe and talked about Morocco.'},
{id:'k3gate',n:7,f:['SAB'],c:()=>has('MUT','marrakesh'),t:'The gates of Marrakesh',x:'After the second defeat of your nephew the notables of Marrakesh have written. They will open to Abd al-Malik and shut to Al-Mutawakkil, if nobody is asked where he stood last year.',
 o:[k3b('Ride south and forgive them (120 gold)','Marrakesh and the plains around it come over to you',p=>{p.gold-=120;for(const c of K3S)if(has('MUT',c))give(c,'SAB');sp('SAB','arq','marrakesh')}),k3b('I will take it myself','The war in the south goes on, +6 authority',p=>p.auth+=6)],ai:0,w:'Marrakesh has opened its gates to Abd al-Malik.'},
{id:'k3sous',n:17,f:['SAB'],c:()=>alive('MUT')&&S.player!=='MUT',t:'Ahmad in the Sous',x:'Your brother Ahmad has beaten Al-Mutawakkil in the Sous. The nephew has gone over the High Atlas with a few companions and is making for the Spanish rock at Badis. His towns are waiting to hear who their sultan is.',
 o:[k3b('Send them all their pardons','The towns he still held are yours. −90 gold',p=>{p.gold-=90;for(const c of cities('MUT'))give(c.id,'SAB')}),k3b('Garrison them','The towns are yours. +8 unrest, a company at Taroudant',(p,f)=>{for(const c of cities('MUT'))give(c.id,'SAB');un(f,8);sp(f,'spear','taroudant')})],ai:0,w:'Al-Mutawakkil has lost the Sous and fled over the mountains to the Peñón de Vélez.'},
{id:'k3tuda',n:19,f:['SAB'],c:()=>has('SAB','asilah'),t:'The qaid of Asilah has a price',x:'Abd al-Karim ibn Tuda governs Asilah and married into your nephew’s family. A Portuguese captain has been seen at his gate, on the inside.',
 o:[k3b('Too late to stop him','Asilah passes to Portugal',()=>{give('asilah','POR');sp('POR','arq','asilah')}),k3b('Ride there tonight','Asilah stays yours. −80 gold, the armies lose 5%',(p,f)=>{p.gold-=80;for(const u of armies(f))u.hp=Math.max(10,u.hp*.95|0)})],ai:0,w:'The qaid ibn Tuda has opened Asilah to the Portuguese.'},
{id:'k3tudap',n:19,f:['POR'],c:()=>has('SAB','asilah'),t:'A gate on the African side',x:'The qaid of Asilah, Abd al-Karim ibn Tuda, offers to hand you the town your grandfather gave up. He asks for nothing now, which means later.',
 o:[k3b('Take it','Asilah is yours, with a garrison',()=>{give('asilah','POR');sp('POR','arq','asilah')}),k3b('Take it and pay him well','Asilah is yours. −100 gold, +10 relations with Al-Mutawakkil',p=>{p.gold-=100;give('asilah','POR');sp('POR','arq','asilah',2);if(F('MUT'))addRel('POR','MUT',10)})],ai:0,w:'The qaid ibn Tuda has opened Asilah to the Portuguese.'},
{id:'k3lis',n:22,f:['MUT'],t:'An audience in Lisbon',x:'Sebastian is twenty-three, fair, and has read too many chronicles. He does not ask how many men will rise for you. He asks which of the ports he may keep.',
 o:[k3b('All of them','Alliance with Portugal, +200 gold, −25 piety',p=>{k3ally();p.gold+=200;p.baraka-=25}),k3b('As few as I can','Alliance with Portugal, +80 gold, −12 piety',p=>{k3ally();p.gold+=80;p.baraka-=12})],ai:0,w:'Al-Mutawakkil has asked the king of Portugal for an army.'},
{id:'k3mus',n:24,f:['POR'],t:'An army of four languages',x:'Three thousand Germans are camped at Cascais and drinking. Thomas Stukley, an Englishman with six hundred Italians paid by the pope to invade Ireland, has been persuaded that Africa is closer. Two thousand Castilians will come under Francisco de Aldana.',
 o:[k3b('Take them all (220 gold)','The strongest army Portugal has ever sent across',p=>{p.gold-=220;K3().rich=1}),k3b('Fewer foreigners, more noblemen','+8 piety, +4 authority',p=>{p.baraka+=8;p.auth+=4})],ai:0,w:'Germans, Italians and Castilians are gathering around Lisbon for the king’s African war.'},
{id:'k3let',n:25,f:['SAB'],t:'Letters from every harbor',x:'The merchants write what the ambassadors deny. Lisbon is buying biscuit for twenty thousand. You have offered Sebastian peace, and even a port with land around it. He has answered with a history lesson.',
 o:[k3b('Call the tribes to Souk al-Khamis (120 gold)','A larger host will gather near Ksar el-Kebir when he lands',p=>{p.gold-=120;K3().tribes=1}),k3b('Write to him once more','+10 piety, +30 learning. He will come all the same',p=>{p.baraka+=10;p.learn+=30})],ai:0,w:''},
{id:'k3land',n:29,f:['POR'],t:'The king is on the beach',x:'Lagos, Cádiz, Tangier, and now Asilah: twenty thousand men, nine thousand carters, wives and priests, and a crown packed for a coronation in Fez. The old captains want to go to Larache by sea. The king wants to go to Larache by way of a battle.',
 o:[k3b('March inland for Ksar el-Kebir','Sebastian and Al-Mutawakkil lead the army. The ford of the Makhazin is marked on the map',()=>k3land()),k3b('March inland, with a week’s biscuit','The same, with fresher men and more guns. −120 gold',p=>{p.gold-=120;K3().guns=1;k3land()})],ai:0,w:''},
{id:'k3ride',n:29,f:['MUT'],t:'The fleet is at Asilah',x:'Sebastian has landed with twenty thousand men and asks where your people are. You promised him that the country would rise.',
 o:[k3b('Ride to him with what I have','You and your guard join Sebastian at Asilah. The ford of the Makhazin is marked on the map',()=>k3land()),k3b('Ride to him with musketeers (90 gold)','The same, and a company of arquebusiers',p=>{p.gold-=90;K3().mus=1;k3land()})],ai:0,w:''},
{id:'k3come',n:29,f:['SAB'],t:'Sixteen marches',x:'Sebastian is ashore at Asilah with your nephew beside him. You are in Marrakesh and ill, and something you ate has not helped. You write to him: I have come sixteen marches to meet you. Will you not come one to meet me?',
 o:[k3b('To Ksar el-Kebir, in a litter if I must','You and your brother Ahmad gather the host at Ksar el-Kebir. The ford of the Makhazin is marked on the map',()=>k3land()),k3b('The same, with the treasure chest open (150 gold)','And another wing of horsemen',p=>{p.gold-=150;K3().wing=1;k3land()})],ai:0,w:''},
{id:'k3wait',n:32,f:['POR'],c:()=>K3().st===1,t:'The council at the bridge',x:'Biscuit for four days, and the old captains counting it aloud. Al-Mutawakkil wants to wait for evening. Somebody says “Larache”. The king has not heard him.',
 o:[k3b('Forward','The king’s companies recover and gain heart',()=>{for(const u of k3u('P')){u.hp=Math.min(maxhp(u),u.hp*1.12|0);u.lv=Math.min(3,u.lv+1)}}),k3b('Wait for them behind the river','+6 authority. Abd al-Malik will come to you',p=>{p.auth+=6;K3().come=1})],ai:0,w:''},
{id:'k3win',f:['SAB'],h:1,t:'Al-Mansur',x:'Abd al-Malik died in his litter before the end, with a finger on his lips, and his servants went on giving his orders. The army has proclaimed Ahmad on the field: Al-Mansur, the Victorious. Half the noblemen of Portugal are sitting in the grass waiting to be priced.',
 o:[k3b('Ransom the captives','+600 gold, +15 authority',p=>{p.gold+=600;p.auth+=15}),k3b('Reward the soldiers','+250 gold, two companies of the guard, +20 authority',(p,f)=>{p.gold+=250;p.auth+=20;sp(f,'elite',(cities(f)[0]||{}).id,2,1)})],ai:0,w:''},
{id:'k3henry',f:['POR'],h:1,c:()=>K3().out==='SAB',t:'The cardinal is king',x:'Nobody in Lisbon says it aloud for two weeks. Then the church bells do. The new king is Henry, great-uncle of the old one: sixty-six, deaf in one ear, and a cardinal. Every noble family has a son to buy back.',
 o:[k3b('Pay the ransoms','−300 gold, −10 authority',p=>{p.gold=Math.max(0,p.gold-300);p.auth-=10}),k3b('He is not dead. He will come back in the fog','+12 piety, −25 authority',p=>{p.baraka+=12;p.auth-=25})],ai:0,w:''}];
const K3S=['marrakesh','anfa','azammur','safi','boulaouane','gharbiya','miatbir','tafza','afza','demnate','amizmiz','tashraft','bizu','tagudast'];
for(const e of EV3){const c=e.c;EV.push({...e,ch:1,k:3,y:[1576,1579],f:e.f[0],fs:e.f,c:c||(()=>true)})}
function k3ally(){newFac('MUT','SAB');S.dip[key2('MUT','POR')]='ally';addRel('MUT','POR',50)}
// one step of the chain each month. Whoever is not the player decides at once
function k3fire(id,out){const e=EV.find(x=>x.id===id);if(!e||S.ev[id]||!e.c())return;const f=e.fs.includes(S.player)?S.player:e.fs[0];if(!F(f)||!alive(f)&&f!=='MUT')return;S.ev[id]=S.turn;if(f===S.player)out.push({id,f});else{if(!F(f))newFac(f,'SAB');e.o[e.ai][2](F(f),f);fixP(F(f));if(e.w)news(e.w,1)}}
function k3roll(){const k=K3(),out=[];if(!k||k.st>=3){if(k&&k.q){for(const id of k.q)k3fire(id,out);delete k.q}return out}
 const me=S.player;if(!alive('SAB')||me==='POR'&&S.ov.POR){k.st=4;delete S.gd.sebastian;return out}
 for(const e of EV3){if(e.h||e.n!==S.turn)continue;if(['k3land','k3ride','k3come'].includes(e.id))continue;if(e.id==='k3tudap'&&me!=='POR'||e.id==='k3tuda'&&me==='POR'||e.id==='k3lis'&&me!=='MUT'&&k.lis)continue;k3fire(e.id,out)}
 if(S.turn===17&&!alive('MUT')&&!k.exile){k.exile=1;news('Al-Mutawakkil has been seen in Ceuta. He is looking for a ship to Lisbon.',1)}
 if(S.turn===26&&['SAB','MUT','CAS'].includes(me))news('The fleet for Africa is filling the river at Lisbon. It will sail in June.',1);
 if(S.turn===29){const id={SAB:'k3come',MUT:'k3ride'}[me]||'k3land';k3fire(id,out)}
 if(k.st===1&&S.turn-k.t>=1&&!k.said){k.said=1;k3say([['mutawakkil','Not at dawn, sire. Fight late, with the sun behind you and the night to hide in if it goes badly.'],['sebastian','A king of Portugal does not need somewhere to hide.']])}
 if(k3on())k3judge();return out}
function k3land(){const k=K3();if(k.st)return;k.st=1;k.t=S.turn;delete S.gd.sebastian;delete S.gd.mutawakkil;delete S.gd.malik;
 newFac('MUT','SAB');S.home.MUT=S.home.MUT||1;S.home.POR=S.home.POR||0;
 for(const[a,b]of[['POR','SAB'],['MUT','SAB']]){const q=key2(a,b);if(S.dip[q]!=='war'){S.dip[q]='war';S.wt[q]=S.turn;delete S.tr[q];addRel(a,b,-60)}}S.dip[key2('MUT','POR')]='ally';delete S.ov.MUT;
 const L=K3P.land,C=K3P.camp;
 k3host('POR','sebastian',['kingb','avent','tudes'],L,2);k3host('POR','aveiro',['acob','tercio',...(k.guns?['ginp']:[])],L,1);k3host('POR','stukley',k.rich||S.player!=='POR'?['ital','tangf','tudes']:['tangf','ordt'],L,1);k3host('POR',null,['ordt','ordt','atir'],L,0);k3host('POR',null,['ordt','esmer'],L,0);
 k3host('MUT','mutawakkil',['mkh','lance','lance'],L,1);if(k.mus)k3host('MUT',null,['arqm','anda'],L,1);
 k3host('SAB','malik',['guard','turk','reneg'],C,2);k3host('SAB',null,['anda','anda','field'],C,1);k3host('SAB',null,['arqm','zwawa','jazula'],C,1);k3host('SAB',null,['arqm','arqm','field'],C,1);k3host('SAB','mansur',['mkh','lance','mgun'],[-5.78,34.99],2);k3host('SAB','radwan',['cherg','lance','lance'],[-6.0,34.97],1);
 if(k.tribes||S.player!=='SAB')k3host('SAB',null,['maqil','lance','lance'],[-5.74,34.96],1);if(k.wing)k3host('SAB',null,['mkh','lance','lance'],[-5.72,35.0],1);
 k.p0=k3men(k3u('P'));k.s0=k3men(k3u('SAB'));k.at=k3at('ford');news('Three kings are on the march. Sebastian and Al-Mutawakkil are at Asilah, and Abd al-Malik is at Ksar el-Kebir. The ford of the Makhazin lies between them.',1);
 k3say([['malik','I have come sixteen marches to meet you. Will you not come one to meet me?'],['sebastian','He writes like a gentleman. We march at dawn.'],['malik','Ahmad, the wings are yours. If I should be quiet for a while, go on as if I were not.']]);UI.dirty()}
// where the computer’s king is going
function k3goal(f){const k=K3(),foe=S.units.filter(u=>u.k3&&atWar(u.f,f)),mine=k3u(f==='SAB'?'SAB':'P'),near=mine.some(u=>foe.some(v=>M.dist(u.i,v.i)<=3)),D=u=>u.map(v=>[v.i,0]);if(near||k.st===2)return D(foe);if(f==='SAB')return S.turn-k.t>=3||k.come?D(foe):null;return mine.some(u=>M.dist(u.i,k.at)<=2)?D(foe):[[k.at,0]]}
function* k3move(f,L){const go=k3goal(f),k=K3(),calm=k.st===1&&!(go&&!go.some(x=>x[0]===k.at)),foesU=S.units.filter(u=>u.k3&&atWar(u.f,f)&&(!calm||L.some(v=>M.dist(u.i,v.i)<=3))),D=go&&go.length?field(go,false,f):null,cat=u=>({art:3,nav:4,inf:1,cav:0})[UT[u.t].cat];
 for(const u of L.sort((a,b)=>cat(a)-cat(b))){if(u.hp<=0||!S.units.includes(u))continue;const R=reach(u),r=UT[u.t].r;let best=null,bs=3;
  if(!u.act)for(const[h,e]of R){if(e.x||!M.ter[h])continue;for(const x of foesU){if(x.hp<=0||OCC[x.i]!==x||!canHit(u,h,x.i))continue;const o=forecast(u,h,x.i),s=o.d+(o.kill?45:0)+(x.g?8:0)-o.r*(o.r>=u.hp?2:.55)+(r>1?(M.dist(h,x.i)-1)*7:0)-(u.g&&K3G.includes(u.g)?6:0);if(s>bs){bs=s;best=[h,x.i]}}}
  if(best){if(best[0]!==u.i){moveUnit(u,best[0],R);yield u;if(!S.units.includes(u))continue}if(!u.act&&OCC[best[1]]&&canHit(u,u.i,best[1])){attack(u,best[1]);yield u}continue}
  if(D){let b=u.i,bv=D[u.i];for(const[h,q]of R){if(q.x||!M.ter[h]||CAT[h]&&atWar(CAT[h].own,f))continue;if(D[h]<bv){bv=D[h];b=h}}if(b!==u.i){moveUnit(u,b,R);yield u}}}}
// first blood, and the death that was kept secret
function k3blood(a,b){const k=K3();if(!k||k.st!==1||!a.k3||!b||!b.k3)return;k.st=2;k.ft=S.turn;news('The Battle of the Three Kings has begun at Wad al-Makhazin.',1);k3say([['mansur','The left is ready, brother. The tribes are watching to see who blinks.'],['sebastian','Portugal! Nobody moves before I do!']])}
function k3judge(){const k=K3();if(!k3on())return;const P=k3u('P'),Z=k3u('SAB'),king=P.some(u=>u.g==='sebastian');
 if(k.st===2&&!k.mal&&S.turn>k.ft){k.mal=1;const u=S.units.find(u=>u.g==='malik');if(u)delete u.g;S.gd.malik=9999;news(S.player==='SAB'?'Abd al-Malik is dead in his litter. Only three people know. Radwan keeps carrying his orders to the lines.':'Orders still come from the sultan’s litter, but nobody has seen him since noon.',1);k3say([['radwan','The sultan is, he is resting. He says go forward. Go forward!']])}
 const p=k3men(P)/k.p0,z=k3men(Z)/k.s0;let o=null;if(!P.length||!king||p<.3)o='SAB';else if(!Z.length||z<.28)o='POR';else if(k.st===2&&S.turn-k.ft>7)o=p>z*1.15?'POR':'SAB';else if(k.st===1&&S.turn-k.t>14)o=S.player==='POR'||S.player==='MUT'?null:'SAB';if(o)k3end(o)}
function k3end(o){const k=K3();if(k.st>=3)return;k.st=3;k.out=o;S.gd.malik=9999;for(const u of S.units)if(u.g==='malik')delete u.g;
 const drop=L=>{for(const u of L)if(S.units.includes(u)){delete u.g;kill(u)}};
 if(o==='SAB'){S.gd.sebastian=S.gd.mutawakkil=9999;drop(k3u('P'));for(const u of S.units)if(u.g==='mutawakkil'||u.g==='sebastian')delete u.g;delete S.home.MUT;if(!cities('MUT').length){const me=S.player==='MUT';F('MUT').alive=0;for(const u of armies('MUT'))kill(u);if(me){S.done={lose:1};UI.done&&UI.done()}}
  k3say([['mansur','Search for the king of the Franks among the dead. Search gently.'],['mansur','My brother won this battle with a finger on his lips. Say his name in the prayer before mine.']]);
  news('Three kings are dead at Wad al-Makhazin: Sebastian in the rout, Al-Mutawakkil in the river, Abd al-Malik in his litter. Ahmad al-Mansur is sultan.',1);F('POR').auth=clamp(F('POR').auth-25,0,100);F('POR').gold=Math.max(0,F('POR').gold*.5|0);if(atWar('POR','SAB')&&S.player!=='SAB')setPeace('POR','SAB');
  S.alias={...S.alias,SAB:['Saadian Sultanate','Saadians']};if(S.player==='SAB')S.glory+=60;k.q=['k3win','k3henry']}
 else{F('SAB').auth=clamp(F('SAB').auth-20,0,100);k3say([['sebastian','Africa! Gentlemen, tell me again that it could not be done.'],['mutawakkil','It has been done, sire. Now they will hate us both.']]);
  news('Against every old captain’s advice, Sebastian has won at Wad al-Makhazin. Abd al-Malik is dead in his litter, and Ahmad al-Mansur is gathering what is left.',1);if(has('SAB','larache'))give('larache','POR');if(has('SAB','ksar'))give('ksar','MUT');else if(!cities('MUT').length&&has('SAB','asjen'))give('asjen','MUT');if(cities('MUT').length)delete S.home.MUT;if(['POR','MUT'].includes(S.player))S.glory+=80;S.alias={...S.alias,SAB:['Saadian Sultanate','Saadians']};S.ev.iberia=S.turn}
 // the tribes go home, the paid men stay
 for(const u of k3u()){delete u.k3;if(!u.g&&['maqil','lance','jazula','ordt'].includes(u.t)&&S.units.includes(u))kill(u)}UI.dirty()}
// what the player is told while it lasts
function k3hint(){const k=K3();if(!k||k.st>2||k.st===0&&(S.turn<22||!['SAB','POR','MUT'].includes(S.player)))return'';const me=S.player,left=29-S.turn;
 if(k.st===0)return left>0?`Sebastian sails in ${left} month${left>1?'s':''}`:'';if(k.st===2)return'The Battle of the Three Kings';
 return me==='POR'?'Lead Sebastian to the ford of the Makhazin and find Abd al-Malik':me==='MUT'?'March with Sebastian to the ford of the Makhazin':me==='SAB'?'Meet Sebastian at Wad al-Makhazin, north of Ksar el-Kebir':'Three kings are marching to Ksar el-Kebir'}
