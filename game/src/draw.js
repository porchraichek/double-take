// The painters: one small function per kind of thing a scene can hold. Each
// takes the canvas context (already moved to the panel's corner) and an object
// {x, y, s, c, c2, flip, n, on}: centre, scale, main and second colours, and
// the odd variant flag. Flat shapes with a soft outline, so both panels carry
// the same storybook style and a changed detail reads at a glance.

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function triangle(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, width, colour) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  ctx.stroke();
}

const PAINTERS = {
  sun(ctx, o) {
    const r = 34 * o.s;
    ctx.strokeStyle = o.c2 || '#ffb703';
    ctx.lineWidth = 5 * o.s;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(o.x + Math.cos(a) * (r + 6), o.y + Math.sin(a) * (r + 6));
      ctx.lineTo(o.x + Math.cos(a) * (r + 18 * o.s), o.y + Math.sin(a) * (r + 18 * o.s));
      ctx.stroke();
    }
    circle(ctx, o.x, o.y, r, o.c);
    circle(ctx, o.x - 10 * o.s, o.y - 4 * o.s, 3.5 * o.s, '#8a5a00');
    circle(ctx, o.x + 10 * o.s, o.y - 4 * o.s, 3.5 * o.s, '#8a5a00');
    ctx.beginPath();
    ctx.arc(o.x, o.y + 4 * o.s, 12 * o.s, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 3.5 * o.s;
    ctx.strokeStyle = '#8a5a00';
    ctx.stroke();
  },

  moon(ctx, o) {
    circle(ctx, o.x, o.y, 30 * o.s, o.c);
    circle(ctx, o.x + 14 * o.s, o.y - 8 * o.s, 24 * o.s, o.c2);
    circle(ctx, o.x - 12 * o.s, o.y + 10 * o.s, 5 * o.s, 'rgba(180,170,140,0.7)');
    circle(ctx, o.x - 4 * o.s, o.y - 14 * o.s, 4 * o.s, 'rgba(180,170,140,0.7)');
  },

  cloud(ctx, o) {
    const s = o.s;
    ellipse(ctx, o.x, o.y, 52 * s, 20 * s, o.c);
    circle(ctx, o.x - 28 * s, o.y - 8 * s, 20 * s, o.c);
    circle(ctx, o.x + 4 * s, o.y - 16 * s, 26 * s, o.c);
    circle(ctx, o.x + 32 * s, o.y - 6 * s, 18 * s, o.c);
  },

  star(ctx, o) {
    const r = 9 * o.s;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const px = o.x + Math.cos(a) * rad;
      const py = o.y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = o.c;
    ctx.fill();
  },

  bird(ctx, o) {
    const s = o.s;
    const f = o.flip ? -1 : 1;
    ellipse(ctx, o.x, o.y, 20 * s, 12 * s, o.c);
    circle(ctx, o.x + 16 * s * f, o.y - 8 * s, 9 * s, o.c);
    triangle(ctx, o.x + 24 * s * f, o.y - 8 * s, o.x + 34 * s * f, o.y - 5 * s, o.x + 24 * s * f, o.y - 2 * s, o.c2 || '#ffb703');
    circle(ctx, o.x + 18 * s * f, o.y - 10 * s, 2.2 * s, '#22223b');
    ellipse(ctx, o.x - 2 * s * f, o.y - 2 * s, 12 * s, 6 * s, o.c2 || 'rgba(0,0,0,0.18)');
    triangle(ctx, o.x - 18 * s * f, o.y, o.x - 32 * s * f, o.y - 8 * s, o.x - 30 * s * f, o.y + 4 * s, o.c);
  },

  butterfly(ctx, o) {
    const s = o.s;
    ellipse(ctx, o.x - 13 * s, o.y - 6 * s, 13 * s, 9 * s, o.c);
    ellipse(ctx, o.x + 13 * s, o.y - 6 * s, 13 * s, 9 * s, o.c);
    ellipse(ctx, o.x - 11 * s, o.y + 7 * s, 10 * s, 7 * s, o.c2 || o.c);
    ellipse(ctx, o.x + 11 * s, o.y + 7 * s, 10 * s, 7 * s, o.c2 || o.c);
    ellipse(ctx, o.x, o.y, 3.5 * s, 13 * s, '#333355');
    line(ctx, o.x, o.y - 12 * s, o.x - 8 * s, o.y - 22 * s, 2 * s, '#333355');
    line(ctx, o.x, o.y - 12 * s, o.x + 8 * s, o.y - 22 * s, 2 * s, '#333355');
  },

  tree(ctx, o) {
    const s = o.s;
    rect(ctx, o.x - 8 * s, o.y + 18 * s, 16 * s, 62 * s, '#8a5a3b');
    circle(ctx, o.x, o.y - 26 * s, 46 * s, o.c);
    circle(ctx, o.x - 38 * s, o.y + 4 * s, 32 * s, o.c);
    circle(ctx, o.x + 38 * s, o.y + 4 * s, 32 * s, o.c);
    circle(ctx, o.x, o.y + 16 * s, 34 * s, o.c);
    // Apples: o.n of them, in fixed spots so a missing one is a fair difference.
    const spots = [[-24, -40], [18, -52], [34, -8], [-40, 6], [4, -6], [-12, 22], [26, 26]];
    const n = o.n ?? spots.length;
    for (let i = 0; i < Math.min(n, spots.length); i += 1) {
      circle(ctx, o.x + spots[i][0] * s, o.y + spots[i][1] * s, 6.5 * s, o.c2 || '#e63946');
    }
  },

  pine(ctx, o) {
    const s = o.s;
    rect(ctx, o.x - 6 * s, o.y + 34 * s, 12 * s, 30 * s, '#7a4a2b');
    triangle(ctx, o.x, o.y - 78 * s, o.x - 30 * s, o.y - 18 * s, o.x + 30 * s, o.y - 18 * s, o.c);
    triangle(ctx, o.x, o.y - 48 * s, o.x - 38 * s, o.y + 16 * s, o.x + 38 * s, o.y + 16 * s, o.c);
    triangle(ctx, o.x, o.y - 16 * s, o.x - 46 * s, o.y + 42 * s, o.x + 46 * s, o.y + 42 * s, o.c);
  },

  house(ctx, o) {
    const s = o.s;
    const w = 130 * s;
    const h = 96 * s;
    const x = o.x - w / 2;
    const y = o.y - h / 2;
    if (o.chimney) {
      rect(ctx, x + w * 0.72, y - 52 * s, 20 * s, 44 * s, '#9c6644');
      if (o.on) {
        circle(ctx, x + w * 0.72 + 16 * s, y - 62 * s, 9 * s, 'rgba(255,255,255,0.85)');
        circle(ctx, x + w * 0.72 + 28 * s, y - 78 * s, 12 * s, 'rgba(255,255,255,0.7)');
        circle(ctx, x + w * 0.72 + 44 * s, y - 92 * s, 15 * s, 'rgba(255,255,255,0.5)');
      }
    }
    rect(ctx, x, y, w, h, o.c);
    triangle(ctx, x - 14 * s, y + 4 * s, o.x, y - 56 * s, x + w + 14 * s, y + 4 * s, o.c2 || '#e63946');
    // Door and windows; o.on lights the windows.
    roundRect(ctx, o.x - 15 * s, y + h - 52 * s, 30 * s, 52 * s, 6 * s, o.door || '#7a4a2b');
    circle(ctx, o.x + 9 * s, y + h - 26 * s, 3 * s, '#f2c94c');
    const win = o.on ? '#ffe66d' : '#bfe8ff';
    roundRect(ctx, x + 14 * s, y + 22 * s, 30 * s, 30 * s, 4 * s, win);
    roundRect(ctx, x + w - 44 * s, y + 22 * s, 30 * s, 30 * s, 4 * s, win);
    line(ctx, x + 29 * s, y + 22 * s, x + 29 * s, y + 52 * s, 3 * s, 'rgba(90,60,30,0.6)');
    line(ctx, x + w - 29 * s, y + 22 * s, x + w - 29 * s, y + 52 * s, 3 * s, 'rgba(90,60,30,0.6)');
  },

  fence(ctx, o) {
    const s = o.s;
    const n = o.n ?? 6;
    for (let i = 0; i < n; i += 1) {
      const x = o.x - (n - 1) * 17 * s + i * 34 * s;
      rect(ctx, x - 6 * s, o.y - 30 * s, 12 * s, 58 * s, o.c);
      triangle(ctx, x - 6 * s, o.y - 30 * s, x, o.y - 42 * s, x + 6 * s, o.y - 30 * s, o.c);
    }
    rect(ctx, o.x - (n - 1) * 17 * s - 8 * s, o.y - 16 * s, (n - 1) * 34 * s + 16 * s, 7 * s, o.c);
    rect(ctx, o.x - (n - 1) * 17 * s - 8 * s, o.y + 10 * s, (n - 1) * 34 * s + 16 * s, 7 * s, o.c);
  },

  flower(ctx, o) {
    const s = o.s;
    line(ctx, o.x, o.y + 26 * s, o.x, o.y - 6 * s, 4 * s, '#2d9d5f');
    ellipse(ctx, o.x + 9 * s, o.y + 12 * s, 10 * s, 5 * s, '#2d9d5f');
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, o.x + Math.cos(a) * 13 * s, o.y - 14 * s + Math.sin(a) * 13 * s, 10 * s, o.c);
    }
    circle(ctx, o.x, o.y - 14 * s, 8 * s, o.c2 || '#ffe66d');
  },

  bush(ctx, o) {
    const s = o.s;
    circle(ctx, o.x - 26 * s, o.y + 6 * s, 24 * s, o.c);
    circle(ctx, o.x + 26 * s, o.y + 6 * s, 24 * s, o.c);
    circle(ctx, o.x, o.y - 8 * s, 30 * s, o.c);
    const n = o.n ?? 5;
    const spots = [[-20, -14], [14, -22], [30, 2], [-34, 8], [0, 8]];
    for (let i = 0; i < Math.min(n, spots.length); i += 1) {
      circle(ctx, o.x + spots[i][0] * s, o.y + spots[i][1] * s, 5 * s, o.c2 || '#ff8fab');
    }
  },

  cat(ctx, o) {
    const s = o.s;
    const f = o.flip ? -1 : 1;
    ellipse(ctx, o.x, o.y + 8 * s, 26 * s, 16 * s, o.c);
    circle(ctx, o.x + 22 * s * f, o.y - 8 * s, 15 * s, o.c);
    triangle(ctx, o.x + 12 * s * f, o.y - 18 * s, o.x + 16 * s * f, o.y - 32 * s, o.x + 22 * s * f, o.y - 20 * s, o.c);
    triangle(ctx, o.x + 24 * s * f, o.y - 20 * s, o.x + 30 * s * f, o.y - 32 * s, o.x + 34 * s * f, o.y - 16 * s, o.c);
    circle(ctx, o.x + 26 * s * f, o.y - 10 * s, 2.4 * s, '#22223b');
    ctx.beginPath();
    ctx.arc(o.x - 24 * s * f, o.y + 2 * s, 16 * s, Math.PI * 0.9, Math.PI * 1.9, f < 0);
    ctx.lineWidth = 6 * s;
    ctx.strokeStyle = o.c;
    ctx.lineCap = 'round';
    ctx.stroke();
    rect(ctx, o.x - 16 * s, o.y + 18 * s, 8 * s, 14 * s, o.c);
    rect(ctx, o.x + 10 * s, o.y + 18 * s, 8 * s, 14 * s, o.c);
    if (o.c2) rect(ctx, o.x + 12 * s * f - 4 * s, o.y + 2 * s, 8 * s, 6 * s, o.c2);
  },

  boat(ctx, o) {
    const s = o.s;
    const f = o.flip ? -1 : 1;
    line(ctx, o.x, o.y + 18 * s, o.x, o.y - 62 * s, 5 * s, '#7a4a2b');
    triangle(ctx, o.x + 4 * s * f, o.y - 60 * s, o.x + 4 * s * f, o.y - 2 * s, o.x + 42 * s * f, o.y - 2 * s, o.c2 || '#ffffff');
    triangle(ctx, o.x - 4 * s * f, o.y - 52 * s, o.x - 4 * s * f, o.y - 2 * s, o.x - 32 * s * f, o.y - 2 * s, o.c2 || '#f1fa8c');
    if (o.on) triangle(ctx, o.x, o.y - 62 * s, o.x + 26 * s * f, o.y - 54 * s, o.x, o.y - 46 * s, '#e63946');
    ctx.beginPath();
    ctx.moveTo(o.x - 52 * s, o.y + 16 * s);
    ctx.lineTo(o.x + 52 * s, o.y + 16 * s);
    ctx.lineTo(o.x + 36 * s, o.y + 42 * s);
    ctx.lineTo(o.x - 36 * s, o.y + 42 * s);
    ctx.closePath();
    ctx.fillStyle = o.c;
    ctx.fill();
    rect(ctx, o.x - 52 * s, o.y + 16 * s, 104 * s, 8 * s, 'rgba(255,255,255,0.35)');
  },

  lighthouse(ctx, o) {
    const s = o.s;
    const w = 44 * s;
    const h = 150 * s;
    const x = o.x - w / 2;
    const y = o.y - h / 2;
    for (let i = 0; i < 4; i += 1) {
      const top = y + 34 * s + i * 29 * s;
      const inset = i * 2.5 * s;
      ctx.beginPath();
      ctx.moveTo(x + inset, top);
      ctx.lineTo(x + w - inset, top);
      ctx.lineTo(x + w - inset - 2.5 * s, top + 29 * s);
      ctx.lineTo(x + inset + 2.5 * s, top + 29 * s);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? o.c : '#ffffff';
      ctx.fill();
    }
    rect(ctx, x - 4 * s, y + 26 * s, w + 8 * s, 9 * s, '#333355');
    roundRect(ctx, o.x - 15 * s, y + 2 * s, 30 * s, 26 * s, 4 * s, o.on ? '#ffe66d' : '#8ecae6');
    if (o.on) {
      triangle(ctx, o.x + 14 * s, y + 8 * s, o.x + 120 * s, y - 14 * s, o.x + 120 * s, y + 34 * s, 'rgba(255,230,109,0.35)');
    }
    triangle(ctx, x - 8 * s, y + 2 * s, o.x, y - 30 * s, x + w + 8 * s, y + 2 * s, '#333355');
    roundRect(ctx, o.x - 8 * s, o.y + h / 2 - 34 * s, 16 * s, 34 * s, 5 * s, '#5a3a1e');
  },

  lamp(ctx, o) {
    const s = o.s;
    rect(ctx, o.x - 3 * s, o.y - 8 * s, 6 * s, 74 * s, '#2b2d42');
    rect(ctx, o.x - 12 * s, o.y + 62 * s, 24 * s, 7 * s, '#2b2d42');
    if (o.on) circle(ctx, o.x, o.y - 24 * s, 30 * s, 'rgba(255,214,102,0.30)');
    circle(ctx, o.x, o.y - 24 * s, 13 * s, o.on ? '#ffd666' : '#9aa5b1');
    triangle(ctx, o.x - 17 * s, o.y - 34 * s, o.x, o.y - 52 * s, o.x + 17 * s, o.y - 34 * s, '#2b2d42');
  },

  barrel(ctx, o) {
    const s = o.s;
    roundRect(ctx, o.x - 20 * s, o.y - 26 * s, 40 * s, 52 * s, 9 * s, o.c);
    rect(ctx, o.x - 20 * s, o.y - 16 * s, 40 * s, 6 * s, 'rgba(0,0,0,0.25)');
    rect(ctx, o.x - 20 * s, o.y + 10 * s, 40 * s, 6 * s, 'rgba(0,0,0,0.25)');
    ellipse(ctx, o.x, o.y - 26 * s, 20 * s, 6 * s, o.c2 || 'rgba(255,255,255,0.35)');
  },

  wave(ctx, o) {
    const s = o.s;
    ctx.beginPath();
    ctx.arc(o.x - 22 * s, o.y, 22 * s, Math.PI, 0);
    ctx.arc(o.x + 22 * s, o.y, 22 * s, Math.PI, 0);
    ctx.lineWidth = 6 * s;
    ctx.strokeStyle = o.c;
    ctx.lineCap = 'round';
    ctx.stroke();
  },

  rock(ctx, o) {
    const s = o.s;
    ctx.beginPath();
    ctx.moveTo(o.x - 34 * s, o.y + 18 * s);
    ctx.lineTo(o.x - 18 * s, o.y - 14 * s);
    ctx.lineTo(o.x + 8 * s, o.y - 24 * s);
    ctx.lineTo(o.x + 32 * s, o.y - 4 * s);
    ctx.lineTo(o.x + 36 * s, o.y + 18 * s);
    ctx.closePath();
    ctx.fillStyle = o.c;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(o.x - 18 * s, o.y - 14 * s);
    ctx.lineTo(o.x + 8 * s, o.y - 24 * s);
    ctx.lineTo(o.x + 4 * s, o.y + 2 * s);
    ctx.lineTo(o.x - 22 * s, o.y + 6 * s);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fill();
  },

  sign(ctx, o) {
    const s = o.s;
    rect(ctx, o.x - 4 * s, o.y - 6 * s, 8 * s, 58 * s, '#7a4a2b');
    roundRect(ctx, o.x - 42 * s, o.y - 44 * s, 84 * s, 40 * s, 7 * s, o.c);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${o.c2 ? 17 * s : 20 * s}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(o.c2 || 'HI!', o.x, o.y - 23 * s);
  },
};

/** Paint one scene object at its panel-local centre. */
export function paintObject(ctx, object) {
  const painter = PAINTERS[object.kind];
  if (painter) painter(ctx, object);
}
