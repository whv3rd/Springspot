/*
 * Ball Family — app flow.
 * Title -> Pick your Ball -> Pick a game -> Play -> Results
 */
(function () {
  var ui = BF.ui, $ = ui.$;
  var selected = BF.storage.get('character');
  var currentGame = null, currentGameDef = null;

  // ---------- Title ----------
  function buildTitle() {
    $('title-lineup').innerHTML = BF.characters.map(function (c) {
      return '<img src="' + BF.assets.charSrc(c.id) + '" alt="' + c.name + '">';
    }).join('');
  }

  // ---------- Character select ----------
  function buildSelect() {
    var grid = $('char-grid');
    grid.innerHTML = '';
    BF.characters.forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'char-card' + (c.id === selected ? ' selected' : '');
      b.style.setProperty('--sel', c.color);
      b.innerHTML = '<img src="' + BF.assets.charSrc(c.id) + '" alt=""><span class="name">' + c.name + '</span><span class="tag">' + c.tag + '</span>';
      b.onclick = function () {
        selected = c.id;
        BF.audio.unlock(); BF.audio.play('tap');
        grid.querySelectorAll('.char-card').forEach(function (n) { n.classList.remove('selected'); });
        b.classList.add('selected');
        $('btn-confirm-char').disabled = false;
      };
      grid.appendChild(b);
    });
    $('btn-confirm-char').disabled = !selected;
  }

  // ---------- Game hub ----------
  function buildHub() {
    $('hub-me').src = BF.assets.charSrc(selected);
    var grid = $('game-grid');
    grid.innerHTML = '';
    BF.games.forEach(function (g) {
      var best = BF.storage.best(g.id);
      var b = document.createElement('button');
      b.className = 'game-card';
      b.innerHTML = '<div class="art"></div><h3>' + g.name + '</h3><p>' + g.blurb + '</p>' +
        (best ? '<p>Best: ' + ui.stars(best.stars, 3) + '</p>' : '');
      b.onclick = function () { BF.audio.play('tap'); startGame(g); };
      grid.appendChild(b);
    });
    BF.comingSoon.forEach(function (g) {
      var d = document.createElement('div');
      d.className = 'game-card soon';
      d.innerHTML = '<div class="art"></div><h3>' + g.name + '</h3><p>' + g.blurb + '</p>';
      grid.appendChild(d);
    });
  }

  // ---------- Play ----------
  function startGame(def) {
    stopGame();
    currentGameDef = def;
    ui.show('play');
    currentGame = def.create({
      canvas: $('game-canvas'),
      character: BF.characterById(selected),
      onFinish: showResults,
      onQuit: quitGame
    });
    currentGame.start();
  }

  function stopGame() { if (currentGame) { currentGame.stop(); currentGame = null; } }

  function quitGame() { stopGame(); ui.closeModal('modal-pause'); ui.closeModal('modal-question'); buildHub(); ui.show('games'); }

  function pauseGame() {
    if (!currentGame || ui.current() !== 'play') return;
    if ($('modal-question').classList.contains('active') || $('modal-message').classList.contains('active')) return;
    if (currentGame.pause()) { $('btn-sound').textContent = 'Sound: ' + (BF.audio.isOn() ? 'on' : 'off'); ui.openModal('modal-pause'); }
  }

  function showResults(result) {
    stopGame();
    var newBest = BF.storage.recordBest(currentGameDef.id, result);
    $('results-me').src = BF.assets.charSrc(selected);
    $('results-title').textContent = newBest && result.stars === 3 ? 'Perfect run!' : 'You made it!';
    $('results-stars').innerHTML = ui.stars(result.stars, 3);
    $('results-detail').textContent = result.detail;
    ui.show('results');
  }

  // ---------- Wiring ----------
  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (!go) return;
    BF.audio.unlock(); BF.audio.play('tap');
    var to = go.getAttribute('data-go');
    if (to === 'select') buildSelect();
    if (to === 'games') buildHub();
    ui.show(to);
  });

  $('btn-confirm-char').onclick = function () {
    if (!selected) return;
    BF.storage.set('character', selected);
    BF.audio.play('tap');
    buildHub(); ui.show('games');
  };

  $('btn-pause').onclick = pauseGame;
  $('btn-resume').onclick = function () { BF.audio.play('tap'); ui.closeModal('modal-pause'); if (currentGame) currentGame.resume(); };
  $('btn-sound').onclick = function () { var on = BF.audio.toggle(); this.textContent = 'Sound: ' + (on ? 'on' : 'off'); };
  $('btn-quit').onclick = quitGame;
  $('btn-replay').onclick = function () { BF.audio.play('tap'); if (currentGameDef) startGame(currentGameDef); };
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseGame(); });
  window.addEventListener('keydown', function (e) { if (e.code === 'Escape' || e.code === 'KeyP') pauseGame(); });

  // ---------- Boot ----------
  BF.assets.loadCharacters().then(function () {
    buildTitle();
    ui.show('title');
  });

  // Handy for testing from the browser console: BF.debug.game()
  BF.debug = { game: function () { return currentGame; }, start: function (id, charId) { selected = charId || selected || 'redy'; startGame(BF.games.find(function (g) { return g.id === (id || 'hill-roll'); })); } };
})();
