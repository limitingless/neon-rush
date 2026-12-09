export class Particles{
  constructor(){this.items=[];}
  burst(x,y,color,count=16){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=35+Math.random()*170;this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.55,max:.9,size:1+Math.random()*3,color});}}
  update(dt){this.items.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;p.vy*=.98;p.life-=dt;});this.items=this.items.filter(p=>p.life>0);}
  draw(ctx){this.items.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.shadowBlur=10;ctx.shadowColor=p.color;ctx.fillRect(p.x,p.y,p.size,p.size);});ctx.globalAlpha=1;ctx.shadowBlur=0;}
  reset(){this.items=[];}
}
