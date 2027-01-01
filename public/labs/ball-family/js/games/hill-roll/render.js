/*
 * Hill Roll — drawing. Everything here is placeholder art drawn in code;
 * swap pieces for real drawings later without touching the game rules.
 */
window.BF = window.BF || {};

BF.hillRollRender = (function () {
  var INK = '#2B2B2B';

  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function wrap(v, m) { return ((v % m) + m) % m; }

  function circle(ctx, x, y, r, fill, stroke, lw) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw || 3; ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // ---------- background (does not tilt) ----------
  function cloud(ctx, x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.arc(x, y, 26 * s, 0, 7); ctx.arc(x + 30 * s, y - 14 * s, 32 * s, 0, 7); ctx.arc(x + 64 * s, y, 24 * s, 0, 7);
    ctx.fill();
  }

  function hills(ctx, W, H, offset, baseY, amp, color, freq) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (var x = 0; x <= W + 20; x += 20) {
      var wx = x + offset;
      ctx.lineTo(x, baseY - amp * (0.6 * Math.sin(wx * freq) + 0.4 * Math.sin(wx * freq * 2.3 + 1.7)));
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }

  function background(ctx, W, H, camX) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#7FCBFF'); g.addColorStop(1, '#E3F5FF');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    circle(ctx, W * 0.84, H * 0.15, 44, '#FFE27A');
    var span = W + 400;
    for (var i = 0; i < 6; i++) {
      var cx = wrap(i * 380 - camX * 0.05, span) - 200;
      cloud(ctx, cx, H * 0.1 + hash(i) * H * 0.2, 0.8 + hash(i + 9) * 0.6);
    }
    hills(ctx, W, H, camX * 0.1, H * 0.52, 60, '#B5E0A6', 0.004);
    hills(ctx, W, H, camX * 0.25, H * 0.6, 44, '#93CF84', 0.0065);
  }

  // ---------- world (tilted to look like a hill) ----------
  function tree(ctx, x, s) {
    ctx.fillStyle = '#7B5537'; ctx.fillRect(x - 7 * s, -70 * s, 14 * s, 70 * s);
    circle(ctx, x, -92 * s, 40 * s, '#4FA54A', INK, 3);
    circle(ctx, x - 22 * s, -72 * s, 26 * s, '#5CB356');
    circle(ctx, x + 22 * s, -72 * s, 26 * s, '#5CB356');
  }

  function flower(ctx, x, color) {
    ctx.strokeStyle = '#3E8E3A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -18); ctx.stroke();
    circle(ctx, x, -22, 6, color, INK, 2);
  }

  function obstacle(ctx, o, x) {
    ctx.lineWidth = 4; ctx.strokeStyle = INK;
    var w = o.w, h = o.h;
    if (o.type === 'rock') {
      ctx.beginPath();
      ctx.moveTo(x - w / 2, 0); ctx.quadraticCurveTo(x - w / 2, -h, x - w * 0.05, -h);
      ctx.quadraticCurveTo(x + w / 2, -h * 1.02, x + w / 2, 0); ctx.closePath();
      ctx.fillStyle = '#9EA7AD'; ctx.fill(); ctx.stroke();
      circle(ctx, x - w * 0.15, -h * 0.65, 6, 'rgba(255,255,255,0.6)');
    } else if (o.type === 'log') {
      roundRect(ctx, x - w / 2, -h, w, h, h / 2); ctx.fillStyle = '#A0703F'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + w / 2 - h / 2, -h / 2, h / 2 - 2, h / 2 - 2, 0, 0, 7); ctx.fillStyle = '#D9A86C'; ctx.fill(); ctx.stroke();
      circle(ctx, x + w / 2 - h / 2, -h / 2, 6, null, '#8A5A2B', 2);
    } else if (o.type === 'bush') {
      var blobs = [[x - w * 0.25, -h * 0.4], [x + w * 0.25, -h * 0.4], [x, -h * 0.6]];
      blobs.forEach(function (c) { circle(ctx, c[0], c[1], h * 0.42, '#3F9B45', INK, 4); });   // outlines
      blobs.forEach(function (c) { circle(ctx, c[0], c[1], h * 0.42 - 2, '#3F9B45'); });       // hide the inner lines
      ctx.fillStyle = '#3F9B45'; ctx.fillRect(x - w * 0.45, -h * 0.4, w * 0.9, h * 0.4);
      circle(ctx, x - 8, -h * 0.55, 4, '#E53935'); circle(ctx, x + 12, -h * 0.35, 4, '#E53935');
    } else {
      roundRect(ctx, x - w / 2, -h, w, h + 4, 6); ctx.fillStyle = '#8D5F36'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x, -h, w / 2, 9, 0, 0, 7); ctx.fillStyle = '#D9A86C'; ctx.fill(); ctx.stroke();
    }
  }

  function flag(ctx, x, label) {
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -190); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, -190); ctx.lineTo(x + 86, -164); ctx.lineTo(x, -138); ctx.closePath();
    ctx.fillStyle = '#FDD835'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '800 22px ui-rounded, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 30, -164);
  }

  function finishLine(ctx, x) {
    ctx.strokeStyle = INK; ctx.lineWidth = 6;
    [x - 90, x + 90].forEach(function (px) { ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, -220); ctx.stroke(); });
    var cols = 9, size = 20;
    for (var r = 0; r < 2; r++) for (var c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 ? INK : '#FFFFFF';
      ctx.fillRect(x - 90 + c * size, -220 + r * size, size, size);
    }
    ctx.lineWidth = 3; ctx.strokeRect(x - 90, -220, cols * size, size * 2);
    ctx.fillStyle = INK; ctx.font = '900 26px ui-rounded, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FINISH', x, -232);
  }

  function player(ctx, p, look, t) {
    var img = look.img, b = look.character.body, s = look.scale, R = look.radius;
    var bodyH = look.bodyHeight + p.y;
    var angle;
    if (look.rollStyle === 'tumble') {
      angle = p.grounded ? Math.sin(t * 14) * 0.12 : Math.min(1, p.air / look.airTime) * Math.PI * 2;
    } else {
      angle = (p.x / R) * look.spinAmount;
    }
    // shadow on the ground
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(0, -2, R * Math.max(0.4, 1 - p.y / 300), 7, 0, 0, 7); ctx.fill();
    ctx.save();
    if (p.invuln > 0 && Math.floor(p.invuln * 12) % 2 === 0) ctx.globalAlpha = 0.35;
    ctx.translate(0, -bodyH);
    ctx.rotate(angle);
    if (img) ctx.drawImage(img, -b.x * s, -b.y * s, 240 * s, 300 * s);
    else circle(ctx, 0, 0, R, look.character.color, INK, 4);
    ctx.restore();
  }

  function particles(ctx, list, camX) {
    list.forEach(function (q) {
      var a = Math.max(0, q.life / q.max);
      ctx.globalAlpha = a;
      if (q.kind === 'confetti') {
        ctx.save(); ctx.translate(q.x - camX, -q.y); ctx.rotate(q.spin * q.life); ctx.fillStyle = q.color; ctx.fillRect(-5, -3, 10, 6); ctx.restore();
      } else if (q.kind === 'star') {
        ctx.fillStyle = '#FDD835'; ctx.font = '900 24px system-ui'; ctx.textAlign = 'center'; ctx.fillText('\u2605', q.x - camX, -q.y);
      } else {
        circle(ctx, q.x - camX, -q.y, q.size * (1.4 - a * 0.4), 'rgba(255,255,255,0.85)');
      }
    });
    ctx.globalAlpha = 1;
  }

  function ground(ctx, W, H, camX) {
    ctx.fillStyle = '#6BBF59'; ctx.fillRect(-W * 2, 0, W * 5, H * 2);
    ctx.fillStyle = '#58A94A'; ctx.fillRect(-W * 2, 22, W * 5, 10);
    ctx.fillStyle = '#5DB04D'; ctx.fillRect(-W * 2, 70, W * 5, H * 2);
    ctx.fillStyle = '#9C7650'; ctx.fillRect(-W * 2, Math.max(150, H * 0.25), W * 5, H * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-W * 2, 0); ctx.lineTo(W * 3, 0); ctx.stroke();
    // grass tufts scroll by so you can feel the speed
    ctx.strokeStyle = '#3E8E3A'; ctx.lineWidth = 3;
    var step = 70, startX = Math.floor((camX - W) / step) * step;
    var deep = Math.max(110, H * 0.22);
    for (var wx = startX; wx < camX + W * 1.5; wx += step) {
      var x = wx - camX + hash(wx) * 30, y = 10 + hash(wx + 3) * deep;
      ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 2, y - 9); ctx.moveTo(x + 2, y); ctx.lineTo(x + 6, y - 9); ctx.stroke();
    }
  }

  function draw(ctx, view, st, look) {
    var W = view.W, H = view.H, p = st.player, camX = p.x;
    background(ctx, W, H, camX);

    ctx.save();
    ctx.translate(W * 0.3, H * look.groundAt);
    ctx.rotate(look.slope);

    // scenery behind the path
    var treeStep = 460, tx0 = Math.floor((camX - W) / treeStep) * treeStep;
    for (var tx = tx0; tx < camX + W * 1.6; tx += treeStep) {
      if (hash(tx) < 0.55) tree(ctx, tx - camX + hash(tx + 1) * 200, 0.7 + hash(tx + 2) * 0.5);
      else flower(ctx, tx - camX + hash(tx + 4) * 200, ['#E53935', '#F06191', '#FDD835', '#8E44AD'][Math.floor(hash(tx + 5) * 4)]);
    }

    // flags
    for (var k = 0; k < look.sections; k++) {
      var fx = (k + 1) * look.sectionLength - camX;
      if (fx < -W || fx > W * 1.6) continue;
      if (k === look.sections - 1) finishLine(ctx, fx); else flag(ctx, fx, String(k + 1));
    }

    [st.sec, st.nextSec].forEach(function (sec) {
      if (!sec) return;
      sec.obstacles.forEach(function (o) {
        var ox = o.x - camX;
        if (ox > -W && ox < W * 1.6) obstacle(ctx, o, ox);
      });
    });

    player(ctx, p, look, st.t);
    ground(ctx, W, H, camX);
    particles(ctx, st.particles, camX);
    ctx.restore();
  }

  return { draw: draw };
})();
