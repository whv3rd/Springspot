/*
 * Ball Family — game settings.
 * This is the one file to tweak difficulty. Change a number, refresh the page.
 */
window.BF = window.BF || {};

BF.config = {
  hillRoll: {
    sections: 4,              // how many hills (a checkpoint question sits at the end of each, except the last)
    sectionLength: 4200,      // distance of one hill, in game pixels
    startSpeed: 360,          // pixels per second on hill 1
    speedUpPerSection: 0.12,  // each hill is 12% faster than the one before
    hearts: 3,                // bumps allowed per hill before you restart that hill
    slopeDegrees: 8,          // how steep the hill looks
    gravity: 2600,
    jumpPower: 980,
    // Space between obstacles, in seconds of travel (more = easier)
    minGapSeconds: 1.15,
    maxGapSeconds: 2.1,
    // 'spin' = the whole ball rolls; 'tumble' = wobbles on its feet and flips when it jumps
    rollStyle: 'spin',
    spinAmount: 0.55,         // 1 = rolls like a real ball, smaller = slower spin
    // Questions
    questionCategories: ['math', 'reading', 'family'],  // which kinds of questions to ask
    questionLevel: 1,         // 1 = easiest. Questions at or below this level are used
    triesBeforeHint: 2        // after this many wrong answers the right one starts to glow
  }
};
