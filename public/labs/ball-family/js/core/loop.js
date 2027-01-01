/*
 * Game loop: calls update(dt) and draw() every frame. dt is in seconds and capped,
 * so a hiccup (or switching tabs) never teleports the player.
 */
window.BF = window.BF || {};

BF.createLoop = function (update, draw) {
  var running = false, last = 0, raf = 0;

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    update(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }

  return {
    start: function () { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop: function () { running = false; cancelAnimationFrame(raf); },
    isRunning: function () { return running; }
  };
};
