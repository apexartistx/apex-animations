const U = require('../vendor/util.cjs');

// Solve a two-link limb in the same space as the goal. Keep unreachable targets finite.
function limb(root, goal, upper, lower, bend = 1) {
  const dx = goal.x - root.x, dy = goal.y - root.y;
  const distance = Math.hypot(dx, dy);
  const ux = distance ? dx / distance : 1, uy = distance ? dy / distance : 0;
  const reach = Math.min(upper + lower, Math.max(1e-8, Math.abs(upper - lower), distance));
  const along = (upper * upper - lower * lower + reach * reach) / (2 * reach);
  const offset = bend * Math.sqrt(Math.max(0, upper * upper - along * along));
  return {joint: {x: root.x + ux * along - uy * offset, y: root.y + uy * along + ux * offset},
    tip: {x: root.x + ux * reach, y: root.y + uy * reach}};
}
function camera(ctx, width, height, x, y, zoom, draw) {
  ctx.save();
  try {
    ctx.translate(width / 2, height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-x, -y);
    draw();
  } finally { ctx.restore(); }
}
module.exports = {...U, limb, camera};
