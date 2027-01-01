// ---------- Projection, hex grid and terrain painting ----------
const SQ3=Math.sqrt(3),HS=24,HW=SQ3*HS,RH=HS*1.5,TAU=Math.PI*2;
function dec(a){const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1000,y/1000])}return o}
const LAND=GEO.land.map(dec), RIV=GEO.riv.map(r=>({n:r[0],p:dec(r[1])}));
let RELIEF=null; // Uint8 luminance
function loadRelief(){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=GEO.rw;c.height=GEO.rh;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,GEO.rw,GEO.rh).data;RELIEF=new Uint8Array(GEO.rw*GEO.rh);for(let i=0;i<RELIEF.length;i++)RELIEF[i]=d[i*4];res()};im.onerror=()=>{RELIEF=new Uint8Array(GEO.rw*GEO.rh).fill(128);res()};im.src=GEO.relief})}
function bil(a,w,h,x,y){x=x<0?0:x>w-1.001?w-1.001:x;y=y<0?0:y>h-1.001?h-1.001:y;const i=x|0,j=y|0,u=x-i,v=y-j,k=j*w+i;return(a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+w]*(1-u)+a[k+w+1]*u)*v}
const elevAt=(lo,la)=>bil(GEO.elev,GEO.ew,GEO.eh,(lo-GEO.elon)*3,(GEO.elat-la)*3)*12;
const relAt=(lo,la)=>bil(RELIEF,GEO.rw,GEO.rh,(lo+18.5)*30,(41-la)*30)-128;
const NZ=(()=>{const a=new Float32Array(65536);let s=1234567;for(let i=0;i<65536;i++){s=(s*1103515245+12345)&0x7fffffff;a[i]=s/0x7fffffff}return a})();
function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=(a,b)=>NZ[((b&255)<<8)|(a&255)];return(p(i,j)*(1-u)+p(i+1,j)*u)*(1-v)+(p(i,j+1)*(1-u)+p(i+1,j+1)*u)*v}
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+9,y*2.1+3)*.3+noise(x*4.3+1,y*4.3+7)*.15;
// distance (deg, +south/dry) from the northern desert edge
const DRY=[[-19,27.2],[-12,28.2],[-10,28.9],[-8,30.1],[-6.4,31.2],[-4.6,32.0],[-2.5,33.2],[0,34.0],[5,34.9],[8,34.7],[10,34.1],[11,33.5],[13,32.5],[15.5,32.0],[17,30.9],[20,31.8],[22,32.2],[24,31.4],[29,30.8],[31,31.0],[34,31.2]];
function dry(lo,la){let i=0;while(i<DRY.length-2&&DRY[i+1][0]<lo)i++;const a=DRY[i],b=DRY[i+1],t=(lo-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t-la}
class HexMap{
 constructor(d){this.d=d;const mid=d.mid||(d.world?33:(d.box[2]+d.box[3])/2);[this.lo0,this.lo1,this.la0,this.la1]=d.box;
  this.k=HW/d.step;this.kl=this.k/Math.cos(mid*Math.PI/180);this.sah=d.world&&!d.big?27.4:-99;
  if(d.sx){this.wx=warp(d.sx,this.lo1,1);this.wy=warp(d.sy,this.la1,-1)}
  this.W=Math.ceil(d.big?this.px(this.lo1)/HW:(this.lo1-this.lo0)/d.step);this.H=Math.ceil(this.py(this.la1)/RH);this.N=this.W*this.H;
  this.pw=Math.ceil((this.W+.5)*HW);this.ph=Math.ceil(this.H*RH+HS*.5);
  this.ter=new Uint8Array(this.N);this.riv=new Uint8Array(this.N);this.coast=new Uint8Array(this.N);
  this.nb=[];for(let i=0;i<this.N;i++)this.nb.push(this.calcNb(i));
  this.gen()}
 px(lo){if(this.wx)return this.wx.f(lo)*this.k;return(lo-this.lo0)*this.k}
 py(la){if(this.wy)return this.wy.f(la)*this.kl;return la>=this.sah?(this.la0-la)*this.kl:(this.la0-this.sah)*this.kl+(this.sah-la)*this.kl*.28}
 lon(x){if(this.wx)return this.wx.g(x/this.k);return this.lo0+x/this.k}
 lat(y){if(this.wy)return this.wy.g(y/this.kl);const y0=(this.la0-this.sah)*this.kl;return y<=y0?this.la0-y/this.kl:this.sah-(y-y0)/(this.kl*.28)}
 cx(i){return(i%this.W+.5*((i/this.W|0)&1)+.5)*HW} cy(i){return(i/this.W|0)*RH+HS}
 calcNb(i){const c=i%this.W,r=i/this.W|0,o=[],e=r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]];for(const[a,b]of e){const x=c+a,y=r+b;if(x>=0&&y>=0&&x<this.W&&y<this.H)o.push(y*this.W+x)}return o}
 at(x,y){let r=Math.round((y-HS)/RH),b=-1,bd=1e9;for(let j=r-1;j<=r+1;j++)for(let k=-1;k<=1;k++){if(j<0||j>=this.H)continue;const c=Math.round(x/HW-.5-.5*(j&1))+k;if(c<0||c>=this.W)continue;const i=j*this.W+c,d=(this.cx(i)-x)**2+(this.cy(i)-y)**2;if(d<bd){bd=d;b=i}}return bd<HS*HS*1.1?b:-1}
 ll(lo,la){return this.at(Math.min(this.pw-HS,Math.max(HS,this.px(lo))),Math.min(this.ph-HS,Math.max(HS,this.py(la))))}
 dist(a,b){const W=this.W,ar=a/W|0,br=b/W|0,ax=a%W-(ar-(ar&1))/2,bx=b%W-(br-(br&1))/2,dx=ax-bx,dz=ar-br;return(Math.abs(dx)+Math.abs(dz)+Math.abs(dx+dz))/2}
 navPath(g,s,w){g.lineCap=g.lineJoin='round';g.lineWidth=w*s;for(const r of this.d.nav||[]){g.beginPath();r.forEach((p,i)=>{const x=this.px(p[0])*s,y=this.py(p[1])*s;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}}
 landPath(g,s){g.beginPath();if(this.d.inland){g.rect(-60*s,-60*s,(this.pw+120)*s,(this.ph+120)*s);return}for(const p of LAND){if(this.d.noib&&IBP.includes(p))continue;if(this.d.south&&!p.some(q=>q[1]>29.8))continue;for(let i=0;i<p.length;i++){const x=this.px(p[i][0])*s,y=this.py(p[i][1])*s;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}}
 gen(){const s=.5,c=this.mask=document.createElement('canvas');c.width=Math.ceil(this.pw*s);c.height=Math.ceil(this.ph*s);const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';this.landPath(g,s);g.fill();g.globalCompositeOperation='destination-out';this.navPath(g,s,this.d.navw||40);g.globalCompositeOperation='source-over';
  const m=this.md=g.getImageData(0,0,c.width,c.height).data,cw=c.width,ch=c.height;const L=(x,y)=>{x=x*s|0;y=y*s|0;if(x<0)x=0;if(y<0)y=0;if(x>=cw)x=cw-1;if(y>=ch)y=ch-1;return m[(y*cw+x)*4+3]>127};
  const near=(i)=>{const x=this.cx(i),y=this.cy(i);let n=L(x,y)?1:0;for(let a=0;a<6;a++){const t=a*TAU/6;if(L(x+Math.cos(t)*HS*.6,y+Math.sin(t)*HS*.6))n++}return n};
  const dg=this.d.step;
  for(let i=0;i<this.N;i++){if(near(i)<4){continue}
   const lo=this.lon(this.cx(i)),la=this.lat(this.cy(i)),e=elevAt(lo,la),D=dry(lo,la);let R=0;const q=Math.max(.06,dg*.45);
   for(let a=0;a<8;a++){const t=a*TAU/8;R+=Math.abs(relAt(lo+Math.cos(t)*q,la+Math.sin(t)*q*.8)-relAt(lo-Math.cos(t+.6)*q*.5,la-Math.sin(t+.6)*q*.5))}R/=8;
   const nz=fbm(lo*7+3,la*7+5),nf=fbm(lo/dg*.33+40,la/dg*.33+11);R*=.75+nf*.5;let t=T.PLAIN;
   const lim=this.la0;const sah=D>1.0;
   if((e>1350&&R>13)||(e>800&&R>21)||e>2050)t=T.MOUNT;else if((e>550&&R>8.5)||(R>15)||(e>1000&&nf>.55&&!sah))t=T.HILL;
   else if(sah&&la>17.4)t=T.DESERT;else if(sah)t=T.STEPPE;else if(D>.1||(lo>-3&&la<35&&e>600)||(lo>-3&&la>36.8&&nz>.5))t=T.STEPPE;
   else{const wet=(la>33.6&&lo<-5.8&&lo>-6.6&&la<34.75&&e<45);if(wet&&nf>.62)t=T.MARSH;else if(nf>.6&&(la>33||nz>.5)&&e>60)t=T.FOREST;else if(nf<.44&&e<700)t=T.FARM}
   if(t===T.HILL&&nf>.6&&D<-.6)t=T.FOREST;
   this.ter[i]=t}
  // islets too small for the coastline data
  if(this.d.isles){this.iso=new Uint8Array(this.N);for(const p of this.d.isles){const h=this.ll(p[0],p[1]);if(h>=0&&!this.ter[h]){this.ter[h]=T.HILL;this.iso[h]=1}}}
  if(this.d.hills)for(const[lo,la,r,mt]of this.d.hills){const X=this.px(lo),Y=this.py(la),R=r/this.d.step*HW;for(let i=0;i<this.N;i++){if(!this.ter[i])continue;const d=Math.hypot(this.cx(i)-X,(this.cy(i)-Y)*1.3)/R;if(d<1)this.ter[i]=mt&&d<.42?T.MOUNT:(i*7)%5<2?T.FOREST:T.HILL}}
  // sheer rock: lines of hexes that only mountain men climb
  if(this.d.cliffs)for(const l of this.d.cliffs)for(let k=1;k<l.length;k++)for(let j=0;j<=24;j++){const h=this.at(this.px(l[k-1][0]+(l[k][0]-l[k-1][0])*j/24),this.py(l[k-1][1]+(l[k][1]-l[k-1][1])*j/24));if(h>=0&&this.ter[h])this.ter[h]=T.PEAK}
  if(this.d.woods)for(const p of this.d.woods){const h=this.place(p[0],p[1]);if(h>=0)this.ter[h]=T.FOREST}
  this.chains=[];const min=this.d.minor||[],maj=this.d.major||[];
  for(const r of RIV.concat(this.d.rivers||[])){const big=!min.includes(r.n)&&(MAJOR.has(r.n)||maj.includes(r.n));const ch=[];for(let k=1;k<r.p.length;k++){const a=r.p[k-1],b=r.p[k];if(Math.max(a[0],b[0])<this.lo0-.5||Math.min(a[0],b[0])>this.lo1+.5)continue;const x0=this.px(a[0]),y0=this.py(a[1]),x1=this.px(b[0]),y1=this.py(b[1]),n=Math.ceil(Math.hypot(x1-x0,y1-y0)/7)||1;for(let j=0;j<=n;j++){const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n;if(x<0||y<0||x>this.pw||y>this.ph)continue;const h=this.at(x,y);if(h<0||!this.ter[h])continue;if(!ch.includes(h))ch.push(h);if(big)this.riv[h]=2;else if(!this.riv[h])this.riv[h]=1;if(this.ter[h]===T.DESERT||(this.ter[h]===T.STEPPE&&(h*7)%3))this.ter[h]=T.OASIS;else if(this.ter[h]===T.STEPPE)this.ter[h]=T.FARM;else if(big&&this.ter[h]===T.MOUNT)this.ter[h]=T.HILL}}
   if(big&&ch.length>1)this.chains.push({n:r.n,h:ch})}
  this.bridges=[];for(const b of this.d.bridges||[])this.addBridge(b[0],b[1],b[2]);
  // the rest of the crossings, at regular intervals so that no bank is cut off
  if(!this.d.fewBridges)for(const c of this.chains){let k=0;const every=this.d.world?5:9;for(let j=0;j<c.h.length;j++){k++;if(this.riv[c.h[j]]===3)k=0;if(k>=every&&this.bridgeOk(c.h[j])){this.riv[c.h[j]]=3;this.bridges.push({i:c.h[j],n:''});k=0}}if(c.h.length>3&&!c.h.some(h=>this.riv[h]===3)){const m=c.h[c.h.length>>1];this.riv[m]=3;this.bridges.push({i:m,n:''})}}
  if(this.d.noib){this.off=new Uint8Array(this.N);for(let i=0;i<this.N;i++){const lo=this.lon(this.cx(i)),la=this.lat(this.cy(i));if(la>35.9&&!this.ter[i]&&IBP.some(p=>inPoly(p,lo,la))){this.off[i]=1;this.riv[i]=2}}}
  if(this.d.south){this.off=this.off||new Uint8Array(this.N);const P=this.d.south;for(let i=0;i<this.N;i++){if(!this.ter[i])continue;const lo=this.lon(this.cx(i)),la=this.lat(this.cy(i));let y=P[0][1];for(let j=1;j<P.length;j++)if(lo>=P[j-1][0]&&lo<=P[j][0])y=P[j-1][1]+(P[j][1]-P[j-1][1])*(lo-P[j-1][0])/(P[j][0]-P[j-1][0]);if(la<y){this.ter[i]=0;this.off[i]=2;this.riv[i]=2}}this.bridges=this.bridges.filter(b=>this.off[b.i]!==2)}
  this.setCoast()}
 place(lo,la,o={}){ // nearest suitable hex. o.port wants coast, o.sea wants water, o.no(i) rejects
  const x=Math.min(this.pw-HS,Math.max(HS,this.px(lo))),y=Math.min(this.ph-HS,Math.max(HS,this.py(la)));let b=-1,bd=1e12;for(let i=0;i<this.N;i++){if(o.sea?this.ter[i]!==0:this.ter[i]===0)continue;if(o.port&&!this.coast[i])continue;if(this.riv[i]===2&&!o.sea)continue;if(o.no&&o.no(i))continue;const d=(this.cx(i)-x)**2+(this.cy(i)-y)**2;if(d<bd){bd=d;b=i}}return b}
 bridgeOk(h){return this.nb[h].filter(n=>this.ter[n]&&this.riv[n]!==2).length>=2}
 addBridge(lo,la,n){let b=-1,bd=1e9;const x=this.px(lo),y=this.py(la);for(const c of this.chains)for(const h of c.h){const d=(this.cx(h)-x)**2+(this.cy(h)-y)**2;if(d<bd){bd=d;b=h}}if(b>=0&&bd<(HW*7)**2&&this.riv[b]!==3){this.riv[b]=3;this.bridges.push({i:b,n:n||''})}}
 setCoast(){for(let i=0;i<this.N;i++)this.coast[i]=this.ter[i]?+this.nb[i].some(n=>!this.ter[n]&&!(this.off&&this.off[n]===2)):0}
 paint(){ // full terrain picture
  const s=.5,w=this.mask.width,h=this.mask.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h),o=im.data,m=this.md;
  // soft coast glow
  const t=document.createElement('canvas');t.width=Math.ceil(w/20);t.height=Math.ceil(h/20);const tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(this.mask,0,0,t.width,t.height);const u=document.createElement('canvas');u.width=t.width;u.height=t.height;const ug=u.getContext('2d');ug.globalAlpha=.2;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])ug.drawImage(t,a,b);const gl=ug.getImageData(0,0,u.width,u.height).data,ga=new Uint8Array(u.width*u.height);for(let i=0;i<ga.length;i++)ga[i]=gl[i*4+3];
  const lons=new Float32Array(w);for(let x=0;x<w;x++)lons[x]=this.lon(x/s);const loc=this.d.world?0:1;
  for(let y=0,k=0;y<h;y++){const la=this.lat(y/s);for(let x=0;x<w;x++,k+=4){const lo=lons[x];let r,G,b;const a=m[k+3]/255;
    const f=NZ[((y*7&255)<<8)|(x*13&255)]*8-4;
    if(a<1){const q=bil(ga,u.width,u.height,x/20-.5,y/20-.5)/255,wv=(noise(x/26,y/11)-.5)*7;r=24+q*95+wv;G=74+q*100+wv;b=120+q*72+wv}
    if(a>0){const e=elevAt(lo,la),D=dry(lo,la)+(noise(x/18,y/18)-.5)*.5;let sh=relAt(lo,la);const n=noise(x/9,y/9)-.5+(noise(x/34,y/34)-.5);
     let v=D<-1.2?0:D>.9?1:(D+1.2)/2.1;if(la<18.6)v=Math.max(.5,1-(18.6-la)*.45);let R0=138+v*92,G0=158+v*36,B0=88+v*50; // green -> sand
     const el=Math.min(1,Math.max(0,(e-350)/1700));R0+=(158-R0)*el*.75;G0+=(124-G0)*el*.75;B0+=(84-B0)*el*.75;
     sh=sh>0?sh*.62:Math.max(-62,sh*.78);if(loc)sh=sh*.45+(fbm(x/22,y/22)-fbm((x+5)/22,(y+5)/22))*(46+e*.1);
     const L=1+sh/105+n*.09;R0*=L;G0*=L;B0*=L;
     if(e>2000&&sh>-14){const z=Math.min(1,(e-2000)/500)*.8;R0+=(245-R0)*z;G0+=(246-G0)*z;B0+=(250-B0)*z}
     R0+=f;G0+=f;B0+=f;if(a<1){r=r*(1-a)+R0*a;G=G*(1-a)+G0*a;b=b*(1-a)+B0*a}else{r=R0;G=G0;b=B0}}
    o[k]=r;o[k+1]=G;o[k+2]=b;o[k+3]=255}}
  g.putImageData(im,0,0);
  const F=document.createElement('canvas');F.width=this.pw;F.height=this.ph;const q=F.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,this.pw,this.ph);
  // rivers
  q.lineCap=q.lineJoin='round';const big=new Set(this.chains.map(c=>c.n));for(const pass of[0,1])for(const r of RIV.concat(this.d.rivers||[])){if(big.has(r.n))continue;q.beginPath();let pr=null;for(const p of r.p){const x=this.px(p[0]),y=this.py(p[1]);if(!pr)q.moveTo(x,y);else q.quadraticCurveTo(pr[0],pr[1],(pr[0]+x)/2,(pr[1]+y)/2);pr=[x,y]}q.lineTo(pr[0],pr[1]);const z=loc?1.5:1;q.strokeStyle=pass?'#5f9db5':'rgba(40,60,50,.4)';q.lineWidth=(pass?2.2:4.2)*z;q.stroke()}
  q.save();this.landPath(q,1);q.clip();const chain=c=>{q.beginPath();const P=c.h.map(h=>[this.cx(h)+((h*13)%9-4),this.cy(h)+((h*7)%9-4)]).map((p,j,A)=>j&&j<A.length-1&&this.riv[c.h[j]]!==3?[(A[j-1][0]+2*p[0]+A[j+1][0])/4,(A[j-1][1]+2*p[1]+A[j+1][1])/4]:p);const e=c.h[c.h.length-1],s0=c.h[0];for(const[a,at]of[[s0,0],[e,1]]){const w=this.nb[a].find(n=>!this.ter[n]);if(w!=null){const p=[this.cx(w),this.cy(w)];at?P.push(p):P.unshift(p)}}q.moveTo(P[0][0],P[0][1]);for(let j=1;j<P.length-1;j++)q.quadraticCurveTo(P[j][0],P[j][1],(P[j][0]+P[j+1][0])/2,(P[j][1]+P[j+1][1])/2);q.lineTo(P[P.length-1][0],P[P.length-1][1])};
  const rw=loc?17:12;for(const[w,col]of[[rw+9,'rgba(70,62,34,.35)'],[rw+4,'rgba(48,44,26,.85)'],[rw,'#3f7f9e'],[rw*.5,'#5a9ab6']])for(const c of this.chains){chain(c);q.strokeStyle=col;q.lineWidth=w;q.stroke()}q.restore();
  // coast
  {this.landPath(q,1);q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=7;q.stroke();this.landPath(q,1);q.strokeStyle='rgba(38,34,24,.8)';q.lineWidth=1.6;q.stroke()}
  if(this.d.nav){q.save();this.landPath(q,1);q.clip();const w=this.d.navw||40;for(const[a,col]of[[8,'rgba(60,54,30,.35)'],[4,'rgba(40,36,22,.9)'],[0,'#33708f'],[-14,'#2d6688']]){q.lineCap=q.lineJoin='round';q.strokeStyle=col;q.lineWidth=w+a;q.beginPath();for(const r of this.d.nav){let P=null;r.forEach((p,i)=>{const x=this.px(p[0]),y=this.py(p[1]);if(!i)q.moveTo(x,y);else q.quadraticCurveTo(P[0],P[1],(P[0]+x)/2,(P[1]+y)/2);P=[x,y]});q.lineTo(P[0],P[1])}q.stroke()}q.restore()}
  if(this.paintRoads){q.save();if(!this.d.inland){this.landPath(q,1);q.clip()}this.paintRoads(q);q.restore()}
  for(const b of this.bridges)this.drawBridge(q,b);
  // hexes that are land for play but water on the chart (small islands, capes)
  for(let i=0;i<this.N;i++){const x=this.cx(i),y=this.cy(i),t=this.ter[i];if(!t||t===T.URBAN||this.riv[i]>1)continue;let sd=i*9301+49297;const rn=()=>(sd=(sd*233+1217)%65521)/65521;
   if(t===T.FOREST){const D=dry(this.lon(x),this.lat(y));for(let k=0;k<7;k++){const a=x+(rn()-.5)*30,b=y+(rn()-.5)*26+4,z=4+rn()*2.5;q.fillStyle='rgba(20,30,10,.3)';q.beginPath();q.ellipse(a+2,b+1,z,z*.45,0,0,TAU);q.fill();q.fillStyle='#3c5a2c';q.beginPath();q.arc(a,b-z*.8,z,0,TAU);q.fill();q.fillStyle='#5a7d3d';q.beginPath();q.arc(a-z*.25,b-z*1.1,z*.6,0,TAU);q.fill()}}
   else if(t===T.OASIS){for(let k=0;k<4;k++){const a=x+(rn()-.5)*28,b=y+(rn()-.5)*20+8,z=9+rn()*4;q.strokeStyle='#6a4a2a';q.lineWidth=1.5;q.beginPath();q.moveTo(a,b);q.quadraticCurveTo(a+1,b-z/2,a+2,b-z);q.stroke();q.strokeStyle='#4c7a36';q.lineWidth=1.7;for(let j=0;j<6;j++){const w=j*TAU/6+.3;q.beginPath();q.moveTo(a+2,b-z);q.quadraticCurveTo(a+2+Math.cos(w)*4,b-z-3+Math.sin(w)*2,a+2+Math.cos(w)*7,b-z+2+Math.sin(w)*3);q.stroke()}}}
   else if(t===T.DESERT){if(rn()<.45){q.strokeStyle='rgba(150,105,55,.35)';q.lineWidth=1.3;for(let k=0;k<2;k++){const a=x+(rn()-.5)*18,b=y+(rn()-.5)*20;q.beginPath();q.moveTo(a-9,b+2);q.quadraticCurveTo(a-2,b-5,a+9,b+1);q.stroke()}}}
   else if(t===T.FARM){q.save();q.translate(x,y);q.rotate((rn()-.5)*1.2);q.strokeStyle='rgba(110,120,40,.38)';q.lineWidth=1.2;for(let k=-2;k<=2;k++){q.beginPath();q.moveTo(-12,k*4.5);q.lineTo(12,k*4.5);q.stroke()}q.restore()}
   else if(t===T.MARSH){q.strokeStyle='rgba(50,105,110,.7)';q.lineWidth=1.4;for(let k=0;k<6;k++){const a=x+(rn()-.5)*30,b=y+(rn()-.5)*28;q.beginPath();q.moveTo(a-4,b);q.lineTo(a+4,b);q.moveTo(a-1,b);q.lineTo(a-2,b-5);q.moveTo(a+1,b);q.lineTo(a+2,b-5);q.stroke()}}
   else if(t===T.MOUNT||t===T.HILL||t===T.PEAK){const mt=t!==T.HILL;if(!mt&&rn()<(this.d.world?.7:.35))continue;const sn=mt&&elevAt(this.lon(x),this.lat(y))>1500,z=mt?74+rn()*14:52+rn()*12;q.globalAlpha=(mt?1:.8)*(this.d.world?.8:1);q.drawImage(rock((i*7+(i/this.W|0)*3)%7,mt?sn?2:1:0),x-z/2+(rn()-.5)*16,y-z*.6+(rn()-.5)*20,z,z);q.globalAlpha=1}}
  if(this.d.noib){for(const p of IBP){q.beginPath();p.forEach((v,i)=>{const x=this.px(v[0]),y=this.py(v[1]);i?q.lineTo(x,y):q.moveTo(x,y)});q.closePath();q.fillStyle=grayPat(q);q.fill();q.lineWidth=2.5;q.strokeStyle='rgba(70,68,62,.8)';q.stroke()}}
  if(this.d.south){q.save();this.landPath(q,1);q.clip();q.beginPath();this.d.south.forEach((v,i)=>{const x=this.px(v[0]),y=this.py(v[1]);i?q.lineTo(x,y):q.moveTo(x,y)});q.lineTo(this.pw+9,this.ph+9);q.lineTo(this.px(-14),this.ph+9);q.lineTo(this.px(-14),this.py(29.13));q.closePath();q.fillStyle=grayPat(q);q.fill();q.lineWidth=2.5;q.strokeStyle='rgba(70,68,62,.8)';q.stroke();q.restore()}
  this.img=F;return F}
 drawBridge(q,b){const c=this.chains.find(c=>c.h.includes(b.i));if(!c)return;const k=c.h.indexOf(b.i),a=c.h[Math.max(0,k-1)],d=c.h[Math.min(c.h.length-1,k+1)];const ang=Math.atan2(this.cy(d)-this.cy(a),this.cx(d)-this.cx(a))+Math.PI/2,x=this.cx(b.i),y=this.cy(b.i),L=this.d.world?17:21,w=6;q.save();q.translate(x,y);q.rotate(ang);q.fillStyle='rgba(20,18,10,.4)';q.fillRect(-L+3,-w+4,L*2,w*2+2);q.fillStyle='#8d7a5a';q.fillRect(-L,-w-2,L*2,w*2+4);q.fillStyle='#cdb990';q.fillRect(-L,-w,L*2,w*2);q.strokeStyle='rgba(90,72,44,.55)';q.lineWidth=.8;q.beginPath();for(let j=-L+4;j<L;j+=5){q.moveTo(j,-w);q.lineTo(j,w)}q.stroke();q.strokeStyle='#efe2bd';q.lineWidth=1.6;q.beginPath();q.moveTo(-L,-w-1);q.lineTo(L,-w-1);q.moveTo(-L,w+1);q.lineTo(L,w+1);q.stroke();for(const j of[-L,L])for(const v of[-w-1,w+1]){q.fillStyle='#e0cfa3';q.beginPath();q.arc(j,v,2.6,0,TAU);q.fill()}q.restore()}
}
// lands that are left out: bare gray ground instead of a blank color
let GPAT=null;function grayPat(g){if(!GPAT){const n=256,c=GPAT=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),I=q.createImageData(n,n),F=(x,y)=>{const k=f=>{const a=x/f,b=y/f,w=n/f;const p=(u,v)=>NZ[(((v%w)+w)%w*131+((u%w)+w)%w*17+f)&65535];const i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j;return(p(i,j)*(1-u)+p(i+1,j)*u)*(1-v)+(p(i,j+1)*(1-u)+p(i+1,j+1)*u)*v};return k(32)*.6+k(16)*.3+k(8)*.18};for(let y=0;y<n;y++)for(let x=0;x<n;x++){const e=(F(x,y)-F(x+3,y+3))*120,v=133+Math.max(-38,Math.min(42,e))+NZ[(y*n+x)&65535]*10,k=(y*n+x)*4;I.data[k]=v+3;I.data[k+1]=v+1;I.data[k+2]=v-5;I.data[k+3]=255}q.putImageData(I,0,0)}return g.createPattern(GPAT,'repeat')}
function hexPath(g,x,y,s=HS){g.moveTo(x,y-s);for(let a=1;a<6;a++)g.lineTo(x+Math.sin(a*TAU/6)*s,y-Math.cos(a*TAU/6)*s);g.closePath()}
// rivers too wide, deep or strategic to ford: crossed only at bridges. Everything else is a stream (slow, exposed)
const MAJOR=new Set(['Oued Sebou','Oum Er Rbia','Moulouya','Loukkos','Makhazin','Wadi al-Abid','Guadalquivir','Tajo','Tejo','Guadiana','Niger','Bani','S\u00e9n\u00e9gal','Chelif','Bou Regreg']);
// shaded relief for hills and mountains: a small ridged height field, lit from the north-west
const RK={};function rock(sd,k){const id=sd*3+k;if(RK[id])return RK[id];const G=128,c=document.createElement('canvas');c.width=c.height=G;const g=c.getContext('2d'),I=g.createImageData(G,G),d=I.data,top=new Int16Array(G).fill(G);const ox=sd*17.3+k*5,H=k?29:12,V=68,Y0=46;
 // two or three summits joined by a ridge
 const pk=[];for(let q=0;q<(k?3:2);q++)pk.push([.24+.26*q+.1*(noise(sd*3.7,q*5+1)-.5)+(k?0:.12),.5+.34*(noise(sd*2.3,q*7+4)-.5),.55+.45*noise(sd*5.1,q*3+9),(k?.30:.33)+.08*noise(sd,q+20)]);
 const F=new Float32Array((G+2)*(V+2));const hf=(x,v)=>F[(v+1)*(G+2)+x+1];
 for(let v=-1;v<=V;v++)for(let x=-1;x<=G;x++){const u=x/G+(noise(x*.05+ox,v*.07)-.5)*.10,w=v/V+(noise(x*.05+ox+40,v*.07+9)-.5)*.16;let h=0;for(const p of pk){const r=Math.hypot((u-p[0])/p[3],(w-p[1])/(p[3]*1.35));if(r<1){const t=1-r;h=Math.max(h,p[2]*(t*t*(1.6-.6*t)*.55+t*.45))+Math.min(h,p[2]*t*.5)*.22}}if(h>0){const rg=1-Math.abs(noise(u*9+ox,w*7+3)*2-1),f=1-Math.abs(noise(u*21+ox,w*17+8)*2-1);h*=.62+.34*rg+.14*f}const ed=Math.min(1,Math.min(x,G-1-x)/16);F[(v+1)*(G+2)+x+1]=Math.max(0,h*ed*ed*(3-2*ed))}
 for(let v=V-1;v>=0;v--)for(let x=0;x<G;x++){const h=hf(x,v);if(h<=.004)continue;const z=H*1.7,dx=(hf(x+1,v)-hf(x-1,v))*z*.5,dy=(hf(x,v+1)-hf(x,v-1))*z*.36,m=1/Math.hypot(dx,dy,1),L=(dx*.62+dy*.30+.72)*m,sh=clamp(.5+L*.62,.46,1.25),Y=Math.round(Y0+v-h*H*1.5),n=noise(x*.21+ox,v*.25);let C=k?[138+n*30,126+n*28,84+n*20]:[134+n*20,132+n*20,78+n*12];if(k===2&&h>.5+n*.16)C=[214,219,228];const al=Math.min(1,h*(k?7:5))*255;for(let q=Math.max(0,Y);q<Math.max(Y+1,Math.min(top[x],Y0+v+1));q++){const o=(q*G+x)*4;d[o]=C[0]*sh;d[o+1]=C[1]*sh;d[o+2]=C[2]*(k===2?sh:sh*.96);d[o+3]=al}if(Y<top[x])top[x]=Y}
 g.putImageData(I,0,0);return RK[id]=c}
