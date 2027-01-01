/*
 * One "action" input that works everywhere: tap/click on the play area, or
 * Space / Up arrow / W on a keyboard. Games subscribe with BF.input.onAction(fn).
 */
window.BF = window.BF || {};

BF.input = (function () {
  var listeners = [];
  var target = null;

  function fire(e) {
    BF.audio.unlock();
    for (var i = 0; i < listeners.length; i++) listeners[i](e);
  }

  function onPointer(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    fire(e);
  }

  function onKey(e) {
    if (e.repeat) return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (!target) return;
      e.preventDefault();
      fire(e);
    }
  }

  window.addEventListener('keydown', onKey);

  return {
    attach: function (el) {
      if (target) target.removeEventListener('pointerdown', onPointer);
      target = el;
      if (el) el.addEventListener('pointerdown', onPointer, { passive: false });
    },
    detach: function () { if (target) target.removeEventListener('pointerdown', onPointer); target = null; },
    onAction: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; },
    clear: function () { listeners = []; }
  };
})();
