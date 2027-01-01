// ---------- The large Conquest maps ----------
// Same rules as the battle maps, but with 6 to 10 times as many hexes. The picture is painted in tiles as they come into view.
T.PEAK=11;T.WASTE=12;TN.push('High peaks','Empty desert');TC.push(4,3);TDEF.push(.6,1);
const LAND2=GEO2.land.map(dec),RIV2=GEO2.riv.map(r=>({n:r[0],p:dec(r[1])})),ELB=(()=>{const s=atob(GEO2.elev),a=new Uint8Array(s.length);for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i);return a})();
const LAND3=GEO3.land.map(dec),RIV3=GEO3.riv.map(r=>({n:r[0],p:dec(r[1])})),ELB3=(()=>{const s=atob(GEO3.elev),a=new Uint8Array(s.length);for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i);return a})(),IBP3=LAND3.filter(p=>p.some(q=>q[1]>38&&q[0]>-9.5&&q[0]<4.4)&&!p.some(q=>q[1]<34||q[0]>5)),ISL3=LAND3.filter(p=>p.every(q=>q[0]<-13.3&&q[1]>27.4)&&p.length<400);
const elevB=(lo,la)=>lo>17.8&&la>20.5?bil(ELB3,GEO3.ew,GEO3.eh,(lo-GEO3.lon)*GEO3.k-.5,(GEO3.lat-la)*GEO3.k-.5)*13:bil(ELB,GEO2.ew,GEO2.eh,(lo-GEO2.lon)*GEO2.k-.5,(GEO2.lat-la)*GEO2.k-.5)*13;
const relB=(lo,la)=>{const w=Math.min(1,(4.2-lo)/1.2,(la-14.3)/1.2,(lo+18.4)*9,(41-la)*1.5);if(w>=1)return relAt(lo,la);let d=(elevB(lo-.13,la+.13)-elevB(lo+.13,la-.13))/9;d=d<-60?-60:d>60?60:d;return w<=0?d:d*(1-w)+relAt(lo,la)*w};
const IBP2=LAND2.filter(p=>p.some(q=>q[1]>38&&q[0]>-9.5&&q[0]<4.4)&&!p.some(q=>q[1]<34)),ISL2=LAND2.filter(p=>p.every(q=>q[0]<-13.3&&q[1]>27.4)&&p.length<400);
// lakes: Chad was far larger then than now
const LAKES=[{n:'Lake Chad',c:[14.35,13.45],p:[[13.2,13.3],[13.45,13.85],[13.9,14.25],[14.5,14.4],[15.05,14.05],[15.3,13.5],[15.1,13.0],[14.8,12.72],[14.4,12.62],[13.9,12.75],[13.5,12.95]]},{n:'Lake Débo',c:[-4.15,15.35],p:[[-4.32,15.2],[-4.26,15.46],[-4.05,15.52],[-3.95,15.3],[-4.1,15.16]]},{n:'Lake Faguibine',c:[-4.1,16.75],p:[[-4.6,16.6],[-4.1,16.86],[-3.68,16.88],[-3.72,16.7],[-4.2,16.62]]}];
// the names of rivers as the game writes them. "Wad" is the Maghrebi word for a river
const RNAME={'Oued Sebou':'Sibu','Oum Er Rbia':'Umm Rabi','Loukkos':'Lukkus','Wadi al-Abid':'Al-Abid','Tensift':'Tansift','Noun':'Noon','Ouergha':'Wargha','Inaouen':'Innawin','Chelif':'Shalif','Bou Regreg':'Bu Ragrag','Sénégal':'Senegal','Tajo':'Tagus','Tejo':'Tagus','Mouhoun':'Black Volta','Nakanbé':'White Volta','Júcar':'Júcar'};
const rivN=n=>{n=n.normalize('NFC');return RNAME[n]||n};
const XRIV=[{n:'Draa',p:[[-6.9,30.92],[-6.4,30.72],[-5.95,30.5],[-5.84,30.33],[-5.62,29.98],[-5.72,29.82],[-6.1,29.7],[-6.6,29.65],[-7.6,29.42],[-8.5,29.03],[-9.2,28.76],[-10.2,28.6],[-11.1,28.68]]},{n:'Za',p:[[-1.75,33.7],[-2.03,34.0],[-2.4,34.22],[-2.9,34.42],[-3.0,34.55],[-2.98,34.68]]},{n:'Guir',p:[[-3.1,32.35],[-3.35,31.9],[-2.95,31.3],[-2.73,31.0],[-2.29,30.45]]},{n:'Zousfana',p:[[-1.2,32.08],[-1.75,31.5],[-2.03,30.92],[-2.29,30.45]]},{n:'Sawra',p:[[-2.29,30.45],[-2.17,30.13],[-1.8,29.75],[-1.42,29.45],[-1.05,29.1],[-.7,28.6],[-.45,28.1]]}];
// rivers of the eastern Maghreb, drawn by hand from the map
// the rivers of northern Iberia, for the map of the Iberian Union
const RIVI=[{n:"Segre",p:[[1.284,42.05],[1.187,41.934],[0.901,41.9],[0.825,41.845],[0.789,41.76],[0.706,41.67],[0.6,41.58],[0.524,41.558],[0.312,41.373]]},{n:"Ebro",p:[[-1.53,42.05],[-1.411,41.996],[-1.211,41.845],[-1.152,41.832],[-1.138,41.808],[-1.062,41.797],[-0.955,41.736],[-0.905,41.701],[-0.905,41.674],[-0.839,41.661],[-0.727,41.585],[-0.567,41.531],[-0.531,41.489],[-0.489,41.475],[-0.494,41.448],[-0.461,41.443],[-0.403,41.322],[-0.274,41.32],[0.005,41.272],[0.015,41.316],[0.055,41.307],[0.128,41.347],[0.146,41.409],[0.229,41.414],[0.365,41.352],[0.377,41.321],[0.354,41.256],[0.493,41.263],[0.569,41.247],[0.582,41.186],[0.646,41.156],[0.657,41.077],[0.5,40.955],[0.528,40.88]]},{n:"Duero",p:[[-7.651,41.181],[-7.738,41.153],[-7.843,41.184],[-8.062,41.106],[-8.19,41.109],[-8.37,41.066],[-8.415,41.085],[-8.429,41.062],[-8.509,41.091],[-8.566,41.144],[-8.648,41.149]]},{n:"Duero",p:[[-2.945,41.975],[-2.926,41.952],[-2.837,41.938],[-2.791,41.904],[-2.596,41.882],[-2.591,41.866],[-2.508,41.846],[-2.481,41.819],[-2.443,41.824],[-2.446,41.715],[-2.412,41.709],[-2.351,41.654],[-2.371,41.633],[-2.351,41.626],[-2.357,41.605],[-2.453,41.582],[-2.512,41.507],[-2.545,41.493],[-2.711,41.517],[-2.783,41.51],[-2.831,41.54],[-2.91,41.499],[-2.97,41.498],[-3.001,41.506],[-3.015,41.54],[-3.091,41.523],[-3.245,41.605],[-3.33,41.599],[-3.508,41.657],[-3.543,41.646],[-3.687,41.688],[-3.91,41.715],[-4.033,41.626],[-4.29,41.665],[-4.485,41.644],[-4.672,41.588],[-4.82,41.588],[-4.889,41.535],[-5.073,41.51],[-5.271,41.437],[-5.414,41.542],[-5.539,41.52],[-5.562,41.542],[-5.741,41.531],[-5.789,41.52],[-5.83,41.483],[-5.86,41.519],[-5.897,41.458],[-6.011,41.475],[-6.174,41.596],[-6.28,41.497],[-6.322,41.411],[-6.38,41.398],[-6.38,41.378],[-6.496,41.295],[-6.647,41.268],[-6.756,41.159],[-6.765,41.109],[-6.819,41.054],[-6.987,41.053],[-7.076,41.087],[-7.099,41.124],[-7.093,41.149],[-7.126,41.164],[-7.113,41.192],[-7.17,41.158],[-7.326,41.158],[-7.418,41.216],[-7.55,41.183],[-7.639,41.181]]},{n:"Esla",p:[[-5.593,42.05],[-5.632,41.974],[-5.781,41.862],[-5.821,41.774],[-5.794,41.726],[-5.871,41.682],[-5.918,41.618],[-5.963,41.597],[-5.982,41.513],[-6.035,41.491]]},{n:"Cinca",p:[[0.189,42.05],[0.129,41.751],[0.214,41.625],[0.329,41.543],[0.348,41.503],[0.35,41.416]]},{n:"Pisuerga",p:[[-4.292,42.05],[-4.351,42.002],[-4.443,41.973],[-4.463,41.926],[-4.527,41.884],[-4.601,41.78],[-4.82,41.588]]},{n:"Jalón",p:[[-1.915,41.05],[-1.917,41.019],[-1.864,40.954],[-1.807,40.951],[-1.692,40.982],[-1.708,41.045],[-1.779,41.12],[-1.788,41.263],[-1.81,41.303],[-1.788,41.33],[-1.654,41.35]]}];
const RIVN=[{n:'Majarda',p:[[7.95,36.3],[8.43,36.46],[8.78,36.52],[9.2,36.6],[9.55,36.64],[9.72,36.7],[9.85,36.83],[10.02,36.97],[10.14,37.05]]},{n:'Saybus',p:[[7.3,36.2],[7.42,36.45],[7.7,36.47],[7.75,36.7],[7.78,36.86]]},{n:'Rummal',p:[[6.3,36.2],[6.6,36.34],[6.55,36.5],[6.25,36.6],[6.1,36.75],[6.08,36.87]]},{n:'Summam',p:[[3.75,36.25],[4.1,36.35],[4.5,36.44],[4.8,36.57],[5.05,36.7]]},{n:'Isar',p:[[3.3,36.3],[3.6,36.45],[3.68,36.65],[3.66,36.82]]}];
const flat=(s,n)=>{const o=[];for(let i=0;i<s.length;i+=n)o.push(s.slice(i,i+n));return o};
class BigMap extends HexMap{
 lands(){const d=this.d;if(d.g3)return LAND3.filter(p=>!(d.noib&&IBP3.includes(p))&&!(d.noisl&&ISL3.includes(p)));return LAND2.filter(p=>!(d.noib&&IBP2.includes(p))&&!(d.noisl&&ISL2.includes(p)))}
 path2(ps){const g=new Path2D();for(const p of ps){for(let i=0;i<p.length;i++){const x=this.px(p[i][0]),y=this.py(p[i][1]);i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}return g}
 landPath(g,s){const P=this.lp||(this.lp=this.path2(this.lands()));g.beginPath();return P}
 hid(lo,la){for(const h of this.d.hide||[])if(inPoly(h,lo,la))return true;return false}
 gen(){const s=.2,c=document.createElement('canvas');c.width=Math.ceil(this.pw*s);c.height=Math.ceil(this.ph*s);const g=c.getContext('2d',{willReadFrequently:true});this.lp=this.path2(this.lands());this.kp=this.path2(LAKES.map(l=>l.p));if(this.d.noib)this.ip=this.path2(this.d.g3?IBP3:IBP2);if(this.d.hide)this.hp=this.d.hide.map(h=>this.path2([h]));g.setTransform(s,0,0,s,0,0);g.fillStyle='#fff';g.fill(this.lp);g.globalCompositeOperation='destination-out';g.fill(this.kp);
  const m=g.getImageData(0,0,c.width,c.height).data,cw=c.width,ch=c.height,L=(x,y)=>{x=x*s|0;y=y*s|0;if(x<0)x=0;if(y<0)y=0;if(x>=cw)x=cw-1;if(y>=ch)y=ch-1;return m[(y*cw+x)*4+3]>127};
  const near=(i)=>{const x=this.cx(i),y=this.cy(i);let n=L(x,y)?1:0;for(let a=0;a<6;a++){const t=a*TAU/6;if(L(x+Math.cos(t)*HS*.6,y+Math.sin(t)*HS*.6))n++}return n};
  const tw=this.d.g3?CONQ5:CONQ5.filter(c=>!c.naf),inh=new Uint8Array(this.N);for(const c of tw){const R=.42;const x0=this.px(c.lon-R),x1=this.px(c.lon+R),y0=this.py(c.lat+R*.85),y1=this.py(c.lat-R*.85);if(x1<0||y1<0||x0>this.pw||y0>this.ph)continue;for(let r=Math.max(0,y0/RH|0);r<=Math.min(this.H-1,y1/RH|0);r++)for(let q=Math.max(0,x0/HW|0);q<=Math.min(this.W-1,x1/HW|0);q++)inh[r*this.W+q]=1}
  this.off=new Uint8Array(this.N);
  for(let i=0;i<this.N;i++){if(near(i)<4)continue;const lo=this.lon(this.cx(i)),la=this.lat(this.cy(i));if(this.d.hide&&this.hid(lo,la)){this.off[i]=2;this.riv[i]=2;continue}
   const e=elevB(lo,la),D=dry(lo,la);let R=0;const q=.07;for(let a=0;a<6;a++){const t=a*TAU/6;R+=Math.abs(relB(lo+Math.cos(t)*q,la+Math.sin(t)*q*.8)-relB(lo-Math.cos(t+.6)*q*.5,la-Math.sin(t+.6)*q*.5))}R/=6;
   const nz=fbm(lo*7+3,la*7+5),nf=fbm(lo*4.4+40,la*4.4+11);R*=.75+nf*.5;let t=T.PLAIN;const sah=D>1.0;
   if(la<19.5){// the Sudan and the edge of the desert
    if(e>950||R>17)t=e>1250?T.MOUNT:T.HILL;else if(R>8&&la<15&&nf>.45)t=T.HILL;else if(la>17.6-(lo>8&&lo<9.6?.6:0))t=T.DESERT;else if(la>14.9)t=T.STEPPE;else if(la>12.6)t=nf>.56?T.STEPPE:nf<.4?T.FARM:T.PLAIN;else t=nf>.55?T.FOREST:nf<.42?T.FARM:T.PLAIN;
    if(t===T.DESERT&&!inh[i])t=T.WASTE}
   else{
   if(e>2050&&R>6)t=T.PEAK;else if((e>1300&&R>11)||(e>800&&R>20)||e>2050)t=T.MOUNT;else if((e>550&&R>8)||(R>14)||(e>1000&&nf>.55&&!sah))t=T.HILL;
   else if(sah)t=D>1.7&&!inh[i]?T.WASTE:T.DESERT;else if(D>.1||(lo>-3&&la<35&&e>600)||(lo>-3&&la>36.8&&nz>.5))t=T.STEPPE;
   else{const wet=(la>33.6&&lo<-5.8&&lo>-6.6&&la<34.75&&e<60);if(wet&&nf>.62)t=T.MARSH;else if(nf>.6&&(la>33||nz>.5)&&e>60)t=T.FOREST;else if(nf<.44&&e<700)t=T.FARM}
   if(t===T.HILL&&nf>.6&&D<-.6)t=T.FOREST;if(sah&&t===T.HILL&&D>2.4&&!inh[i])t=T.WASTE}
   this.ter[i]=t}
  // rivers
  this.chains=[];const N2=new Set(['Niger','Sénégal','Bani'].map(s=>s.normalize('NFC')));this.rvs=(this.d.sud===1?RIV2:RIV.filter(r=>!N2.has(r.n.normalize('NFC'))&&r.n!=='?'&&r.n!=='Draa').concat(XRIV,(this.d.rivers||[]).filter(r=>r.n!=='Draa'),this.d.sud?RIV2:[],this.d.g3?RIVN:[],this.d.g3>1?RIV3:[],this.d.nor?RIVI:[]));
  const MJ=new Set([...MAJOR,'Chari','Gambia','Nile','Nile of Rosetta','Nile of Damietta'].map(s=>s.normalize('NFC')));
  for(const r of this.rvs){const big=MJ.has(r.n.normalize('NFC')),ch=[];for(let k=1;k<r.p.length;k++){const a=r.p[k-1],b=r.p[k];if(Math.max(a[0],b[0])<this.lo0-.5||Math.min(a[0],b[0])>this.lo1+.5||Math.max(a[1],b[1])<this.la1-.5||Math.min(a[1],b[1])>this.la0+.5)continue;const x0=this.px(a[0]),y0=this.py(a[1]),x1=this.px(b[0]),y1=this.py(b[1]),n=Math.ceil(Math.hypot(x1-x0,y1-y0)/9)||1;for(let j=0;j<=n;j++){const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n;if(x<0||y<0||x>this.pw||y>this.ph)continue;const h=this.at(x,y);if(h<0||!this.ter[h]||ch[ch.length-1]===h)continue;if(!ch.includes(h))ch.push(h);if(big)this.riv[h]=2;else if(!this.riv[h])this.riv[h]=1;const t=this.ter[h],la=this.lat(y);if(t===T.DESERT||t===T.WASTE||(t===T.STEPPE&&la>19&&(h*7)%3))this.ter[h]=la<18||inh[h]||(h*7)%3?T.OASIS:T.DESERT;else if(t===T.STEPPE)this.ter[h]=T.FARM;else if(big&&(t===T.MOUNT||t===T.PEAK))this.ter[h]=T.HILL;else if(t===T.PEAK)this.ter[h]=T.MOUNT}}
   if(ch.length>4)this.chains.push({n:r.n,h:ch,big,p:r.p})}
  if(this.d.noib)for(let i=0;i<this.N;i++){if(this.ter[i])continue;const la=this.lat(this.cy(i));if(la>35.9&&(this.d.g3?IBP3:IBP2).some(p=>inPoly(p,this.lon(this.cx(i)),la))){this.off[i]=1;this.riv[i]=2}}
  this.bridges=[];this.setCoast();this.layRoads();
  for(const c of this.chains){if(!c.big)continue;let k=8;for(const h of c.h){k++;if(this.riv[h]===3)k=0;if(k>=17&&this.riv[h]===2&&this.bridgeOk(h)){this.riv[h]=3;this.bridges.push({i:h,n:''});k=0}}}
  this.setCoast()}
 place(lo,la,o={}){const x=Math.min(this.pw-HS,Math.max(HS,this.px(lo))),y=Math.min(this.ph-HS,Math.max(HS,this.py(la)));let b=-1,bd=1e12;const W=this.W,q0=x/HW|0,r0=y/RH|0;
  for(let rad=6;;rad*=3){for(let r=Math.max(0,r0-rad);r<=Math.min(this.H-1,r0+rad);r++)for(let q=Math.max(0,q0-rad);q<=Math.min(W-1,q0+rad);q++){const i=r*W+q;const d=(this.cx(i)-x)**2+(this.cy(i)-y)**2;if(d>=bd)continue;if(o.sea?this.ter[i]!==0||this.off[i]:this.ter[i]===0)continue;if(o.port&&!this.coast[i])continue;if(this.riv[i]===2&&!o.sea)continue;if(o.no&&o.no(i))continue;bd=d;b=i}
   if(b>=0&&Math.sqrt(bd)<=rad*RH||rad>Math.max(W,this.H))return b}}
 // roads are part of the ground here: they lead over the passes and through the empty desert, and they carry the crossings
 layRoads(){const m=this,road=this.road=new Uint8Array(this.N),out=[],D=new Float64Array(m.N),P=new Int32Array(m.N),st=new Int32Array(m.N);let run=0;
  const inb=p=>p[0]>m.lo0&&p[0]<m.lo1&&p[1]<m.la0&&p[1]>m.la1&&!(m.d.hide&&m.hid(p[0],p[1]));
  const net=ROADS.map(r=>r).concat(typeof ROADS2==='undefined'?[]:m.d.g3?ROADS2:ROADS2.filter(r=>!r.naf));
  const hop=(a,b)=>{run++;const B=[[a]];st[a]=run;D[a]=0;P[a]=-1;const lim=m.dist(a,b)*14+60;for(let k=0;k<B.length&&k<lim;k++){const L=B[k];if(!L)continue;B[k]=null;for(const i of L){if((D[i]*2|0)!==k)continue;if(i===b){const o=[];for(let z=b;z>=0;z=P[z])o.push(z);return o.reverse()}for(const n of m.nb[i]){const t=m.ter[n];if(!t||m.off[n])continue;let c=road[n]&&road[i]?.45:t===T.PEAK?9:t===T.MOUNT?4:t===T.HILL?2:t===T.MARSH?3:t===T.FOREST?1.6:1.1;if(m.riv[n]===2)c+=7;else if(m.riv[n]===3)c=1;c+=((n*2654435761>>>0)%97)/160;const d=D[i]+c;if(st[n]!==run||d<D[n]){st[n]=run;D[n]=d;P[n]=i;const z=d*2|0;(B[z]=B[z]||[]).push(n)}}}}return null};
  for(const r of net)for(let j=1;j<r.length;j++){let a=r[j-1],b=r[j];const ia=inb(a),ib=inb(b);if(!ia&&!ib)continue;
   // a road that leaves the map is cut at its edge
   if(!ia||!ib){let u=ia?a:b,v=ia?b:a,lo=0,hi=1;for(let k=0;k<20;k++){const t=(lo+hi)/2;inb([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t])?lo=t:hi=t}lo=Math.max(0,lo-.02);const e=[u[0]+(v[0]-u[0])*lo,u[1]+(v[1]-u[1])*lo];if(ia)b=e;else a=e}
   const ha=m.place(a[0],a[1]),hb=m.place(b[0],b[1]);if(ha<0||hb<0||ha===hb)continue;const q=hop(ha,hb);if(!q)continue;
   for(const h of q)if(m.riv[h]===2){m.riv[h]=3;m.bridges.push({i:h,n:''})}
   let seg=[q[0]];for(let k=1;k<q.length;k++){if(road[q[k]]&&road[q[k-1]]){if(seg.length>1)out.push(seg);seg=[q[k]]}else seg.push(q[k])}if(seg.length>1)out.push(seg);
   for(const h of q){road[h]=1;if(m.ter[h]===T.PEAK)m.ter[h]=T.MOUNT}}
  this.rds=out;this.rd=new Set(out.flat())}
 paint(){this.tiles=new Map();this.lod=[1,.5,.25];const z=this.oz=Math.min(.16,Math.sqrt(2.6e6/(this.pw*this.ph)));this.img=this.tile(0,0,this.pw,this.ph,z);return this.img}
 // tiles: the closest level of detail that is sharp enough, a few painted per frame, the overview underneath meanwhile
 drawView(g,vx,vy,vw,vh,z){g.drawImage(this.img,vx*this.oz,vy*this.oz,vw*this.oz,vh*this.oz,vx,vy,vw,vh);if(z<this.oz*1.5)return false;const s=z>.62?1:z>.3?.5:.25,S=640/s;g.save();g.beginPath();g.rect(0,0,this.pw,this.ph);g.clip();let miss=null,md=1e18;const cx=vx+vw/2,cy=vy+vh/2;for(let r=vy/S|0;r<=(vy+vh)/S;r++)for(let c=vx/S|0;c<=(vx+vw)/S;c++){const k=s+':'+r+':'+c,t=this.tiles.get(k);if(t){this.tiles.delete(k);this.tiles.set(k,t);g.drawImage(t,c*S,r*S,S+.6/z,S+.6/z)}else{const d=((c+.5)*S-cx)**2+((r+.5)*S-cy)**2;if(d<md){md=d;miss=[k,c*S,r*S,S,s]}}}
  g.restore();if(miss){this.tiles.set(miss[0],this.tile(miss[1],miss[2],miss[3],miss[3],miss[4]));const cap=Math.max(24,Math.ceil((vw/S+2)*(vh/S+2)*1.4));while(this.tiles.size>cap)this.tiles.delete(this.tiles.keys().next().value);return true}return false}
 tile(X,Y,TW,THt,sc){const pw=Math.ceil(TW*sc),ph=Math.ceil(THt*sc),hs=sc>=.25?.5:1,w=Math.ceil(pw*hs),h=Math.ceil(ph*hs),s=sc*hs;const cn=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};
  const mc=cn(w,h),mg=mc.getContext('2d',{willReadFrequently:true}),at=(g,z)=>g.setTransform(z,0,0,z,-X*z,-Y*z);at(mg,s);mg.fillStyle='#fff';mg.fill(this.lp);mg.globalCompositeOperation='destination-out';mg.fill(this.kp);const m=mg.getImageData(0,0,w,h).data;
  let hm=null;if(this.ip||this.hp){const c=cn(w,h),g=c.getContext('2d',{willReadFrequently:true});at(g,s);g.fillStyle='#fff';for(const h of this.hp||[])g.fill(h);if(this.ip)g.fill(this.ip);hm=g.getImageData(0,0,w,h).data;if(this.ip){const c2=cn(w,h),q=c2.getContext('2d',{willReadFrequently:true});at(q,s);q.fill(this.ip);const d=q.getImageData(0,0,w,h).data;for(let i=3;i<m.length;i+=4)if(d[i]>m[i])m[i]=d[i]}}
  // a soft glow along the coast
  const G=1/44,M0=4,uw=Math.ceil(TW*G)+M0*2+2,uh=Math.ceil(THt*G)+M0*2+2,u0=cn(uw,uh),u1=cn(uw,uh),a0=u0.getContext('2d'),a1=u1.getContext('2d');a0.setTransform(G,0,0,G,(M0/G-X)*G,(M0/G-Y)*G);a0.fill(this.lp);a0.globalCompositeOperation='destination-out';a0.fill(this.kp);a1.globalAlpha=.2;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])a1.drawImage(u0,a,b);const gl=a1.getImageData(0,0,uw,uh).data,ga=new Uint8Array(uw*uh);for(let i=0;i<ga.length;i++)ga[i]=gl[i*4+3];
  const c=cn(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),o=im.data,lons=new Float64Array(w);for(let x=0;x<w;x++)lons[x]=this.lon(X+x/s);
  for(let y=0,k=0;y<h;y++){const wy=Y+y/s,la=this.lat(wy),ny=wy*.5;for(let x=0;x<w;x++,k+=4){const lo=lons[x],nx=(X+x/s)*.5,a=m[k+3]/255,f=NZ[((y*7&255)<<8)|(x*13&255)]*8-4,hd=hm&&hm[k+3]>127;let r=0,Gr=0,b=0;
    if(a<1){const q=bil(ga,uw,uh,x/s*G+M0-.5,y/s*G+M0-.5)/255,wv=(noise(nx/26,ny/11)-.5)*7;r=24+q*95+wv;Gr=74+q*100+wv;b=120+q*72+wv}
    if(a>0){let sh=relB(lo,la),R0,G0,B0;const n=noise(nx/9,ny/9)-.5+(noise(nx/34,ny/34)-.5);
     if(hd){sh=sh>0?sh*.5:Math.max(-50,sh*.6);const v=132+sh*.55+n*20+f;R0=v+3;G0=v+1;B0=v-5}
     else{const e=elevB(lo,la),D=dry(lo,la)+(noise(nx/18,ny/18)-.5)*.5;let v=D<-1.2?0:D>.9?1:(D+1.2)/2.1;if(la<18.8){const t=1-(18.8-la)*.2+(noise(nx/22,ny/22)-.5)*.2;v=t<.08?.08:t>1?1:t}R0=138+v*92;G0=158+v*36;B0=88+v*50;const el=Math.min(1,Math.max(0,(e-350)/1700));R0+=(158-R0)*el*.75;G0+=(124-G0)*el*.75;B0+=(84-B0)*el*.75;sh=sh>0?sh*.62:Math.max(-62,sh*.78);const L=1+sh/105+n*.09;R0*=L;G0*=L;B0*=L;if(e>2000&&sh>-14&&la>30){const z=Math.min(1,(e-2000)/500)*.8;R0+=(245-R0)*z;G0+=(246-G0)*z;B0+=(250-B0)*z}R0+=f;G0+=f;B0+=f}
     if(a<1){r=r*(1-a)+R0*a;Gr=Gr*(1-a)+G0*a;b=b*(1-a)+B0*a}else{r=R0;Gr=G0;b=B0}}
    o[k]=r;o[k+1]=Gr;o[k+2]=b;o[k+3]=255}}
  g.putImageData(im,0,0);const F=cn(pw,ph),q=F.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,pw,ph);at(q,sc);
  const lw=Math.max(1,.45/sc);q.lineCap=q.lineJoin='round';q.save();q.clip(this.lp);
  for(const pass of[0,1])for(const c of this.chains){if(c.big)continue;const P=c.h;q.beginPath();let pr=null;for(const p of c.p){const x=this.px(p[0]),y=this.py(p[1]);if(!pr)q.moveTo(x,y);else q.quadraticCurveTo(pr[0],pr[1],(pr[0]+x)/2,(pr[1]+y)/2);pr=[x,y]}q.strokeStyle=pass?'#5f9db5':'rgba(40,60,50,.4)';q.lineWidth=(pass?4:7)*lw;q.stroke()}
  const line=(H,j1)=>{const P=H.map(h=>[this.cx(h)+((h*13)%9-4),this.cy(h)+((h*7)%9-4)]);q.beginPath();q.moveTo(P[0][0],P[0][1]);for(let j=1;j<P.length-1;j++)q.quadraticCurveTo(P[j][0],P[j][1],(P[j][0]+P[j+1][0])/2,(P[j][1]+P[j+1][1])/2);q.lineTo(P[P.length-1][0],P[P.length-1][1])};
  for(const[w,col]of[[21,'rgba(48,44,26,.8)'],[14,'#3f7f9e'],[7,'#5a9ab6']])for(const c of this.chains)if(c.big){line(c.h);q.strokeStyle=col;q.lineWidth=w*(sc<.25?1.4:1);q.stroke()}
  // roads are drawn at every distance: as a thin line from far off, as a track up close. In the sand they are darker, or nobody would see them
  const far=sc<.25,rk=far?.15/sc:sc<.4?1.7:sc<.7?1.25:1;q.setLineDash([]);
  for(const r of this.rds){if(r.sd==null){let n=0;for(const h of r)if(this.ter[h]===T.WASTE||this.ter[h]===T.DESERT||this.ter[h]===T.STEPPE)n++;r.sd=n*2>r.length?1:0}}
  for(const[w,a,b]of far?[[9,'rgba(74,44,18,.78)','rgba(74,44,18,.78)']]:[[9,'rgba(62,44,20,.5)','rgba(84,48,18,.72)'],[6.2,'#cfae72','#c08a4e'],[3.2,'#dcc08a','#e6c38a']])for(const r of this.rds){line(r);q.strokeStyle=r.sd?b:a;q.lineWidth=w*rk;q.stroke()}
  q.restore();
  q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=7*lw;q.stroke(this.lp);q.strokeStyle='rgba(38,34,24,.8)';q.lineWidth=1.6*lw;q.stroke(this.lp);q.stroke(this.kp);
  if(this.hp||this.ip){q.strokeStyle='rgba(70,68,62,.75)';q.lineWidth=2.5*lw;if(this.ip)q.stroke(this.ip);if(this.hp){q.save();q.clip(this.lp);for(const h of this.hp)q.stroke(h);q.restore()}}
  const r0=Math.max(0,((Y-60)/RH|0)),r1=Math.min(this.H-1,((Y+THt+60)/RH|0)),c0=Math.max(0,((X-60)/HW|0)),c1=Math.min(this.W-1,((X+TW+60)/HW|0)),low=sc<.4;
  if(sc>=.25)for(const b of this.bridges){const x=this.cx(b.i),y=this.cy(b.i);if(x>X-40&&y>Y-40&&x<X+TW+40&&y<Y+THt+40)this.drawBridge(q,b)}
  for(let r=r0;r<=r1;r++)for(let cc=c0;cc<=c1;cc++){const i=r*this.W+cc,t=this.ter[i];if(!t||t===T.URBAN||this.riv[i]>1)continue;const x=this.cx(i),y=this.cy(i);let sd=i*9301+49297;const rn=()=>(sd=(sd*233+1217)%65521)/65521;
   if(t===T.MOUNT||t===T.HILL||t===T.PEAK){const mt=t!==T.HILL,pk=t===T.PEAK;if(!mt&&rn()<.72||mt&&!pk&&rn()<.3||sc<.25&&rn()<(pk?.88:.96))continue;const z=pk?64+rn()*46:(mt?58:42)+rn()*18;q.globalAlpha=pk?1:mt?.85:.65;q.drawImage(rock((i*7+(i/this.W|0)*3)%7,pk?2:mt?1:0),x-z/2+(rn()-.5)*16,y-z*.6+(rn()-.5)*20,z,z);q.globalAlpha=1}
   else if(sc<.25)continue;
   else if(t===T.FOREST){for(let k=0;k<(low?3:6);k++){const a=x+(rn()-.5)*30,b=y+(rn()-.5)*26+4,z=(low?6:4)+rn()*2.5;if(!low){q.fillStyle='rgba(20,30,10,.3)';q.beginPath();q.ellipse(a+2,b+1,z,z*.45,0,0,TAU);q.fill()}q.fillStyle='#3c5a2c';q.beginPath();q.arc(a,b-z*.8,z,0,TAU);q.fill();q.fillStyle='#5a7d3d';q.beginPath();q.arc(a-z*.25,b-z*1.1,z*.6,0,TAU);q.fill()}}
   else if(t===T.OASIS){for(let k=0;k<(low?2:3);k++){const a=x+(rn()-.5)*28,b=y+(rn()-.5)*20+8,z=9+rn()*4;q.strokeStyle='#6a4a2a';q.lineWidth=1.5;q.beginPath();q.moveTo(a,b);q.lineTo(a+2,b-z);q.stroke();q.strokeStyle='#4c7a36';q.lineWidth=1.8;q.beginPath();for(let j=0;j<6;j++){const w=j*TAU/6+.3;q.moveTo(a+2,b-z);q.quadraticCurveTo(a+2+Math.cos(w)*4,b-z-3+Math.sin(w)*2,a+2+Math.cos(w)*7,b-z+2+Math.sin(w)*3)}q.stroke()}}
   else if(low)continue;
   else if(t===T.DESERT||t===T.WASTE){if(rn()<(t===T.WASTE?.6:.35)){q.strokeStyle=t===T.WASTE?'rgba(140,90,40,.4)':'rgba(150,105,55,.32)';q.lineWidth=1.3;const w=t===T.WASTE?15:9;for(let k=0;k<2;k++){const a=x+(rn()-.5)*18,b=y+(rn()-.5)*20;q.beginPath();q.moveTo(a-w,b+2);q.quadraticCurveTo(a-2,b-(t===T.WASTE?8:5),a+w,b+1);q.stroke()}}}
   else if(t===T.FARM){q.save();q.translate(x,y);q.rotate((rn()-.5)*1.2);q.strokeStyle='rgba(110,120,40,.38)';q.lineWidth=1.2;q.beginPath();for(let k=-2;k<=2;k++){q.moveTo(-12,k*4.5);q.lineTo(12,k*4.5)}q.stroke();q.restore()}
   else if(t===T.MARSH){q.strokeStyle='rgba(50,105,110,.7)';q.lineWidth=1.4;for(let k=0;k<5;k++){const a=x+(rn()-.5)*30,b=y+(rn()-.5)*28;q.beginPath();q.moveTo(a-4,b);q.lineTo(a+4,b);q.moveTo(a-1,b);q.lineTo(a-2,b-5);q.stroke()}}}
  if(sc>=.5){q.strokeStyle='rgba(35,28,12,.13)';q.lineWidth=1;q.beginPath();for(let r=r0;r<=r1;r++)for(let cc=c0;cc<=c1;cc++){const i=r*this.W+cc;if(this.ter[i])hexPath(q,this.cx(i),this.cy(i))}q.stroke();q.strokeStyle='rgba(255,255,255,.05)';q.beginPath();for(let r=r0;r<=r1;r++)for(let cc=c0;cc<=c1;cc++){const i=r*this.W+cc;if(!this.ter[i]&&!this.off[i])hexPath(q,this.cx(i),this.cy(i))}q.stroke()}
  return F}
}
// ---- which map belongs to whom, and when ----
// 1472 and 1510 end in the east with the kingdom of Tlemcen. In 1541 the whole Regency of Algiers is on the map from the start.
// One scale from the strait to the Niger: a degree of latitude is equally long everywhere on a map, and a degree of longitude is drawn at its true width in the middle of it.
// step = degrees of longitude per hex. mz = how much finer the hexes are than on the first large maps, so that marches, sight and borders keep their length in miles
const LOWR=WORLD.rivers,CUTE=1.95,EASTI=[[1.95,38],[2.2,36.2],[1.85,35.2],[2.05,33.5],[1.95,20],[30,20],[30,38]],EASTH=[[CUTE,45],[CUTE+.25,36.2],[CUTE-.1,35.2],[CUTE+.1,33.5],[CUTE,20],[30,20],[30,45]],NOUNH=NOUN.concat([[60,29.12],[60,0],[-13.9,0],[-13.9,27.2],[-13.2,28.0],[-11.6,28.85],[-10.6,29.2]]),
 // 1591: the lands of the Regency of Algiers, from the lower Moulouya to the empty desert behind Tuat, and Fezzan
 ALGH=[[-2.2,45],[-2.2,35.4],[-2.02,34.95],[-1.62,34.35],[-1.42,33.4],[-.72,32.75],[-.62,31.6],[.95,30.5],[1.35,29.2],[1.3,27.1],[2.6,25.2],[30,25.2],[30,45]];
 // what lies beyond the sea and belongs to others stays gray: Andalusia above the coast, Sicily and Malta, and on the Ottoman map the lands of Spain in Italy and of Venice
 const ANDH=[[-8,45],[-8,37.16],[.5,37.16],[.5,45]],SICH=[[11.7,45],[11.7,36.5],[18.3,36.5],[18.3,45]],MALH=[[13.9,36.2],[14.8,36.2],[14.8,35.7],[13.9,35.7]],ITAH=[[.9,45],[.9,38.2],[11.5,38.2],[11.5,36.5],[15.8,36.5],[15.8,37.7],[18.8,39.5],[18.95,40.5],[18.4,41.1],[18.4,45]],CORF=[[19.5,39.9],[19.93,39.83],[20.13,39.42],[20.05,39.25],[19.4,39.5]],ZANT=[[20.25,38.55],[20.8,38.55],[21.02,37.95],[21.02,37.6],[20.4,37.6]],CRET=[[23.3,35.75],[26.45,35.75],[26.45,34.7],[23.3,34.7]],CYTH=[[22.85,36.42],[23.13,36.42],[23.13,36.05],[22.85,36.05]];
