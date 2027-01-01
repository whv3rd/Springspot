// Ball Family game (Springspot Labs) tests. Run with `npm test`.
// The game is plain browser scripts in public/labs/ball-family/; this loads its
// rules and question deck into a sandbox and checks them without a browser.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const gameDir = fileURLToPath(new URL('../public/labs/ball-family/', import.meta.url));
const sandbox = { Math, console };
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const file of [
  'js/config.js',
  'js/data/questions.js',
  'js/games/hill-roll/logic.js',
  'js/core/quiz.js',
]) {
  vm.runInContext(readFileSync(gameDir + file, 'utf8'), sandbox, { filename: file });
}

const { BF } = sandbox;
const L = BF.hillRollLogic;
const cfg = BF.config.hillRoll;
const RADIUS = 46;

test('every obstacle can be jumped on every hill', () => {
  const airTime = (2 * cfg.jumpPower) / cfg.gravity;
  const apex = (cfg.jumpPower * cfg.jumpPower) / (2 * cfg.gravity);
  for (let i = 0; i < cfg.sections; i++) {
    const speed = L.sectionSpeed(i, cfg);
    for (const kind of L.OBSTACLES) {
      assert.ok(apex > kind.h + RADIUS * 2 * 0.82 - RADIUS, `${kind.type} is too tall`);
      assert.ok(speed * airTime > kind.w + RADIUS * 2, `${kind.type} is too wide on hill ${i + 1}`);
    }
  }
});

test('obstacles stay inside their hill and leave room around the flags', () => {
  for (let i = 0; i < cfg.sections; i++) {
    const s = L.makeSection(i, cfg);
    assert.ok(s.obstacles.length >= 3, 'each hill has some obstacles');
    for (const o of s.obstacles) {
      assert.ok(o.x - o.w / 2 >= s.start + 700);
      assert.ok(o.x + o.w / 2 <= s.end - 450);
    }
    for (let k = 1; k < s.obstacles.length; k++) {
      const a = s.obstacles[k - 1];
      const b = s.obstacles[k];
      const gap = b.x - b.w / 2 - (a.x + a.w / 2);
      assert.ok(gap >= s.speed * cfg.minGapSeconds - 1, 'room to land and jump again');
    }
  }
});

test('a hill is laid out the same way on a retry', () => {
  assert.deepEqual(L.makeSection(2, cfg), L.makeSection(2, cfg));
});

test('the ball hits a box it touches and misses one it clears', () => {
  const box = { x: 100, w: 60, h: 40 };
  assert.ok(L.circleHitsBox(100, 46, 38, box));
  assert.ok(!L.circleHitsBox(100, 140, 38, box));
  assert.ok(!L.circleHitsBox(200, 46, 38, box));
});

test('a jump goes up and lands back on the ground', () => {
  const p = { y: 0, vy: 0, grounded: true, air: 0 };
  L.jump(p, cfg.jumpPower);
  let peak = 0;
  let landed = false;
  for (let t = 0; t < 2 && !landed; t += 1 / 60) {
    landed = L.stepPlayer(p, 1 / 60, cfg.gravity);
    peak = Math.max(peak, p.y);
  }
  assert.ok(landed && p.grounded && p.y === 0);
  assert.ok(peak > 150);
});

test('stars: 3 for a clean run, never below 1', () => {
  assert.equal(L.scoreStars(0, 0), 3);
  assert.equal(L.scoreStars(5, 0), 2);
  assert.equal(L.scoreStars(9, 3), 1);
});

test('every question has a valid answer', () => {
  for (const q of BF.questions) {
    assert.ok(q.prompt && Array.isArray(q.choices) && q.choices.length >= 2, q.prompt);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length, q.prompt);
  }
});

test('the deck only deals the chosen categories and level', () => {
  const deck = BF.quiz.makeDeck({ categories: ['math'], level: 1 });
  for (let i = 0; i < 30; i++) {
    const q = deck.next();
    assert.equal(q.category, 'math');
    assert.ok(q.level <= 1);
  }
});
