/*
 * Tiny sound effects made with the Web Audio API (no sound files yet).
 * Later: drop real sounds (the kids' voices!) into assets/sfx and play them here.
 */
window.BF = window.BF || {};

BF.audio = (function () {
  var ctx = null;
  var enabled = BF.storage.get('sound') !== false;

  function unlock() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { ctx = new AC(); } catch (e) { ctx = null; }
  }

  function tone(freq, dur, type, slideTo, vol) {
    if (!enabled || !ctx) return;
    var t = ctx.currentTime;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol || 0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  var sounds = {
    jump:    function () { tone(420, 0.18, 'sine', 820); },
    bump:    function () { tone(180, 0.25, 'square', 90, 0.12); },
    flag:    function () { tone(660, 0.12); setTimeout(function () { tone(880, 0.18); }, 110); },
    right:   function () { [523, 659, 784].forEach(function (f, i) { setTimeout(function () { tone(f, 0.16, 'triangle'); }, i * 110); }); },
    wrong:   function () { tone(260, 0.22, 'triangle', 200, 0.14); },
    tap:     function () { tone(600, 0.06, 'sine', null, 0.1); },
    win:     function () { [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { tone(f, 0.22, 'triangle'); }, i * 140); }); }
  };

  return {
    unlock: unlock,
    play: function (name) { if (sounds[name]) sounds[name](); },
    isOn: function () { return enabled; },
    toggle: function () { enabled = !enabled; BF.storage.set('sound', enabled); return enabled; }
  };
})();