// the world map gives Morocco more room than the lands around it: [degree, relative scale from there on]
const WORLD={world:1,rivers:[{n:'Draa',p:[[-5.72,29.82],[-6.6,29.65],[-7.6,29.42],[-8.5,29.03],[-9.2,28.76],[-10.2,28.6],[-11.1,28.68]]},{n:'Noun',p:[[-9.45,29.15],[-9.75,28.99],[-10.05,28.98],[-10.4,29.14]]}],box:[-18,3.7,40.1,15.9],step:.22,sx:[[-18,.78],[-10.2,1.38],[-1,.62]],sy:[[40.1,1.02],[36.3,1.42],[27.9,.2]]};
// for Moroccan, Ottoman and Saharan realms the map stops at the strait: Iberia is left off
const WORLD_M={...WORLD,step:.2,noib:1,box:[-18,3.7,37.02,15.9],sy:[[37.02,.62],[36.15,1.42],[27.9,.2]]};
const WORLD_C={...WORLD_M,step:.235,sy:[[37.02,.62],[36.15,1.42],[27.9,.28]]}; // chapter maps of the campaign
const NOUN=[[-10.45,29.13],[-10.05,28.9],[-9.55,28.82],[-9.2,28.72],[-8.5,28.95],[-7.6,29.35],[-6.6,29.55],[-5.75,29.72],[-4.6,29.4],[-3.6,29.12],[3.8,29.12]];
const preImp=w=>({...w,south:NOUN,box:[w.box[0],w.box[1],w.box[2],28.5]}),WORLD_P=preImp({...WORLD,step:.204}),WORLD_MP=preImp(WORLD_M);
const isIb=f=>f==='POR'||f==='CAS',worldFor=(f,k)=>k<4?(isIb(f)?WORLD_P:WORLD_MP):isIb(f)?WORLD:WORLD_M;
const IBP=LAND.filter(p=>p.some(q=>q[1]>38&&q[0]>-9.5&&q[0]<0)&&!p.some(q=>q[1]<34));
const inPoly=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const warp=(n,end,sg)=>{const P=[];let u=0;n.forEach((a,i)=>{const e=n[i+1]?n[i+1][0]:end;P.push([a[0],u,a[1]]);u+=(e-a[0])*sg*a[1]});return{f:v=>{let q=P[0];for(const p of P)if((v-p[0])*sg>=0)q=p;return q[1]+(v-q[0])*sg*q[2]},g:w=>{let q=P[0];for(const p of P)if(w>=p[1])q=p;return q[0]+(w-q[1])/q[2]*sg}}};
