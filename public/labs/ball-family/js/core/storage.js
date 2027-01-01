/* Saves the chosen character, sound setting and best scores on this device. */
window.BF = window.BF || {};

BF.storage = (function () {
  var KEY = 'ballFamily.save.v1';
  var data = { character: null, sound: true, best: {} };

  try {
    var raw = window.localStorage.getItem(KEY);
    if (raw) data = Object.assign(data, JSON.parse(raw));
  } catch (e) { /* storage blocked (private mode, sandbox): play without saving */ }

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }

  return {
    get: function (k) { return data[k]; },
    set: function (k, v) { data[k] = v; save(); },
    best: function (gameId) { return data.best[gameId] || null; },
    recordBest: function (gameId, result) {
      var prev = data.best[gameId];
      if (!prev || result.stars > prev.stars) { data.best[gameId] = result; save(); return true; }
      return false;
    }
  };
})();
