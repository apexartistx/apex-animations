// The Long Way Home. Original Canvas drawings and a shared shot and sound timeline.
const W=900,H=506,TAU=2*Math.PI,ground=399;
let Path2D;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
function path(c,d,fill,ink,width=1){
  const p=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(p);}
  if(ink){c.strokeStyle=ink;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(p);}
}
function oval(c,x,y,a,b,fill,rot=0){
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);c.fill();
}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function gradient(c,x,y,X,Y,stops){
  const g=c.createLinearGradient(x,y,X,Y);
  for(const [t,col] of stops)g.addColorStop(t,col);
  return g;
}
const floral=['#ed9975','#fff1cc','#e5b66d','#bfb4db','#f3b2ad'];
function flower(c,x,y,s,col,bend=0){
  path(c,`M ${x} ${y} q ${bend*.2-1} ${-5*s} ${bend-3*s} ${-13*s}`,null,'#627c45',s*.85);
  x+=bend-3*s;y-=13*s;
  for(let j=0;j<5;j++){let a=j*TAU/5;oval(c,x+Math.cos(a)*2*s,y+Math.sin(a)*1.8*s,1.9*s,1.1*s,col,a);}
  oval(c,x,y,.95*s,.85*s,'#d59c3f');
}
function cloud(c,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  path(c,'M -108 8 Q -95 -1 -72 0 Q -56 -18 -34 -12 Q -28 -33 -5 -26 Q 12 -62 40 -44 Q 64 -38 69 -20 Q 91 -24 101 -9 Q 134 -8 152 6 Q 57 24 -44 15 Z','#fff5df');
  path(c,'M -97 10 Q -50 9 -28 1 Q -9 10 18 -1 Q 29 -21 50 -15 Q 65 -10 74 -2 Q 93 -8 115 1 L 147 7 Q 49 24 -44 15 Z','#e6dbce');
  c.restore();
}
function tree(c,x,y,s,r){
  c.save();c.translate(x,y);c.scale(s,s);
  path(c,'M -14 0 Q 3 -63 -9 -105 L -18 -139 L -6 -142 L 6 -104 Q 20 -121 37 -131 L 41 -124 Q 17 -105 10 -79 Q 8 -39 17 0 Z','#705745','#605042',1.5);
  path(c,'M -4 -138 Q 10 -96 6 -68 L 6 -34 Q 1 -8 -4 0 L 2 0 Q 12 -36 11 -72 Q 13 -98 -4 -138 Z','#a27d51');
  const cols=['#577549','#638348','#75964f','#8fa65a','#b8bb65'];
  for(let j=0;j<12;j++){
    const a=j*2.399,d=Math.sqrt(j)*21,cx=Math.cos(a)*d,cy=-144+Math.sin(a)*d*.64;
    oval(c,cx,cy,34,25,'#56734a');
    for(let k=0;k<78;k++){
      const th=r()*TAU,rad=Math.sqrt(r()),xx=Math.cos(th)*33*rad,yy=Math.sin(th)*25*rad;
      const tone=Math.min(4,Math.max(0,Math.floor(2.5-yy/13+r()*2-1)));
      oval(c,cx+xx,cy+yy,2+r()*6,1.5+r()*3,cols[tone],th);
    }
  }c.restore();
}
function cottage(c,x,y,s,k,r){
  c.save();c.translate(x,y);c.scale(s,s);
  const wall=['#e3cba2','#e1c9a9','#e7d5b2'][k%3],shade='#b99c7a',ink='#67524a';
  oval(c,81,4,103,9,'rgba(65,65,49,.20)');
  path(c,'M 1 -101 H 131 V 0 H 0 Z',wall,ink,1.6);
  path(c,'M 130 -100 L 171 -122 L 171 -26 L 130 0 Z',shade,ink,1.4);
  path(c,'M 123 -167 L 147 -182 L 147 -131 L 123 -129 Z','#9f7c61',ink,1.3);
  for(let i=0;i<5;i++)path(c,`M 125 ${-168+i*8} l 21 -11`,null,'#c5a37b',.7);
  const roof='M -17 -99 L 40 -160 L 156 -168 L 188 -121 L 131 -91 Z';
  path(c,roof,gradient(c,0,-160,0,-90,[[0,'#a66a58'],[1,'#714f4b']]),ink,1.7);
  c.save();c.clip(new Path2D(roof));
  for(let j=0;j<9;j++)for(let i=0;i<24;i++){
    const xx=-21+i*10+(j%2)*5,yy=-167+j*8+xx*.036;
    path(c,`M ${xx} ${yy} q 4 3 10 0 l -2 8 q -5 3 -11 0 Z`,['#bc8267','#a56d5c','#8d5b54','#a87768'][Math.floor(r()*4)],'#77564e',.55);
  }c.restore();
  for(const xx of [8,65,122])rect(c,xx,-92,5,93,'#927053');
  path(c,'M 0 -14 H 129 V 0 H 0 Z','#c2b08c');
  for(let j=0;j<2;j++)for(let i=0;i<9;i++)path(c,`M ${i*15+j*5} ${-13+j*7} q 6 -3 14 0 l -1 5 h -13 Z`,['#a69a87','#b2a28b','#d0bda2'][i%3]);
  path(c,'M 77 -3 V -63 Q 77 -74 91 -74 Q 107 -74 107 -63 V -3 Z','#7c8863',ink,1.6);
  for(let i=82;i<=103;i+=6)path(c,`M ${i} -65 V -5`,null,'#9ba17a',1);
  oval(c,101,-33,2.1,2.1,'#e1b86a');
  for(const x of [18,43]){
    rect(c,x-2,-68,19,28,'#7c674f');rect(c,x,-66,15,23,'#7f9aa3');
    path(c,`M ${x} -66 h 15 l -15 14 Z`,'#aab8b1');rect(c,x+7,-66,1.5,23,'#efd7ae');rect(c,x,-55,15,1.45,'#efd7ae');rect(c,x-3,-41,21,3,'#a47e5f');
    for(let j=0;j<11;j++)flower(c,x+1+r()*15,-39,.45,floral[j%5]);
  }
  c.restore();
}
function backdrop(c,r,village){
  rect(c,0,0,W,H,gradient(c,0,0,0,320,[[0,'#75abc6'],[.56,'#c5dbe0'],[1,'#ffe3aa']]));
  oval(c,190,99,28,28,'#ffeab3');
  cloud(c,220,88,.72);cloud(c,590,70,1.07);cloud(c,805,130,.50);
  for(let j=0;j<4;j++){
    const ridge=x=>185+j*31+(32-j*6)*Math.sin(x/(93-j*7)+j*1.5)+18*Math.cos(x/49+j)+9*Math.sin(x/26+j*.7);
    let block='M -10 330';for(let x=-10;x<=918;x+=3)block+=' L '+x+' '+ridge(x);block+=' L 918 345 Z';
    const colors=['#aebac1','#a3b6ae','#93aa93','#8ea87c'];
    path(c,block,colors[j]);c.save();c.clip(new Path2D(block));
    for(let i=0;i<950;i++){const x=r()*W,y=ridge(x)+r()*38;oval(c,x,y,1+r()*5.4,1+r()*2.3,i%2?'rgba(240,235,180,.16)':'rgba(83,111,100,.12)',-.43);}
    c.restore();
  }
  path(c,'M -20 291 Q 211 270 412 291 T 920 266 V 510 H -20 Z',gradient(c,0,270,0,510,[[0,'#a7b76b'],[.55,'#8da35e'],[1,'#697f50']]));
  for(let i=0;i<12;i++){
    let x=43+i*69;
    if(village||i>8){tree(c,x+(village?13:39),329+(i%3)*5,.31+(i%3)*.032,r);}
    if(!village&&i>8)cottage(c,x,318+(i%3)*5,.18,i,r);
  }
  if(village){
    for(const [i,x,y,s] of [[0,-31,366,1.16],[1,158,345,.96],[2,325,363,1.14],[3,524,351,1],[4,694,367,1.21],[5,888,346,1.02]])cottage(c,x,y,s,i,r);
    for(const [x,y,s] of [[132,377,.6],[658,364,.58]])tree(c,x,y,s,r);
    // A roadside garden bench and a striped awning break the roof and door rhythm.
    path(c,'M 246 350 L 295 350 L 290 357 L 241 357 Z M 247 357 L 246 367 M 286 357 L 285 365','#af805b','#725a47',2.2);
    for(let i=0;i<7;i++){
      const x=349+13*i;
      path(c,`M ${x} 270 h 13 l 7 14 q -5 6 -13 0 Z`,i%2?'#f2dfb0':'#c4806c','#927461',.8);
    }
    path(c,'M 350 269 H 440',null,'#816853',1.35);
  }else{
    tree(c,126,349,.96,r);tree(c,809,332,.62,r);
    path(c,'M 569 306 Q 639 278 702 289 Q 657 291 604 313 Z','#afc9bc');
    for(let i=0;i<54;i++)oval(c,585+r()*101,293+r()*13,1+r()*3,.45,'rgba(245,234,181,.55)');
  }
  const lane='M -20 389 Q 189 376 398 387 Q 697 405 921 370 L 921 444 Q 655 467 454 444 Q 231 419 -20 450 Z';
  path(c,lane,gradient(c,0,375,0,454,[[0,'#c7b184'],[.5,'#e8cd99'],[1,'#cdb27e']]));
  c.save();c.clip(new Path2D(lane));
  for(let i=0;i<2450;i++){const x=r()*W,y=375+r()*83;oval(c,x,y,.4+r()*2.5,.15+r()*.7,i%3?'rgba(145,123,84,.17)':'rgba(255,229,171,.34)',-.12);}
  for(let i=0;i<15;i++){const x=15+i*63,y=404+22*Math.sin(i*1.7);oval(c,x,y,3+r()*4,1.4+r()*1.4,'#b5a184');oval(c,x-1,y-.8,2.4,1.05,'#e2caa0');}
  c.restore();
  for(let i=0;i<3400;i++){
    const x=r()*W,y=325+r()*181;
    if((village&&y<369)||(y>376&&y<451))continue;
    const len=2+r()*7;
    path(c,`M ${x} ${y} q -1 ${-len*.65} -3 ${-len} q 3 2 4 ${len} Z`,['#778c53','#a1ad5d','#687c49','#b5b579'][i%4]);
    if(i%24===0)flower(c,x,y,.46+r()*.55,floral[i%5]);
  }
}
function prepare(api){
  Path2D=api.Path2D;
  const bake=(village,seed)=>{
    const canvas=api.createCanvas(W*2,H*2),c=canvas.getContext('2d');c.scale(2,2);
    backdrop(c,api.mulberry32(seed),village);return canvas;
  };
  return {meadow:bake(false,194),village:bake(true,650)};
}


