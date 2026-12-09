import {Player} from './player.js';
import {Obstacles} from './obstacles.js';
import {Particles} from './particles.js';

export class Game{
  constructor(canvas,callbacks={}){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.cb=callbacks;this.player=new Player();this.obstacles=new Obstacles();this.particles=new Particles();this.state='menu';this.score=0;this.best=Number(localStorage.getItem('neon-rush-best')||0);this.wave=1;this.multiplier=1;this.energy=0;this.elapsed=0;this.left=false;this.right=false;this.last=0;this.raf=0;this.stars=Array.from({length:75},()=>({x:Math.random(),y:Math.random(),z:.2+Math.random()*.8}));this.loop=this.loop.bind(this);}
  resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.max(1,Math.floor(r.width*d));this.canvas.height=Math.max(1,Math.floor(r.height*d));this.ctx.setTransform(d,0,0,d,0,0);this.width=r.width;this.height=r.height;this.render();}
  setInput(left,right){this.left=left;this.right=right;}
  snapshot(){return {score:this.score,best:this.best,wave:this.wave,multiplier:this.multiplier};}
  start(){cancelAnimationFrame(this.raf);this.state='running';this.score=0;this.wave=1;this.multiplier=1;this.energy=0;this.elapsed=0;this.player.reset();this.obstacles.reset();this.particles.reset();this.last=performance.now();this.cb.onUpdate?.(this.snapshot());this.cb.onState?.('running');this.raf=requestAnimationFrame(this.loop);}
  pause(){if(this.state!=='running')return;this.state='paused';cancelAnimationFrame(this.raf);this.cb.onState?.('paused');}
  togglePause(){if(this.state==='running'){this.pause();return;}if(this.state==='paused'){this.state='running';this.last=performance.now();this.cb.onState?.('running');this.raf=requestAnimationFrame(this.loop);}}
  toMenu(){cancelAnimationFrame(this.raf);this.state='menu';this.cb.onState?.('menu');}
  loop(now){if(this.state!=='running')return;const dt=Math.min((now-this.last)/1000,.035);this.last=now;this.update(dt);this.render(now/1000);this.raf=requestAnimationFrame(this.loop);}
  update(dt){this.elapsed+=dt;this.wave=1+Math.floor(this.elapsed/18);const speed=.24+Math.min(.36,this.elapsed*.0035);this.score+=dt*(10+this.wave*2);this.player.update(dt,this.left,this.right);this.obstacles.update(dt,speed,this.wave);this.particles.update(dt);const result=this.obstacles.check(this.player,this.width,this.height);
    if(result.collected){this.energy+=result.collected;this.multiplier=Math.min(8,1+Math.floor(this.energy/4));this.score+=100*this.multiplier*result.collected;this.cb.onCollect?.();this.particles.burst(this.player.x*this.width,this.player.y*this.height,'#43f5ed',14);}
    if(result.near){this.score+=75*this.multiplier;this.cb.onNearMiss?.();this.particles.burst(this.player.x*this.width,this.player.y*this.height,'#ffd16a',8);}
    if(result.hits){this.cb.onHit?.();this.end();return;}
    this.score=Math.floor(this.score);this.cb.onUpdate?.(this.snapshot());
  }
  end(){this.state='over';const newBest=this.score>this.best;if(newBest){this.best=this.score;localStorage.setItem('neon-rush-best',String(this.best));}this.cb.onUpdate?.(this.snapshot());this.cb.onGameOver?.({score:this.score,best:this.best,newBest});}
  render(time=performance.now()/1000){const c=this.ctx,w=this.width||this.canvas.clientWidth,h=this.height||this.canvas.clientHeight;if(!w||!h)return;c.clearRect(0,0,w,h);const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#0a1026');bg.addColorStop(1,'#090b19');c.fillStyle=bg;c.fillRect(0,0,w,h);
    c.strokeStyle='#27375b55';c.lineWidth=1;for(let x=0;x<w;x+=w/8){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=h/12){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
    this.stars.forEach(s=>{s.y+=(this.state==='running'?.035*s.z:0.006*s.z);if(s.y>1)s.y=0;c.globalAlpha=.25+s.z*.5;c.fillStyle='#c8eaff';c.fillRect(s.x*w,s.y*h,1+s.z,1+s.z);});c.globalAlpha=1;
    c.strokeStyle='#43f5ed22';c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.5,h);c.stroke();
    this.obstacles.draw(c,w,h,time);this.player.draw(c,w,h,time);this.particles.draw(c);
    if(this.state==='running'){c.fillStyle='#43f5ed';c.globalAlpha=.25;c.fillRect(0,h-2,w,2);c.globalAlpha=1;}
  }
}
