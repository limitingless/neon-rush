export class Obstacles {
  constructor(){this.items=[];this.spawnTimer=0;this.pickupTimer=1.2;}
  reset(){this.items=[];this.spawnTimer=.7;this.pickupTimer=1.1;}
  update(dt,speed,wave){
    this.spawnTimer-=dt;this.pickupTimer-=dt;
    if(this.spawnTimer<=0){this.spawnHazard();this.spawnTimer=Math.max(.34,1.05-wave*.045)*(0.78+Math.random()*.42);}
    if(this.pickupTimer<=0){this.items.push({type:'orb',x:.08+Math.random()*.84,y:-.05,r:7,passed:false});this.pickupTimer=1.35+Math.random()*1.25;}
    this.items.forEach(item=>item.y+=speed*dt*(item.type==='orb'?.82:1));
    this.items=this.items.filter(item=>item.y<1.12);
  }
  spawnHazard(){const lanes=[.13,.25,.37,.5,.63,.75,.87];const x=lanes[Math.floor(Math.random()*lanes.length)]+(Math.random()-.5)*.035;this.items.push({type:'hazard',x:Math.max(.07,Math.min(.93,x)),y:-.08,w:.075+Math.random()*.025,h:.045+Math.random()*.02,rotation:Math.random()*Math.PI});}
  draw(ctx,w,h,time){
    this.items.forEach(item=>{const x=item.x*w,y=item.y*h;
      if(item.type==='orb'){ctx.save();ctx.shadowBlur=18;ctx.shadowColor='#43f5ed';ctx.fillStyle='#43f5ed';ctx.beginPath();ctx.arc(x,y,item.r,0,Math.PI*2);ctx.fill();ctx.fillStyle='#eaffff';ctx.beginPath();ctx.arc(x-2,y-2,2,0,Math.PI*2);ctx.fill();ctx.restore();}
      else{ctx.save();ctx.translate(x,y);ctx.rotate(item.rotation+time*.5);ctx.shadowBlur=18;ctx.shadowColor='#ff4fc8';ctx.fillStyle='#ff4fc8';ctx.beginPath();ctx.moveTo(0,-item.h*h*.65);ctx.lineTo(item.w*w*.65,0);ctx.lineTo(0,item.h*h*.65);ctx.lineTo(-item.w*w*.65,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffd4f3';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
    });
  }
  check(player,w,h){
    const p=player.bounds(w,h);let collected=0,hits=0,near=0;
    this.items=this.items.filter(item=>{
      const x=item.x*w,y=item.y*h;
      if(item.type==='orb'){if(Math.hypot(p.x+p.w/2-x,p.y+p.h/2-y)<19){collected++;return false;}return true;}
      const hw=item.w*w*.48,hh=item.h*h*.55;
      const overlap=p.x<x+hw&&p.x+p.w>x-hw&&p.y<y+hh&&p.y+p.h>y-hh;
      if(overlap){hits++;return false;}
      if(!item.passed&&y>p.y-10){item.passed=true;if(Math.abs(x-(p.x+p.w/2))<hw+20)near++;}
      return true;
    });
    return {collected,hits,near};
  }
}