function stride(t,period,travel,offset,lift){
  const p=((t/period+offset)%1+1)%1,stance=.58;
  if(p<stance)return {x:travel*(stance/2-p),y:0};
  const u=(p-stance)/(1-stance);
  return {x:travel*stance*(ease(u)-.5),y:-Math.sin(Math.PI*u)*lift};
}
function boy(c,x,y,t,walking,api,wave){
  const coat='#cd8051',ink='#62483e',skin='#f3b77d';
  c.save();c.translate(x,y);
  const period=.91,bob=walking?1.5*Math.cos(t/period*TAU*2):0;
  oval(c,1,0,22,4.5,'rgba(73,64,52,.25)');
  function leg(index){
    const f=walking?stride(t,period,42*period,index*.5,9):{x:index?9:-7,y:0};
    const root={x:index?5:-5,y:-51+bob},tip={x:f.x,y:f.y-5};
    const knee=api.limb(root,tip,24,27,-1).joint;
    const d=`M ${root.x} ${root.y} L ${knee.x} ${knee.y} L ${tip.x} ${tip.y}`;
    path(c,d,null,ink,12);path(c,d,null,index?'#628398':'#546c83',9);
    c.save();c.translate(f.x,f.y);
    path(c,'M -5 -9 L 4 -10 L 5 -5 Q 14 -5 14 -1 Q 13 1 -6 0 Z',index?'#86654e':'#73584a',ink,1.1);
    path(c,'M -5 -1 Q 4 0 13 -2',null,'#d7ab73',.8);c.restore();
  }leg(0);leg(1);
  c.translate(0,bob);
  path(c,'M -13 -83 Q -25 -83 -25 -56 L -10 -48 Q -4 -51 -7 -75 Z','#927753',ink,1.5);
  for(let i=0;i<5;i++)path(c,`M ${-23+i*3} -75 l 2 23`,null,'#c9a472',.8);
  path(c,'M -12 -89 Q -3 -96 9 -88 Q 17 -77 16 -53 Q 6 -45 -16 -51 Q -14 -67 -17 -79 Z',coat,ink,1.7);
  path(c,'M -14 -83 Q -13 -65 -6 -59 L -3 -52 Q 8 -51 16 -55 L 16 -51 Q 3 -45 -16 -51 Z','#a75947');
  path(c,'M -5 -87 Q 4 -76 7 -53 M 10 -68 l 4 14',null,'#edac72',1.1);
  path(c,'M -12 -89 Q -7 -85 4 -86 L 9 -84 L 3 -79 Q -8 -79 -14 -84 Z','#efe2b4',ink,1.2);
  path(c,'M -13 -87 Q -5 -80 5 -68',null,'#8a6047',2.4);
  const swing=walking?Math.sin(t/period*TAU)*11:0,hand={x:4+swing+22*wave,y:-59-47*wave};
  const elbow={x:6+hand.x*.37,y:wave>.1?-77:-71};
  const arm=`M 2 -83 Q ${elbow.x} ${elbow.y} ${hand.x} ${hand.y}`;
  path(c,arm,null,ink,10.2);path(c,arm,null,'#efe1b8',7.4);
  oval(c,hand.x,hand.y,4.4,4.4,ink);oval(c,hand.x+.3,hand.y-.5,3.6,3.8,skin);
  path(c,'M -17 -107 Q -13 -127 5 -126 Q 23 -124 22 -107 L 25 -103 Q 22 -96 17 -96 Q 13 -88 1 -90 Q -16 -91 -17 -107 Z',skin,ink,1.5);
  path(c,'M -14 -107 Q -8 -97 3 -96 Q 12 -93 20 -99 Q 15 -87 0 -90 Q -13 -91 -16 -102 Z','#df986d');
  path(c,'M -18 -108 Q -24 -120 -12 -129 Q 2 -140 18 -128 L 25 -122 L 19 -120 L 22 -115 Q 11 -116 9 -122 Q 5 -111 -1 -110 L 0 -117 Q -7 -109 -13 -108 L -13 -100 Z','#56423b',ink,1.25);
  path(c,'M -15 -122 Q -2 -131 10 -126 M -6 -122 Q -1 -124 3 -124',null,'#8a6050',1.15);
  oval(c,-11,-103,4.5,5,skin);path(c,'M -13 -105 q 4 -2 4 3',null,'#b9795d',.8);
  const blink=Math.abs((t+.8)%3.89-2.7)<.08;
  oval(c,15,-109,2,blink?.55:3.05,ink);if(!blink)oval(c,15.55,-110.3,.58,.68,'#fff1cf');
  path(c,'M 11 -114 q 4 -2 7 0 M 16 -99 q 3 2 5 -1',null,ink,.85);
  oval(c,14,-103,3.65,1.8,'rgba(198,98,75,.28)');
  c.restore();
}
function lamb(c,x,y,t,walking,hop,look){
  const ink='#68574e';
  c.save();c.translate(x,y);
  oval(c,3,0,31,4.2,`rgba(70,62,51,${.24-hop*.003})`);
  const bob=walking?1.4*Math.sin(t/.64*TAU*2):0;
  c.translate(0,bob-hop);
  for(const i of [0,2,1,3]){
    const origin=i<2?-13+i*5:17+(i-2)*5;
    const f=walking?stride(t,.64,42*.64,[.5,0,.065,.565][i],6):{x:Math.sin(i*2.5)*2,y:hop?6*(i%2):0};
    const yy=f.y-bob,xx=origin+f.x;
    path(c,`M ${origin} -28 Q ${origin+f.x*.72} -10 ${xx} ${yy-2}`,null,i%2?'#876f65':'#6b5955',5);
    oval(c,xx+1,yy-1.3,3.45,2.35,'#594c49');
  }
  path(c,'M -20 -41 Q -37 -34 -36 -46 Q -35 -53 -24 -48','#e4d2b6',ink,1.1);
  const wool='M -27 -32 Q -34 -38 -30 -45 Q -33 -53 -26 -57 Q -23 -64 -15 -62 Q -11 -68 -3 -64 Q 4 -70 11 -64 Q 20 -67 24 -60 Q 34 -61 36 -52 Q 42 -48 36 -41 Q 39 -34 32 -29 Q 29 -21 20 -23 Q 13 -18 6 -23 Q -1 -18 -9 -23 Q -18 -19 -22 -27 Q -29 -25 -27 -32 Z';
  path(c,wool,gradient(c,0,-66,0,-20,[[0,'#fff4d9'],[.53,'#f0e2c2'],[1,'#c8b8a8']]),ink,1.5);
  path(c,'M -26 -40 Q -25 -28 -13 -31 Q -9 -26 0 -28 Q 6 -24 15 -30 Q 25 -24 34 -36 Q 34 -25 21 -23 Q 15 -19 6 -23 Q -2 -18 -10 -23 Q -20 -20 -22 -27 Q -27 -28 -26 -40 Z','#cbb8a2');
  path(c,'M -20 -50 q 2 -6 6 -6 m 4 17 q 3 -4 7 -2 m 1 -11 q 1 -5 6 -5 m 7 11 q 0 -4 4 -5',null,'#dfcbae',1.1);
  c.save();c.translate(26,-51);
  c.rotate(-.14*look+.07*Math.sin(t*TAU/.71));
  path(c,'M 2 -5 Q -8 -14 -17 -10 Q -14 -4 -3 0 Z','#e3c5aa',ink,1);
  path(c,'M 0 -10 Q 10 -17 18 -10 Q 16 -6 7 -4 Z','#ad938b',ink,1);
  path(c,'M -4 -6 Q 7 -14 14 -5 L 19 3 Q 16 13 5 11 Q -4 9 -4 -6 Z','#b99a88',ink,1.2);
  path(c,'M 12 0 Q 18 1 18 5 Q 15 11 8 10 Z','#d8b9a1');
  path(c,'M -6 -7 Q -8 -13 -2 -14 Q 3 -18 8 -14 Q 14 -15 14 -9 Q 10 -4 7 -7 Q 0 -3 -6 -7 Z','#f5e6c8',ink,.9);
  oval(c,10,-3,1.7,2.1,ink);oval(c,10.3,-3.8,.45,.55,'#fff6de');oval(c,17,3,1.45,1.05,ink);
  path(c,'M 12 7 q 3 1 4 -1',null,ink,.7);
  c.restore();c.restore();
}


