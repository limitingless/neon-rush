export class AudioEngine{
  constructor(){this.enabled=true;this.ctx=null;this.master=null;this.musicTimer=null;this.note=0;}
  unlock(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.16;this.master.connect(this.ctx.destination);}if(this.ctx.state==='suspended')this.ctx.resume();}
  setEnabled(value){this.enabled=value;if(this.master)this.master.gain.setTargetAtTime(value ? 0.16 : 0,this.ctx.currentTime,.05);if(!value)this.stopMusic();}
  tone(freq,duration=.1,type='sine',volume=.18,delay=0){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.02);}
  effect(kind){if(!this.enabled)return;if(kind==='collect'){this.tone(660,.09,'sine',.22);this.tone(990,.13,'sine',.12,.07);}else if(kind==='hit'){this.tone(110,.3,'sawtooth',.24);this.tone(65,.35,'triangle',.2,.05);}else if(kind==='near'){this.tone(430,.08,'triangle',.1);this.tone(640,.1,'triangle',.1,.06);}else{this.tone(180,.28,'triangle',.16);this.tone(90,.4,'sawtooth',.12,.12);}}
  startMusic(){this.stopMusic();if(!this.enabled)return;const notes=[110,164.81,220,164.81,130.81,196,261.63,196];this.note=0;this.musicTimer=setInterval(()=>{if(!this.enabled||!this.ctx)return;const n=notes[this.note++%notes.length];this.tone(n,.24,'triangle',.045);if(this.note%2===0)this.tone(n*2,.12,'sine',.025,.08);},270);}
  stopMusic(){if(this.musicTimer){clearInterval(this.musicTimer);this.musicTimer=null;}}
}
