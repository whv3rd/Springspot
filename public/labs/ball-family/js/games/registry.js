/*
 * The game hub. Every game registers itself here:
 *
 *   BF.registerGame({
 *     id: 'my-game', name: 'My Game', blurb: 'One line for the card',
 *     create: function (env) { return { start(), stop(), restart() }; }
 *   });
 *
 * env = { canvas, character, onFinish(result), onQuit() }
 * result = { stars: 0-3, detail: 'text for the results screen' }
 */
window.BF = window.BF || {};

BF.games = [];
BF.registerGame = function (game) { BF.games.push(game); };

// Placeholders so the hub shows what's coming. Remove or replace as games are built.
BF.comingSoon = [
  { id: 'soon-1', name: 'Coming soon', blurb: 'Game #2 — idea from the Ball family!' },
  { id: 'soon-2', name: 'Coming soon', blurb: 'Game #3 — what should it be?' }
];