function butterfly(c,x,y,t){
  const wing=1+3.6*Math.abs(Math.sin(t*TAU*7));
  oval(c,x-1,y-1,wing,2.1,'#e8aa63',-.46);
  oval(c,x+1.6,y-1.4,wing,2.6,'#f8d78c',.53);
  oval(c,x,y,.65,2.1,'#6a534c',.22);
}
function laundry(c,t){
  path(c,'M 485 288 Q 529 304 578 294',null,'#6d6853',1);
  for(let i=0;i<3;i++){
    const x=497+i*22,y=294+Math.sin(i)*4,a=Math.sin(t*3+i)*4;
    path(c,`M ${x} ${y} l 14 2 q -2 7 ${a} 15 q -8 3 -15 -2 Z`,['#f1d7b2','#ad867c','#e4b790'][i],'#ac8e72',.65);
  }
}
function draw(c,t,api,state){
  const close=t>=7&&t<14, village=t>=14, home=t>=24;
  let x,camera,walk=true,walkTime=t,wave=0,hop=0,look=0,dx=0;
  if(t<7){x=178+42*t;camera=[437+t*3.7,251,1.06];}
  else if(close){
    const u=t-7;
    x=472;walk=false;
    wave=.58*(ease((u-1.35)/.65)-ease((u-3.55)/.92));
    hop=26*Math.sin(Math.PI*clamp((u-2.55)/.62));
    dx=22*ease((u-2.55)/.62);
    look=ease((u-1.15)/.6)-ease((u-4.1)/.6);
    camera=[513+8*ease(u/7),322,1.85+.11*ease(u/7)];
  }else if(!home){
    walkTime=t-14;x=155+42*walkTime;camera=[432+2.25*walkTime,257,1.085];
    wave=.52*(ease((t-20.5)/.45)-ease((t-21.6)/.54))*(.86+.14*Math.cos(t*TAU*2.5));
  }else{
    const u=t-24;walkTime=t-14;
    // Ease to a rest. Advance gait from distance so the stance stays grounded.
    const motion=Math.min(1.45,u)-Math.min(1.45,u)**2/(2*1.45);
    walkTime=10+motion;x=575+42*motion;walk=u<1.45;
    camera=[539+51*ease(u/6),272,1.37-.12*ease(u/6)];
    look=ease(u/2);wave=.22*(ease((u-1.1)/.85)-ease((u-4.7)/.8));
  }
  camera[0]=Math.max(W/(2*camera[2]),Math.min(W-W/(2*camera[2]),camera[0]));
  c.save();c.scale(1.6,810/H);
  api.camera(c,W,H,...camera,()=>{
    c.drawImage(village?state.village:state.meadow,0,0,W,H);
    if(village)laundry(c,t);
    boy(c,x,ground,walk?walkTime:t,walk,api,wave);
    lamb(c,x+79+dx,ground+4,walk?walkTime:t,walk,hop,look);
    if(close){
      const u=t-7;
      butterfly(c,569-37*ease(u/2)+67*ease((u-2.4)/3),319-27*ease((u-2)/2)+7*Math.sin(t*3.5),t);
    }else if(!village){
      butterfly(c,383+t*17,346+9*Math.cos(t*1.7),t);
    }
    for(let i=0;i<27;i++){
      const xx=19+(i*79)%870,yy=459+(i*17)%49,s=.8+(i%5)*.18;
      flower(c,xx,yy,s,floral[i%5],2.4*Math.sin(t*2.2+i*.84));
    }
  });c.restore();
  const fade=1-Math.min(ease(t/.75),ease((30-t)/1.25));
  if(fade)rect(c,0,0,1440,810,`rgba(52,58,48,${fade})`);
}
const melody=[392,440,493.88,587.33,493.88,440,392,329.63,349.23,392,440,523.25,493.88,440,392,0,
  440,493.88,587.33,659.25,587.33,493.88,440,392,349.23,440,523.25,493.88,440,392,329.63,392];
