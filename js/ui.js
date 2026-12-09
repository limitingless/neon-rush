const format=n=>String(Math.floor(n||0)).padStart(6,'0');
export class UI{
  constructor(){this.el=id=>document.getElementById(id);this.soundEnabled=true;}
  bind(actions){this.actions=actions;this.el('start-button').addEventListener('click',actions.start);this.el('retry-button').addEventListener('click',actions.retry);this.el('resume-button').addEventListener('click',actions.pause);}
  update(s){['best-top','side-best','best-card'].forEach(id=>this.el(id).textContent=format(s.best));this.el('side-score').textContent=format(s.score);this.el('hud-score').textContent=format(s.score);this.el('side-wave').textContent=String(s.wave).padStart(2,'0');this.el('hud-wave').textContent=String(s.wave).padStart(2,'0');this.el('hud-multiplier').textContent='x'+s.multiplier;}
  show(id){['start-overlay','pause-overlay','gameover-overlay'].forEach(key=>this.el(key).classList.toggle('hidden',key!==id));}
  setStatus(text){this.el('status-label').textContent=text;}
  gameOver(r){this.el('final-score').textContent=format(r.score);this.el('final-best').textContent=format(r.best);this.el('new-best').classList.toggle('hidden',!r.newBest);this.show('gameover-overlay');this.setStatus('SIGNAL LOST');}
  toggleSound(){this.soundEnabled=!this.soundEnabled;this.el('sound-icon').textContent=this.soundEnabled?'♫':'♪̸';this.el('sound-toggle').setAttribute('aria-label',this.soundEnabled?'Mute sound':'Enable sound');this.actions.sound(this.soundEnabled);}
}
