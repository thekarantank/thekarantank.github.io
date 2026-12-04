(() => {
  const button = document.getElementById('sound-toggle');
  const status = document.getElementById('sound-status');
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!button || !Audio) return;
  button.hidden = false;
  let ctx, master, timer;
const startSound=()=>{if(ctx)return;ctx=new Audio();master=ctx.createGain();master.gain.value=.065;master.connect(ctx.destination);let step=0;const bass=[55,55,49,65.41,55,73.42,65.41,49],lead=[220,261.63,293.66,329.63,293.66,261.63,220,196];const voice=(freq,duration,type,level)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();osc.type=type;osc.frequency.value=freq;filter.type='lowpass';filter.frequency.value=900;gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(level,ctx.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);osc.connect(filter);filter.connect(gain);gain.connect(master);osc.start();osc.stop(ctx.currentTime+duration+.04)};const play=()=>{const i=step++%bass.length;voice(bass[i],.7,'triangle',.28);voice(lead[i],.28,'sine',.12);if(i%2===0)voice(lead[(i+2)%lead.length]/2,.35,'square',.05)};play();timer=setInterval(play,360);};
  function stopSound() {
    clearInterval(timer);
    if (ctx) { void ctx.close().catch(() => {}); ctx = null; }
    button.setAttribute('aria-pressed', 'false');
  }
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      if (ctx) { stopSound(); status.textContent = 'Soundtrack off.'; }
      else { startSound(); await ctx.resume(); button.setAttribute('aria-pressed', 'true'); status.textContent = 'Soundtrack on.'; }
    } catch { stopSound(); status.textContent = 'Soundtrack unavailable.'; }
    finally { button.disabled = false; }
  });
})();
