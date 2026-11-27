// A slider-crank press. The piston stays on its vertical guide throughout the cycle.
const width = 720, height = 400, fps = 30, duration = 4;
function geometry(t) {
  const angle = 2 * Math.PI * t / duration;
  const radius = 35, rod = 110;
  const pin = {x: 330 + radius * Math.sin(angle), y: 138 + radius * Math.cos(angle)};
  const piston = {x: 330, y: pin.y + Math.sqrt(rod ** 2 - (pin.x - 330) ** 2)};
  return {pin, piston};
}
function draw(c,t) {
  const {pin,piston} = geometry(t);
  const ink = '#233746', brass = '#e3b464';
  const line = (x,y,u,v,color,w) => {
    c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  };
  const disc = (x,y,r,color) => {c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();};
  c.fillStyle='#f6efe0';c.fillRect(0,0,width,height);
  c.strokeStyle='#e2dcca';c.lineWidth=1;
  for(let x=15;x<width;x+=24)for(let y=14;y<height;y+=24)c.strokeRect(x,y,1,1);
  line(240,338,433,338,ink,12);line(255,334,255,124,ink,13);
  line(255,124,330,138,ink,15);disc(330,138,51,ink);disc(330,138,43,'#447672');
  disc(330,138,35,'#38645f');disc(330,138,7,brass);
  line(312,237,312,301,ink,6);line(348,237,348,301,ink,6);
  c.fillStyle='#809a90';c.fillRect(316,piston.y-15,28,36);
  line(pin.x,pin.y,piston.x,piston.y,ink,15);line(pin.x,pin.y,piston.x,piston.y,brass,9);
  disc(pin.x,pin.y,8,ink);disc(pin.x,pin.y,4,brass);disc(piston.x,piston.y,4,ink);
  c.fillStyle=ink;c.font='bold 22px sans-serif';c.fillText('Rotary input',59,80);c.fillText('Linear output',460,251);
  line(190,77,283,114,'#68827e',2);line(362,264,448,248,'#68827e',2);
}
module.exports={width,height,fps,duration,draw,geometry};
