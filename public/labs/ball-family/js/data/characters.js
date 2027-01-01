/*
 * The Ball family roster. Art is exported from the "Ball Family Game" Figma file
 * (assets/characters/<id>.svg, 240 x 300).
 *
 * body: where the round body sits inside the 240x300 art (center x/y and radius).
 * The game uses it to line the art up with the ball's hitbox.
 * To add a family member: export their Figma component as SVG into
 * assets/characters/, then add a line below.
 */
window.BF = window.BF || {};

BF.characters = [
  { id: 'redy',     name: 'Redy',     tag: 'Main character',            color: '#E53935', body: { x: 120, y: 150, r: 83 } },
  { id: 'bluey',    name: 'Bluey',    tag: 'Two pink bows',             color: '#1E88E5', body: { x: 120, y: 150, r: 83 } },
  { id: 'mom',      name: 'Mom',      tag: 'Brown hair',                color: '#8E44AD', body: { x: 120, y: 150, r: 83 } },
  { id: 'dad',      name: 'Dad',      tag: 'Curly brown hair',          color: '#43A047', body: { x: 120, y: 150, r: 83 } },
  { id: 'ash',      name: 'Ash',      tag: 'The family dog',            color: '#FDD835', body: { x: 110, y: 168, r: 69 } },
  { id: 'nana',     name: 'Nana',     tag: 'Curly hair and glasses',    color: '#9E9E9E', body: { x: 120, y: 150, r: 80 } },
  { id: 'grandpap', name: 'Grandpap', tag: 'Phillies hat and a beard',  color: '#FB8C00', body: { x: 120, y: 160, r: 78 } }
];

BF.characterById = function (id) {
  return BF.characters.find(function (c) { return c.id === id; }) || BF.characters[0];
};
