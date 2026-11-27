// One record exits first. Queue position and count derive from the same event.
const width=720,height=406,fps=24,duration=4,depart=1.8;
function draw(c,t,api){
  c.fillStyle='#172b34';c.fillRect(0,0,width,height);
  c.fillStyle='#f3eee1';c.font='bold 31px sans-serif';c.fillText('First in, first out',56,81);
  const released=t>=depart;
  c.fillStyle='#acd1c4';c.font='19px sans-serif';c.fillText((released?2:3)+' waiting',56,124);
  c.strokeStyle='#5a7a76';c.lineWidth=2;
  for(const y of [187,282]){c.beginPath();c.moveTo(48,y);c.lineTo(464,y);c.stroke();}
  const shift=api.keys(t,[[0,0],[depart,0],[2.6,89]]);
  const departure=api.keys(t,[[0,0],[depart,0],[2.65,182]]);
  ['C','B','A'].forEach((label,i)=>{
    const x=166+i*89+(i===2?departure:shift);
    c.fillStyle=i===2?'#f0b66d':'#80b8ab';c.beginPath();c.roundRect(x,205,58,58,12);c.fill();
    c.fillStyle='#172b34';c.font='bold 28px sans-serif';c.fillText(label,x+19,243);
  });
  c.fillStyle='#f0b66d';c.font='17px sans-serif';c.fillText('Exit',486,168);
  c.strokeStyle='#f0b66d';c.setLineDash([3,6]);c.beginPath();c.moveTo(478,178);c.lineTo(478,285);c.stroke();c.setLineDash([]);
}
module.exports={width,height,fps,duration,draw};
