/*
 * Checkpoint questions, shared by every game.
 *   BF.quiz.makeDeck({ categories, level })  -> deck with .next()
 *   BF.quiz.ask(question, { badge, triesBeforeHint }) -> Promise<{ tries }>
 * A wrong answer never ends the game: the child keeps trying, and after a few
 * tries the right answer glows.
 */
window.BF = window.BF || {};

BF.quiz = (function () {
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rand || Math.random)() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function pool(all, opts) {
    var cats = opts.categories, lvl = opts.level || 1;
    var p = all.filter(function (q) { return (!cats || cats.indexOf(q.category) !== -1) && (q.level || 1) <= lvl; });
    return p.length ? p : all.slice();
  }

  function makeDeck(opts, all) {
    var source = pool(all || BF.questions, opts || {});
    var cards = shuffle(source);
    return {
      size: source.length,
      next: function () {
        if (!cards.length) cards = shuffle(source);
        return cards.pop();
      }
    };
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 0.9; u.pitch = 1.1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* no voice available */ }
  }

  function ask(q, opts) {
    opts = opts || {};
    var $ = BF.ui.$;
    return new Promise(function (resolve) {
      var tries = 0, done = false;
      $('q-badge').textContent = opts.badge || 'Checkpoint!';
      $('q-prompt').textContent = q.prompt;
      $('q-feedback').textContent = '';
      var box = $('q-choices');
      box.innerHTML = '';
      var buttons = q.choices.map(function (choice, i) {
        var b = document.createElement('button');
        b.className = 'btn q-choice';
        b.type = 'button';
        b.textContent = choice;
        b.onclick = function () {
          if (done || b.disabled) return;
          tries++;
          if (i === q.answer) {
            done = true;
            b.classList.add('right');
            $('q-feedback').textContent = tries === 1 ? 'Yes! Great job!' : 'You got it!';
            BF.audio.play('right');
            setTimeout(function () { BF.ui.closeModal('modal-question'); resolve({ tries: tries }); }, 1000);
          } else {
            b.classList.add('wrong');
            b.disabled = true;
            $('q-feedback').textContent = 'Not quite. Try again!';
            BF.audio.play('wrong');
            if (tries >= (opts.triesBeforeHint || 2)) buttons[q.answer].classList.add('right');
          }
        };
        box.appendChild(b);
        return b;
      });
      $('btn-read').onclick = function () { speak((q.say || q.prompt) + '. ' + q.choices.join('. ')); };
      BF.ui.openModal('modal-question');
    });
  }

  return { makeDeck: makeDeck, ask: ask, speak: speak, _pool: pool };
})();
