export class Player {
  constructor() { this.x = 0.5; this.y = 0.84; this.width = 25; this.height = 31; this.speed = 0.78; this.trail = []; }
  reset() { this.x = 0.5; this.trail.length = 0; }
  update(dt, left, right) {
    const direction = (right ? 1 : 0) - (left ? 1 : 0);
    this.x = Math.max(.055, Math.min(.945, this.x + direction * this.speed * dt));
    this.trail.push({x:this.x, y:this.y+.025, life:.24});
    if (this.trail.length > 12) this.trail.shift();
    this.trail.forEach(p => p.life -= dt);
    this.trail = this.trail.filter(p => p.life > 0);
  }
  draw(ctx, w, h, time) {
    const x=this.x*w, y=this.y*h;
    this.trail.forEach((p,i)=>{ctx.globalAlpha=p.life/.24*.25;ctx.fillStyle='#43f5ed';ctx.beginPath();ctx.arc(p.x*w,p.y*h,2+i*.12,0,Math.PI*2);ctx.fill();});
    ctx.globalAlpha=1;ctx.save();ctx.translate(x,y);
    ctx.shadowBlur=22;ctx.shadowColor='#43f5ed';ctx.fillStyle='#43f5ed';
    ctx.beginPath();ctx.moveTo(0,-18);ctx.lineTo(13,13);ctx.lineTo(0,8);ctx.lineTo(-13,13);ctx.closePath();ctx.fill();
    ctx.shadowBlur=8;ctx.fillStyle='#eaffff';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(4,5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ff4fc8';ctx.globalAlpha=.65+.25*Math.sin(time*18);ctx.beginPath();ctx.moveTo(-5,13);ctx.lineTo(0,22+Math.sin(time*20)*3);ctx.lineTo(5,13);ctx.fill();
    ctx.restore();ctx.globalAlpha=1;
  }
  bounds(w,h){return {x:this.x*w-9,y:this.y*h-12,w:18,h:24};}
}