function note(a,hz){
  return Math.min(1,a*95)*Math.exp(-a*3.1)*(Math.sin(TAU*hz*a)+.24*Math.sin(TAU*hz*2*a)+.09*Math.sin(TAU*hz*3*a));
}
function step(t,offset,period,level){
  const a=((t-offset)%period+period)%period;
  return a<.12?level*Math.min(1,110*a)*Math.exp(-35*a)*(Math.sin(TAU*(85*a+1.5*(1-Math.exp(-24*a))))+.22*Math.sin(TAU*421*a)):0;
}
function sample(t){
  let mix=0;
  for(let i=0;i<melody.length;i++){
    const a=t-(.4+i*.9);
    if(a>=0&&a<2.4&&melody[i])mix+=.13*note(a,melody[i]);
  }
  const chords=[[130.81,196],[146.83,220],[110,164.81],[130.81,196],[146.83,220],[98,146.83],[130.81,196],[130.81,196]];
  const bar=Math.floor(t/3.6);
  for(let i=Math.max(0,bar-1);i<=Math.min(bar,7);i++){
    const a=t-i*3.6,gain=ease(a/.45)*(1-ease((a-3.15)/.92));
    mix+=gain*.023*(Math.sin(TAU*chords[i][0]*a)+.66*Math.sin(TAU*chords[i][1]*a));
  }
  if(t<7||(t>=14&&t<24)){
    const u=t<7?t:t-14;
    mix+=step(u,.91*.08,.91*.5,.035)+step(u,.64*.515,.64*.5,.019);
  }
  if(t>10.17&&t<10.29)mix+=step(t,10.17,1,.062);
  for(const at of [1.8,5.1,9.4,17.25,25.7]){
    const a=t-at;
    if(a>=0&&a<.37)mix+=.032*Math.sin(Math.PI*a/.37)**2*Math.sin(TAU*(1490*a+70*a*a+16*Math.sin(12*a)));
  }
  return 1.65*mix*Math.min(1,t*2,(30-t)*1.6);
}
module.exports={width:1440,height:810,fps:24,duration:30,prepare,draw,sample};
