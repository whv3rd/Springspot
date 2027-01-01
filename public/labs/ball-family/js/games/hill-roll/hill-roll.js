/*
 * Hill Roll — game #1.
 * Roll down the hill, tap to jump over bumps. Every flag is a checkpoint:
 * answer the question to start the next hill. Reach the finish line to win.
 *
 * Modes: ready -> running -> (question -> running)... -> finished
 *        running -> crashed (out of hearts) -> running (same hill again)
 *        any -> paused -> back
 */
(function () {
  var L = BF.hillRollLogic;
  var RADIUS = 46;        // ball size in game pixels
  var FEET_Y = 278;       // where the feet are in the 240x300 art

  function create(env) {
    var cfg = BF.config.hillRoll;
    var canvas = env.canvas, ctx = canvas.getContext('2d');
    var ch = env.character;
    var scale = RADIUS / ch.body.r;
    var view = { W: 1280, H: 720, scale: 1, dpr: 1 };
    var deck = BF.quiz.makeDeck({ categories: cfg.questionCategories, level: cfg.questionLevel });
    var look = {
      img: BF.assets.character(ch.id), character: ch, scale: scale, radius: RADIUS,
      rollStyle: cfg.rollStyle, spinAmount: cfg.spinAmount,
      bodyHeight: cfg.rollStyle === 'tumble' ? (FEET_Y - ch.body.y) * scale : RADIUS,
      airTime: 2 * cfg.jumpPower / cfg.gravity,
      slope: cfg.slopeDegrees * Math.PI / 180,
      sections: cfg.sections, sectionLength: cfg.sectionLength, groundAt: 0.66
    };
    var st = null, pausedFrom = null, unsub = null;
    var loop = BF.createLoop(update, draw);
    var hint = BF.ui.$('tap-hint');

    function resize() {
      var cw = canvas.clientWidth || window.innerWidth, chh = canvas.clientHeight || window.innerHeight;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var s = Math.min(chh / 720, cw / 760);        // always show at least 760 game pixels across
      view.W = cw / s; view.H = chh / s; view.scale = s; view.dpr = dpr;
      look.groundAt = view.H > view.W ? 0.6 : 0.66;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(chh * dpr);
    }

    function newRun() {
      st = { mode: 'ready', t: 0, totalBumps: 0, restarts: 0, firstTry: 0, asked: 0, particles: [] };
      startSection(0);
      hint.textContent = 'Tap to start rolling!';
      hint.classList.remove('hide');
    }

    function startSection(i) {
      st.section = i;
      st.sec = L.makeSection(i, cfg);
      st.nextSec = i + 1 < cfg.sections ? L.makeSection(i + 1, cfg) : null;   // drawn ahead of the flag
      st.speed = st.sec.speed;
      st.cur = st.speed;
      st.player = { x: st.sec.start, y: 0, vy: 0, grounded: true, invuln: 0, air: 0 };
      st.hearts = cfg.hearts;
      BF.ui.setHearts(st.hearts, cfg.hearts);
      hud();
    }

    function hud() {
      var label = st.section === cfg.sections - 1 ? 'Last hill!' : 'Hill ' + (st.section + 1) + ' of ' + cfg.sections;
      BF.ui.setHud(label, (st.player.x - st.sec.start) / cfg.sectionLength);
    }

    function puff(x, y, n, kind) {
      for (var i = 0; i < n; i++) {
        var life = 0.5 + Math.random() * 0.6;
        st.particles.push({
          kind: kind || 'dust', x: x, y: y, vx: (Math.random() - 0.5) * 260, vy: 80 + Math.random() * 260,
          life: life, max: life, size: 5 + Math.random() * 6, spin: (Math.random() - 0.5) * 20,
          color: ['#E53935', '#1E88E5', '#FDD835', '#43A047', '#8E44AD', '#FB8C00'][i % 6]
        });
      }
    }

    function updateParticles(dt) {
      st.particles = st.particles.filter(function (q) {
        q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy -= (q.kind === 'confetti' ? 300 : 500) * dt;
        return q.life > 0;
      });
    }

    function update(dt) {
      st.t += dt;
      updateParticles(dt);
      if (st.mode !== 'running') return;
      var p = st.player;
      st.cur += (st.speed - st.cur) * Math.min(1, dt * 2.5);     // recover speed after a bump
      p.x += st.cur * dt;
      if (L.stepPlayer(p, dt, cfg.gravity)) puff(p.x, 0, 5);
      if (p.invuln > 0) p.invuln -= dt;

      var cy = look.bodyHeight + p.y;
      for (var i = 0; i < st.sec.obstacles.length; i++) {
        var o = st.sec.obstacles[i];
        if (o.hit || Math.abs(o.x - p.x) > 160) continue;
        if (p.invuln <= 0 && L.circleHitsBox(p.x, cy, RADIUS * 0.82, o)) { bump(o); break; }
      }
      if (p.x >= st.sec.end) { p.x = st.sec.end; reachFlag(); }
      hud();
    }

    function bump(o) {
      var p = st.player;
      o.hit = true;
      st.hearts--; st.totalBumps++;
      p.invuln = 1.3;
      st.cur = st.speed * 0.35;
      BF.audio.play('bump');
      BF.ui.setHearts(st.hearts, cfg.hearts);
      puff(o.x, o.h, 6, 'star');
      if (st.hearts <= 0) {
        st.mode = 'crashed';
        setTimeout(function () {
          BF.ui.message('Oops!', 'Out of hearts. Let\'s try that hill again!', 'Try again').then(function () {
            st.restarts++;
            startSection(st.section);
            st.mode = 'running';
          });
        }, 600);
      } else {
        BF.ui.toast(['Bonk!', 'Oof!', 'Bump!'][st.totalBumps % 3], 800);
      }
    }

    function reachFlag() {
      var i = st.section;
      BF.audio.play('flag');
      puff(st.player.x, 120, 36, 'confetti');
      if (i === cfg.sections - 1) return finish();
      st.mode = 'question';
      BF.ui.toast('Checkpoint!', 900);
      setTimeout(function () {
        BF.quiz.ask(deck.next(), { badge: 'Checkpoint ' + (i + 1), triesBeforeHint: cfg.triesBeforeHint }).then(function (r) {
          st.asked++;
          if (r.tries === 1) st.firstTry++;
          startSection(i + 1);
          st.mode = 'running';
          BF.ui.toast(i + 1 === cfg.sections - 1 ? 'Last hill!' : 'Hill ' + (i + 2) + '!', 1000);
        });
      }, 900);
    }

    function finish() {
      st.mode = 'finished';
      BF.audio.play('win');
      BF.ui.toast('You did it!', 1400);
      var stars = L.scoreStars(st.totalBumps, st.restarts);
      var detail = 'Bumps: ' + st.totalBumps + '  \u00B7  Questions right on the first try: ' + st.firstTry + ' of ' + st.asked;
      setTimeout(function () { env.onFinish({ stars: stars, detail: detail }); }, 1600);
    }

    function onAction() {
      if (!st) return;
      if (st.mode === 'ready') {
        st.mode = 'running';
        hint.textContent = 'Tap to jump!';
        setTimeout(function () { hint.classList.add('hide'); }, 2500);
        return;
      }
      if (st.mode === 'running' && L.canJump(st.player)) {
        L.jump(st.player, cfg.jumpPower);
        BF.audio.play('jump');
      }
    }

    function draw() {
      ctx.setTransform(view.dpr * view.scale, 0, 0, view.dpr * view.scale, 0, 0);
      BF.hillRollRender.draw(ctx, view, st, look);
    }

    return {
      start: function () {
        resize();
        window.addEventListener('resize', resize);
        BF.input.attach(canvas);
        unsub = BF.input.onAction(onAction);
        newRun();
        loop.start();
      },
      stop: function () {
        loop.stop();
        BF.input.detach();
        if (unsub) unsub();
        window.removeEventListener('resize', resize);
        hint.classList.add('hide');
      },
      restart: function () { newRun(); },
      pause: function () {
        if (!st || st.mode === 'paused' || st.mode === 'finished') return false;
        pausedFrom = st.mode; st.mode = 'paused'; return true;
      },
      resume: function () { if (st && st.mode === 'paused') st.mode = pausedFrom || 'running'; },
      // for automated tests
      _state: function () { return st; }
    };
  }

  BF.registerGame({
    id: 'hill-roll',
    name: 'Hill Roll',
    blurb: 'Roll down the hill, jump the bumps, and answer a question at every flag.',
    create: create
  });
})();