const CORS=[[8.3,43],[9.75,43],[9.75,41.33],[8.3,41.33]],ITAT=[[10,43],[10,41.5],[11.6,41.5],[11.6,43]];
const ALGV=[[-12,45],[-12,36.8],[-7.38,36.8],[-7.38,45]];
const BW={
 // Andalusia is on the map from Huelva to Almería, for raids by sea. Portugal stays gray
 m:{box:[-11.6,3.75,37.16,28.55],step:.038,mid:33,mz:2.2,noisl:1,and:1,hide:[ALGV],rivers:LOWR},
 i:{box:[-18.1,3.75,41.1,27.6],step:.055,mid:35,mz:2.2,rivers:LOWR},
 // the same with Menorca. Africa east of the lands of Algiers stays gray. iw is an earlier, wider map with Sardinia, kept for games begun on it
 iv:{box:[-18.1,4.75,41.1,27.6],step:.055,mid:35,mz:2.2,rivers:LOWR},
 iw:{box:[-18.1,9.95,41.1,27.6],step:.055,mid:35,mz:2.2,rivers:LOWR},
 m4:{box:[-17.6,17.9,37.16,8.45],step:.056,mid:25,mz:3,noisl:1,and:1,rivers:LOWR,sud:2,hide:[ALGH,ALGV]},
 // 1591 with the three Ottoman provinces of the Maghreb on the map, and the map of whoever plays the empire itself
 n4:{box:[-17.6,17.9,37.5,8.45],step:.056,mid:25,mz:3,noisl:1,and:1,rivers:LOWR,sud:2,g3:1,hide:[ALGV,ANDH,SICH,MALH]},
 o4:{box:[-11.6,33.7,41.5,23.6],step:.058,mid:33,mz:2.6,noisl:1,noib:1,rivers:LOWR,g3:2,hide:[ITAH,MALH,CORF,ZANT,CRET,CYTH]},
 // the Iberian Union in 1591: the whole peninsula up to the Duero and the Ebro, the islands, Sardinia, and Africa as far as Tunis
 i4:{box:[-18.15,11.45,41.93,27.3],step:.058,mid:35,mz:2.2,rivers:LOWR,g3:1,nor:1,hide:[CORS,ITAT]},
 s:{box:[-17.7,17.9,24.9,8.45],step:.067,mid:16,mz:2.3,sud:1,rivers:[]}};
