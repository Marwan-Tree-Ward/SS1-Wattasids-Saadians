// ---------- Commanders over the years ----------
// The figures in the table are a man at his best. He starts below them, grows into them with service, and may lose some of it again.
// k: [year he first served, year he is at his best, year he declines or 0, why he declines]
const CAREER={attar:[1505,1508,0],musaq:[1485,1493,0],yaqubq:[1485,1493,0],zaranghi:[1502,1508,0],lutete:[1506,1512,0],jazemq:[1504,1512,0],aminl:[1504,1512,0],shaykhs:[1510,1536,0],araj:[1510,1524,1544,'Beaten and held by his own brother'],mansur:[1571,1577,0],jmeneses:[1485,1493,0],hassun:[1520,1526,0],cordoba:[1482,1495,0],navarro:[1500,1508,0],bazan:[1535,1565,0],
afonso:[1452,1458,1477,'The defeat in Castile broke him'],suleiman:[1520,1526,1560,'Old and often ill'],burtuqali:[1495,1504,0],qaim:[1505,1505,0],askia:[1484,1493,1525,'Going blind'],rashid:[1469,1480,1508,'An old man'],malik:[1571,1574,1578,'Mortally ill, carried in a litter'],
ulujali:[1540,1565,0],judar:[1580,1589,0],shaykhw:[1459,1471,0],mamun:[1579,1588,1596,'Wine'],zaghal:[1465,1475,1488,'Beaten by the Castilians and by his nephew'],zidan:[1588,1600,0],loureiro:[1510,1525,0],mandari:[1475,1485,0],cadiz:[1460,1468,0],hurra:[1512,1520,0],talha:[1465,1471,0]};
const careerOf=k=>{const g=GEN[k];if(CAREER[k])return CAREER[k];if(!g||/unnamed|not recorded|unknown/i.test(g.note||''))return null;const n=g.y1-g.y0;return n<12||n>70?null:[g.y0,g.y0+9,0]};
const STAGE=['Young','Growing','At his best','In decline'];
const stageOf=(k,y)=>{const c=careerOf(k);if(!c||!y)return 2;if(c[2]&&y>=c[2])return 3;if(y>=c[1])return 2;return y<c[0]+(c[1]-c[0])*.45?0:1};
// the points lost: two at the start of a career, one while he learns, two again in decline, always from what he is best at
const AGEC={};
function atAge(k,y){const g=GEN[k];if(!g)return g;const s=stageOf(k,y);if(s===2)return g;const id=k+s;if(AGEC[id])return AGEC[id];const st=g.st.slice(),o=st.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);for(let j=0;j<(s===1?1:2);j++)if(o[j]&&o[j][0]>1)st[o[j][1]]--;return AGEC[id]={...g,st,age:s}}
const genYear=()=>!S?0:S.mode==='battle'?parseInt((SCN[S.scid]||{}).y)||0:S.year||yr();
