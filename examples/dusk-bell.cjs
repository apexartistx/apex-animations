// Dusk Bell. A woodland keeper rings in the evening. Stage coordinates are 800 by 450.
const W=800, H=450, strike=2.45, release=2.85, tau=Math.PI*2;
let Path2D;
function shape(c,d,fill,stroke,width=2) {

  const p=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(p);}
  if(stroke){c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.strokeStyle=stroke;c.stroke(p);}
}
function oval(c,x,y,rx,ry,color,angle=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fill();
}
function gradient(c,from,to,stops){
  const g=c.createLinearGradient(...from,...to);
  stops.forEach(([at,color])=>g.addColorStop(at,color));return g;
}
function landscape(api){
  Path2D=api.Path2D;
  const bg=api.createCanvas(W*2,H*2), c=bg.getContext('2d'), rng=api.mulberry32(87);
  c.scale(2,2);
  const path=(d,fill,line,w)=>shape(c,d,fill,line,w);
  c.fillStyle=gradient(c,[0,0],[50,310],[[0,'#4b87af'],[.43,'#a7b8c4'],[.77,'#f8c6a4'],[1,'#fff1c1']]);
  c.fillRect(0,0,W,H);
  const halo=c.createRadialGradient(628,154,5,628,154,130);
  halo.addColorStop(0,'#ffedbb');halo.addColorStop(.35,'rgba(255,221,161,.46)');halo.addColorStop(1,'rgba(255,227,172,0)');
  c.fillStyle=halo;c.fillRect(480,10,290,290);
  oval(c,628,154,14,14,'#fff4d2');
  // Build cloud banks from overlapping brush shapes with soft, cool undersides.
  for(const [x,y,s] of [[195,65,.83],[290,95,.48],[575,56,.75],[700,106,.42],[84,143,.62]]){
    c.save();c.translate(x,y);c.scale(s,s*.63);
    path('M -105 6 Q -93 0 -68 -1 Q -57 -15 -39 -12 Q -26 -35 -6 -24 Q 13 -63 39 -38 Q 54 -32 57 -19 Q 75 -24 84 -9 Q 108 -10 131 0 Q 76 10 5 10 Z','#fbe5d4');
    path('M -99 7 Q -53 -1 -25 2 Q -14 -11 4 -9 Q 19 -30 34 -19 Q 44 -15 47 -10 Q 72 -15 86 -5 L 125 1 Q 39 13 -99 7 Z','#dec7c7');
    path('M -7 -22 Q 13 -62 39 -38 Q 22 -45 11 -29 Z','#fff0d4');c.restore();
  }
  // Broken ridge lines and facets share the same mountain silhouettes.
  path('M 0 223 L 62 179 83 186 146 143 164 151 220 103 235 114 251 108 282 145 310 139 335 158 368 141 400 169 451 137 470 144 511 113 551 149 585 137 636 165 690 127 721 142 758 110 800 130 V 276 H 0 Z','#aaa9b7');
  path('M 145 144 L 164 152 220 103 205 133 195 136 183 158 174 157 154 179 Z M 220 103 L 235 114 251 108 245 124 229 123 218 136 222 119 212 124 Z M 451 137 L 470 145 511 113 493 139 480 144 462 164 Z M 690 127 L 696 139 678 150 669 166 651 173 Z','#eed7c6');
  path('M 0 241 Q 75 184 131 193 T 267 176 Q 314 155 350 174 T 455 181 Q 529 145 586 169 T 706 168 Q 763 146 800 158 V 280 H 0 Z','#909ead');
  path('M 0 267 Q 132 188 207 214 T 375 199 Q 472 168 530 196 T 683 191 Q 735 174 800 179 V 290 H 0 Z','#91aaa5');
  path('M 0 259 Q 191 203 282 226 T 484 216 Q 650 174 800 214 V 301 H 0 Z','#adbaa1');
  path('M 0 285 Q 140 215 267 239 T 466 229 Q 591 202 653 209 Q 732 211 800 195 V 319 H 0 Z','#829a83');
  path('M 120 262 Q 216 227 302 245 L 326 250 Q 233 233 151 265 Z M 485 237 Q 550 214 632 217 L 610 224 Q 555 222 505 244 Z','#c6c696');
  // Tree stands follow the contours of the distant foothills. Group marks into crowns.
  for(let stand=0;stand<17;stand++){
    const baseX=stand*53-12,baseY=207+9*Math.sin(stand*.86);
    for(let j=0;j<46;j++){
      const x=baseX+rng()*38,y=baseY+5*Math.sin((x-baseX)/37*Math.PI)+rng()*3;
      const h=2.5+rng()*4;
      path(`M ${x-1.7} ${y} l 1.7 -${h} l 1.8 ${h} Z`,['#8ea29b','#8d9e98','#9cab9c'][j%3]);
    }
  }

  for(let i=0;i<32;i++){
    const x=130+rng()*193,y=241+.00048*(x-223)**2+rng()*10,s=.34+rng()*.48;
    c.save();c.translate(x,y);c.scale(s,s);
    path('M -7 -6 H 7 V 3 H -7 Z','#e8d2ad');path('M -10 -6 L -3 -13 8 -12 12 -6 Z','#a16e61');
    path('M 5 -5 H 9 V 3 H 5 Z','#ad9990');path('M -4 -4 H -1 V -1 H -4 Z M 1 -2 H 3 V 3 H 1 Z','#87776d');c.restore();
  }
  path('M 0 285 Q 148 246 290 271 T 542 249 Q 650 224 800 241 V 450 H 0 Z',gradient(c,[0,245],[0,397],[[0,'#83a267'],[.42,'#819354'],[1,'#394e4d']]));
  path('M 335 450 Q 394 386 488 350 Q 605 310 621 288 Q 634 273 681 263 Q 647 278 647 289 Q 644 317 569 354 Q 482 402 465 450 Z','#b5a380');
  for(let i=0;i<480;i++){
    const x=rng()*800,y=280+rng()*170;
    oval(c,x,y,1+rng()*6,.4+rng()*.7,rng()>.5?'#a9af87':'#617a67');
  }
  // Near trees frame the focal pair. Moss, bark and leaves have distinct mark shapes.
  for(const [x,flip] of [[72,1],[755,-1]]){
    c.save();c.translate(x,0);c.scale(flip,1);
    path('M -48 404 Q -2 282 -8 168 Q -14 74 -67 -20 L -24 -20 Q 7 59 10 118 Q 49 64 99 43 Q 129 24 149 -6 L 164 -8 Q 142 36 108 55 Q 41 87 23 156 Q 25 297 5 369 L 31 383 Q -12 377 -48 404 Z','#474f50');
    path('M -23 -10 Q 7 66 10 119 L 16 145 Q 22 104 72 71 Q 23 110 20 157 Q 25 272 6 356 L -4 368 Q 14 263 10 176 Q 4 81 -23 -10 Z','#838070');
    for(let i=0;i<150;i++){
      const a=rng()*Math.PI,b=rng()*163,x1=Math.cos(a)*b,y1=27+Math.sin(a)*b*.41;
      oval(c,x1,y1,7+rng()*12,3+rng()*5,['#3f5855','#50645c','#637760','#858b67'][i%4],rng()-.5);
    }
    c.restore();
  }
  path('M 552 365 L 558 100 L 579 99 L 577 367 Z','#745949','#504445',1.3);
  path('M 573 102 L 579 99 L 577 367 L 571 365 Z','#c79564');
  path('M 557 157 L 505 103 L 514 98 L 565 140 Z','#886b56','#504445',1.3);
  path('M 463 93 Q 515 83 588 89 L 587 101 L 465 105 Z','#b78b64','#504445',1.4);
  path('M 464 93 Q 519 84 587 89 L 586 92 Q 521 89 467 98 Z','#eed0a0');
  for(let i=0;i<17;i++){
    const x=560+rng()*13,y=120+rng()*210;
    path(`M ${x} ${y} q -2 11 -1 21`,null,'#997459',.7);
  }
  for(const [x,y] of [[568,97],[565,146]]){oval(c,x,y,2.9,2.9,'#483f3c');oval(c,x+.7,y-.8,.9,.6,'#e5bc82');}
  for(let i=0;i<240;i++){
    const x=rng()*800,y=330+rng()*123;
    if(x>310&&x<595&&y<370)continue;
    const h=4+(y-330)*.1*rng();
    path(`M ${x} ${y} q -1 -${h} -5 -${h+2} q 1 6 5 ${h+2} Z`,i%2?'#587460':'#899370');
    if(i%7===0){oval(c,x-5,y-h-2,2.5,1.6,'#efe1a8',-.4);oval(c,x-6,y-h-3,.8,.8,'#f6b875');}
  }
  // Meadow banks grow in clumps with a sunlit upper shoulder and shaded roots.
  for(const [cx,cy,rx,ry] of [[74,302,93,30],[198,287,64,19],[298,299,39,12],[651,285,78,18],[749,273,76,26],[237,374,70,19],[694,367,84,23],[141,404,88,28],[627,409,68,20]]){
    oval(c,cx,cy,rx*.96,ry*.91,'#527249');
    const bank=['#436951','#56814d','#7e9e50','#adc265'];
    for(let i=0;i<195;i++){
      const a=rng()*tau,rad=Math.sqrt(rng()),dx=rx*rad*Math.cos(a),dy=ry*rad*Math.sin(a);
      const light=(dx/rx-dy/ry)*.45+rng()*.62;
      const tone=light<-.14?0:light<.28?1:light<.70?2:3;
      oval(c,cx+dx,cy+dy,2+rng()*3.8,1.3+rng()*2.5,bank[tone],rng()*2);
    }
    const blossoms=['#f7bf6b','#ef8f82','#f5c7cb','#c6a8d6','#f9e4ac'];
    for(let i=0;i<31;i++){
      const a=rng()*tau,r=Math.sqrt(rng()),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;
      const size=(cy>330?1.3:.75)*(.65+rng()*.65);
      const petal=blossoms[Math.floor(rng()*blossoms.length)];
      path(`M ${x} ${y+5*size} Q ${x-1} ${y+2*size} ${x} ${y}`,null,'#507249',.7);
      for(let j=0;j<5;j++){const angle=j*tau/5;oval(c,x+Math.cos(angle)*1.5*size,y+Math.sin(angle)*1.3*size,1.6*size,1.05*size,petal,angle);}
      oval(c,x,y,.8*size,.75*size,'#fbb650');
    }
  }

  // Fine paper grain is fixed in scene coordinates, preserving clean movement.
  for(let i=0;i<18000;i++){
    const x=rng()*W,y=rng()*H;
    oval(c,x,y,.25+rng()*.48,.32,i%2?'rgba(251,232,204,.14)':'rgba(87,70,79,.09)');
  }  return bg;
}
function performance(t,api){
  const pull=api.keys(t,[[0,0],[1.95,0],[strike,15],[release,0]]);
  const ring={x:476,y:242+pull};
  const reach=api.keys(t,[[0,0],[.75,0],[1.92,1],[release,1],[3.85,0]]);
  const paw={x:api.lerp(427,ring.x,reach),y:api.lerp(291,ring.y,reach)};
  return {ring,paw,lean:reach*4,pull};
}
function keeper(c,t,api,p){
  const ink='#523940', fur='#e78a43', cream='#fff0cd';
  const path=(d,f,s,w)=>shape(c,d,f,s,w);
  // Low amber light from screen right, cool bounce from the field.
  oval(c,389,354,41,4,'rgba(57,46,62,.26)',.04);
  oval(c,403,353,23,2,'rgba(37,41,46,.43)');
  c.save();c.translate(391,328);c.rotate(.04*Math.sin(t*2.6));c.translate(-391,-328);
  path('M 402 326 C 373 341 347 327 329 307 L 331 313 L 313 294 Q 308 315 316 325 L 311 322 Q 324 351 347 353 L 342 355 Q 380 362 402 339 Z',fur,ink,1.6);
  path('M 318 319 Q 343 347 367 344 Q 388 346 400 332 L 398 340 Q 376 361 344 354 L 350 352 Q 326 349 318 326 Z','#b75d43');
  path('M 313 295 Q 319 306 330 313 L 329 308 L 345 324 L 337 322 L 344 334 L 331 329 L 330 334 Q 316 326 314 316 Z',cream);
  path('M 334 316 Q 353 336 375 336',null,'#ffbf70',1.6);c.restore();
  for(const [x,y] of [[383,0],[412,1]]){
    c.save();c.translate(x,y);
    path('M 1 319 L 13 319 L 13 337 Q 12 342 18 345 Q 24 346 22 351 Q 16 354 -3 353 L -3 346 Z','#644854',ink,1.5);
    path('M -1 340 L 13 337 L 14 341 L -2 345 Z','#b58464');
    path('M -3 350 Q 12 352 22 348 L 22 352 Q 13 355 -3 353 Z','#3e3542');c.restore();
  }
  path('M 384 249 Q 403 239 421 251 Q 422 282 430 305 L 437 324 Q 413 337 370 327 Q 380 296 381 267 Z','#288c85','#35444e',2);
  path('M 383 263 Q 385 280 395 284 L 390 302 L 398 294 L 391 323 Q 407 329 435 322 L 437 325 Q 404 338 370 327 Q 380 293 383 263 Z','#32696f');
  path('M 414 255 Q 421 260 422 280 L 428 302 L 424 299 L 419 280 Z','#80c8a6');
  path('M 373 323 Q 405 334 434 321 L 435 325 Q 406 337 372 327 Z','#e4b773');
  path('M 376 300 L 391 302 L 388 314 Q 381 317 375 310 Z','#4c9a8c','#366568',.9);
  path('M 381 278 Q 386 284 392 284 M 416 289 L 424 314',null,'#477b77',1.3);
  c.save();c.translate(p.lean,-p.lean*.4);
  path('M 383 250 Q 376 265 363 274 L 368 275 L 364 280 Q 382 276 394 258 Z','#bd4542',ink,1.3);
  path('M 373 216 L 365 181 Q 379 187 394 202 Q 402 198 409 201 L 406 197 L 415 201 L 418 202 L 431 180 Q 437 197 435 215 Q 438 225 448 231 L 455 234 Q 452 247 430 254 Q 401 268 378 249 L 365 249 L 370 242 L 359 243 L 367 234 L 361 232 Z',fur,ink,1.8);
  path('M 365 182 L 374 211 L 383 208 L 376 198 Z M 431 182 L 433 212 L 426 204 Z','#743f49');
  path('M 370 190 L 378 206 L 382 203 Z M 431 190 L 427 203 L 432 206 Z','#dc9382');
  path('M 369 214 Q 374 215 382 209 L 388 214 Q 378 225 383 233 L 391 232 L 386 241 L 394 246 Q 383 248 375 244 L 364 247 L 371 239 L 363 241 L 370 234 L 364 232 Z','#bc6750');
  path('M 372 236 Q 381 236 390 229 L 389 235 L 398 231 Q 406 242 419 238 Q 435 229 452 233 Q 451 249 426 255 Q 401 265 379 249 L 368 248 L 376 242 L 366 244 Z',cream);
  path('M 374 244 Q 390 249 402 248 Q 424 257 447 243 Q 441 255 417 258 Q 392 263 378 249 L 369 248 Z','#e2ba9d');
  path('M 393 205 Q 401 200 414 204 M 433 204 Q 432 215 441 225',null,'#ffd08a',1.8);
  const blink=Math.min(1,Math.min(Math.abs(t-.64),Math.abs(t-3.45))/.10);
  c.save();c.translate(419,222);c.scale(1,Math.max(.09,blink));
  path('M -7 1 Q -4 -10 4 -7 Q 9 -5 7 1 Q 1 7 -6 5 Z','#fff4d8','#684141',.9);
  oval(c,2,-1,4.4,6,'#79502d');oval(c,3,-1.6,2.3,4.5,'#342f38');oval(c,4,-4,1.55,1.65,'#fffbed');oval(c,1,2.2,1,.7,'#edc36d');
  path('M -8 2 Q -5 -9 3 -8 Q 7 -8 9 -5 Q 4 -7 0 -5 Q -4 -4 -8 2 Z',ink);c.restore();
  path('M 412 212 Q 417 207 424 211',null,ink,1.5);
  oval(c,451,234,4,2.6,ink,-.13);oval(c,452,233,1.4,.55,'#c49486');
  path('M 432 245 Q 437 247 443 242',null,ink,1.1);
  for(const [x,y] of [[431,238],[436,237],[434,240]])oval(c,x,y,.7,.6,'#ac775f');
  path('M 377 249 Q 400 259 421 249 L 425 255 Q 403 269 378 258 Z','#d75445',ink,1.4);
  path('M 382 255 Q 400 263 418 256 L 412 261 Q 396 267 381 258 Z','#983e46');
  path('M 395 255 Q 409 255 420 251',null,'#ffac74',1.3);c.restore();

  const root={x:409+p.lean,y:267}, {joint,tip}=api.limb(root,p.paw,42,39,1);
  function sleeve(a,b,base,end,fill,shadow){
    const dx=b.x-a.x,dy=b.y-a.y;
    c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(dy,dx));const len=Math.hypot(dx,dy);
    path(`M -2 -${base} Q ${len*.5} -${base+1} ${len} -${end} L ${len+2} ${end} Q ${len*.48} ${base+2} -2 ${base} Q -8 0 -2 -${base} Z`,fill,'#375453',1.1);
    path(`M -2 1 Q ${len*.5} ${base*.6} ${len} 0 L ${len+1} ${end} Q ${len*.5} ${base+1} -1 ${base} Z`,shadow);c.restore();
  }
  sleeve(root,joint,8,6.8,'#469e90','#367770');
  sleeve(joint,tip,7,4.8,'#63b9a1','#3b8c83');
  oval(c,tip.x,tip.y,5.7,4.6,'#664243',-.2);oval(c,tip.x+.5,tip.y-.7,5,3.6,'#e69858',-.2);
  path(`M ${tip.x-2} ${tip.y-2} q 2 -2 5 -1`,null,'#ffe0a4',1);
}
function draw(c,t,api,bg){
  const p=performance(t,api),age=Math.max(0,t-strike);
  const swing=Math.sin(age*13)*Math.exp(-age*2.2)*.22;
  c.scale(2,2);
  const zoom=api.keys(t,[[0,1.21],[1,1.24],[2.3,1.48],[4.5,1.48],[6,1.32]]);
  api.camera(c,W,H,417+22*(zoom-1.21)/.27,222,zoom,()=>{
    c.drawImage(bg,0,0,W,H);
    c.save();c.translate(476,103);c.rotate(swing);
    shape(c,'M 0 0 V 17',null,'#50443b',3);
    oval(c,0,64,6,8,'#654438');
    shape(c,'M -21 58 Q -11 51 -12 34 Q -11 17 0 16 Q 13 18 13 35 Q 13 49 23 58 L 24 62 Q 0 69 -23 62 Z',gradient(c,[-20,0],[21,0],[[0,'#86553c'],[.4,'#ecc885'],[.68,'#c39053'],[1,'#85553d']]),'#604635');
    shape(c,'M -17 56 Q 2 61 19 56',null,'#f2d595',2);c.restore();
    shape(c,`M ${476-55*Math.sin(swing)} ${165+p.pull*.1} Q 480 203 ${p.ring.x} ${p.ring.y-5}`,null,'#dbc28e',2);
    c.beginPath();c.ellipse(p.ring.x,p.ring.y,5,7,0,0,tau);c.strokeStyle='#ebb86e';c.lineWidth=2.6;c.stroke();
    keeper(c,t,api,p);
    // Drifting blue wings cross the field after the chime.
    if(t>2.72){
      const flight=t-2.72,x=525-17*flight,y=286-7*flight+4*Math.sin(4*flight);
      const span=.9+2.9*Math.abs(Math.sin(12*flight));
      oval(c,x-1.2,y-1.6,span,2.4,'#5998aa',-.68);
      oval(c,x+1.8,y-2.1,span,2.7,'#9ccbbd',.63);
      oval(c,x,y,.6,1.7,'#4c5e61',.15);
    }


    for(let i=0;i<16;i++){
      const x=(i*79+18*Math.sin(t*.7+i))%W,y=270+38*Math.sin(i*8+t*.8);
      oval(c,x,y,1.5,1.5,'rgba(255,223,143,'+(.28+.22*Math.sin(t*2+i))+')');
    }
  });
}
function sample(t){
  const envelope=Math.min(1,t*3,(6-t)*3);
  let value=.016*Math.sin(t*tau*146.83)+.009*Math.sin(t*tau*220);
  for(const [at,hz] of [[.18,392],[.74,493.88],[1.34,587.33],[3.62,493.88],[4.32,392],[5.05,293.66]]){
    const a=t-at;if(a>=0)value+=.10*Math.min(1,a*80)*Math.exp(-a*3.5)*(Math.sin(tau*hz*a)+.26*Math.sin(tau*hz*2*a));
  }
  const a=t-strike;
  if(a>=0)value+=.19*Math.min(1,a*300)*Math.exp(-a*2.1)*(Math.sin(tau*784*a)+.38*Math.sin(tau*1574*a)+.2*Math.sin(tau*2110*a));
  return value*envelope;
}
module.exports={width:W*2,height:H*2,fps:24,duration:6,prepare:landscape,draw,sample,performance,strike,release};
