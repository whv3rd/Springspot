/*
 * Hill Roll — the pure rules (no drawing, no DOM), so they can be tested on their own.
 * World coordinates: x = distance down the hill, y = height above the ground (up is +).
 */
window.BF = window.BF || {};

BF.hillRollLogic = (function () {
  // Obstacle kinds. Every one can be jumped. Sizes in game pixels.
  var OBSTACLES = [
    { type: 'rock',  w: 62, h: 44 },
    { type: 'log',   w: 92, h: 38 },
    { type: 'bush',  w: 74, h: 58 },
    { type: 'stump', w: 50, h: 56 }
  ];

  // Small seeded random generator, so a hill looks the same when you retry it.
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sectionSpeed(index, cfg) {
    return cfg.startSpeed * Math.pow(1 + cfg.speedUpPerSection, index);
  }

  /* Lay out one hill: where it starts and ends, and its obstacles. */
  function makeSection(index, cfg, seed) {
    var start = index * cfg.sectionLength;
    var end = start + cfg.sectionLength;
    var speed = sectionSpeed(index, cfg);
    var rand = rng((seed || 1234) + index * 977);
    var obstacles = [];
    var x = start + 700;                      // a calm run-up after every flag
    var stopAt = end - 450;                   // and a clear stretch before the next one
    while (true) {
      var gap = speed * (cfg.minGapSeconds + rand() * (cfg.maxGapSeconds - cfg.minGapSeconds));
      var kind = OBSTACLES[Math.floor(rand() * OBSTACLES.length)];
      if (x + kind.w > stopAt) break;
      obstacles.push({ type: kind.type, x: x + kind.w / 2, w: kind.w, h: kind.h, hit: false, seed: rand() });
      x += kind.w + gap;
    }
    return { index: index, start: start, end: end, speed: speed, obstacles: obstacles };
  }

  /* Does a circle (the ball) touch a box (an obstacle sitting on the ground)? */
  function circleHitsBox(cx, cy, r, box) {
    var left = box.x - box.w / 2, right = box.x + box.w / 2, top = box.h, bottom = 0;
    var nx = Math.max(left, Math.min(cx, right));
    var ny = Math.max(bottom, Math.min(cy, top));
    var dx = cx - nx, dy = cy - ny;
    return dx * dx + dy * dy < r * r;
  }

  /* Move the player one step: gravity while in the air, landing on the ground. */
  function stepPlayer(p, dt, gravity) {
    var landed = false;
    if (!p.grounded) {
      p.vy -= gravity * dt;
      p.y += p.vy * dt;
      p.air += dt;
      if (p.y <= 0) { p.y = 0; p.vy = 0; p.grounded = true; landed = true; }
    }
    return landed;
  }

  function canJump(p) { return p.grounded || p.y < 6; }

  function jump(p, power) {
    p.vy = power; p.grounded = false; p.air = 0;
  }

  /* 3 stars, minus one for lots of bumps, minus one for having to restart a hill. */
  function scoreStars(totalBumps, restarts) {
    var s = 3;
    if (totalBumps > 2) s--;
    if (restarts > 0) s--;
    return Math.max(1, s);
  }

  return {
    OBSTACLES: OBSTACLES, rng: rng, sectionSpeed: sectionSpeed, makeSection: makeSection,
    circleHitsBox: circleHitsBox, stepPlayer: stepPlayer, canJump: canJump, jump: jump, scoreStars: scoreStars
  };
})();

if (typeof module !== 'undefined') module.exports = BF.hillRollLogic;
