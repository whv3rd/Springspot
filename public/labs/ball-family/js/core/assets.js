/* Loads character art once and hands back ready-to-draw images. */
window.BF = window.BF || {};

BF.assets = (function () {
  var images = {};

  function charSrc(id) { return 'assets/characters/' + id + '.svg'; }

  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { console.warn('Could not load', src); resolve(null); };
      img.src = src;
    });
  }

  return {
    charSrc: charSrc,
    loadCharacters: function () {
      return Promise.all(BF.characters.map(function (c) {
        return loadImage(charSrc(c.id)).then(function (img) { images[c.id] = img; });
      }));
    },
    character: function (id) { return images[id] || null; }
  };
})();