for(const k in BW)Object.assign(BW[k],{world:1,big:1});
const SUDF=new Set(['SON','MAL','KAN','AGA','HAU','KAT','ZAZ','GOB','ZAM','KEB','MOS','YAT','JOL','FUT','MAS','WAG','TUR','WAL','BUL','KWA','FAD','GUR','BOR','YAU','DEN','TUA2']);
// how far inland each hex of Andalusia lies. Landing parties stay within two hexes of the beach
const andDeep=m=>{if(m._ad)return m._ad;const A=m._ad=new Int8Array(m.N);if(!m.d.and)return A;let L=[];for(let i=0;i<m.N;i++){if(!m.ter[i])continue;const la=m.lat(m.cy(i)),lo=m.lon(m.cx(i));if(la>35.97&&lo>-7.6&&lo<-1.5){A[i]=99;if(m.nb[i].some(n=>!m.ter[n]))L.push(i)}}let d=1;while(L.length){const N=[];for(const i of L)if(A[i]===99){A[i]=d;for(const n of m.nb[i])if(A[n]===99)N.push(n)}L=N;d=Math.min(90,d+1)}return A};
const isSud=f=>SUDF.has(f),mapKind=(f,k)=>isSud(f)?'s':k===4?f==='OSM'?'o4':isIb(f)?'i4':'m4':isIb(f)?'i':'m';
const EASTW=[[3.75,38.2],[3.75,20],[30,20],[30,38.2]];
const worldBig=(f,k,east,old,noisl,wide)=>{let w=mapKind(f,k);if(w==='m4'&&!old)w='n4';if(w==='i'&&!noisl)w=wide?'iw':'iv';if(east===undefined)east=k===2&&w!=='s'?1:0;const d={...BW[w],kind:w==='n4'?'m4':w==='iw'||w==='iv'?'i':w};if(k<4&&w!=='s')d.hide=[NOUNH].concat(k<3&&!east?[w[0]==='i'?EASTI:EASTH]:[],w==='iw'||w==='iv'?[EASTW]:[],w==='m'?[ALGV]:[]);return d};
// can a realm be played from this start?
const inStart5=(f,k)=>{if(isSud(f)&&k<4||f==='OTT'&&k<2||f==='OSM'&&k<4||f==='THA'||f==='REB'||f==='PIR')return false;const w=mapKind(f,k),d=worldBig(f,k);return CONQ5.some(c=>!c.grp&&lv5(c,k)&&own5(c,k)===f&&onMap(c,w,k)&&!(d.hide||[]).some(h=>inPoly(h,c.lon,c.lat)))};
