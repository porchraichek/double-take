// The renderer: two picture panels side by side, the counter and clock above
// them, rings on the differences found, and the title and end screens over
// the scene. Everything is drawn on one canvas in the 1280x720 logical area.

import { FIELD, PANEL, PALETTE, FONT } from './config.js';
import { paintObject } from './draw.js';
import { remaining } from './game.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

function text(ctx, value, x, y, size, colour, align = 'left', weight = '700') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** One picture: sky, hills, ground, then its objects in order. */
function drawPicture(ctx, level, objects, panelX) {
  ctx.save();
  roundRect(ctx, panelX, PANEL.y, PANEL.w, PANEL.h, 18);
  ctx.clip();
  ctx.translate(panelX, PANEL.y);
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL.h);
  sky.addColorStop(0, level.sky[0]);
  sky.addColorStop(1, level.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL.w, PANEL.h);
  // Rolling hills behind the ground line.
  ctx.fillStyle = level.hill;
  ctx.beginPath();
  ctx.ellipse(120, level.groundY + 26, 300, 74, 0, Math.PI, 0);
  ctx.ellipse(470, level.groundY + 30, 320, 88, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = level.ground;
  ctx.fillRect(0, level.groundY, PANEL.w, PANEL.h - level.groundY);
  for (const object of objects) paintObject(ctx, object);
  ctx.restore();
  roundRect(ctx, panelX, PANEL.y, PANEL.w, PANEL.h, 18);
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.stroke();
}

/** A ring and a tick on a difference that has been found. */
function drawFoundMark(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = PALETTE.ring;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 26, y - 26, 13, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.good;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 26);
  ctx.lineTo(x + 24.5, y - 21.5);
  ctx.lineTo(x + 32, y - 31);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#123524';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawHeader(ctx, game, best) {
  text(ctx, 'DOUBLE TAKE', 40, 46, 36, PALETTE.accent, 'left', '800');
  text(ctx, 'spot the difference', 40, 84, 19, PALETTE.muted, 'left', '400');
  const total = game.spots.length;
  const found = game.found.size;
  text(ctx, `Scene ${game.levelIndex + 1} of 3 · ${game.level.name}`, 640, 46, 25, PALETTE.text, 'center', '800');
  // The counter: a dot for every difference, filled as they are found.
  const dotGap = 34;
  const startX = 640 - ((total - 1) * dotGap) / 2;
  for (let i = 0; i < total; i += 1) {
    ctx.beginPath();
    ctx.arc(startX + i * dotGap, 86, 11, 0, Math.PI * 2);
    ctx.fillStyle = i < found ? PALETTE.good : 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = i < found ? PALETTE.good : PALETTE.muted;
    ctx.stroke();
    if (i < found) text(ctx, '✓', startX + i * dotGap, 87, 14, '#123524', 'center', '800');
  }
  text(ctx, `${found} of ${total} found · ${remaining(game)} left`, 640, 116, 18, PALETTE.muted, 'center', '600');
  text(ctx, `SCORE ${game.score}`, 1010, 46, 25, PALETTE.text, 'right', '800');
  const seconds = Math.ceil(game.timeLeft);
  text(ctx, `${seconds}s`, 1240, 46, 36, seconds <= 15 ? PALETTE.bad : PALETTE.accent, 'right', '800');
  text(ctx, `BEST ${Math.max(best, game.score)}`, 1240, 84, 17, PALETTE.muted, 'right', '600');
  // The clock as a bar, so the time pressure is felt in the frame.
  const frac = Math.max(0, game.timeLeft / game.level.seconds);
  roundRect(ctx, 1010, 100, 230, 12, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  if (frac > 0) {
    roundRect(ctx, 1010, 100, 230 * frac, 12, 6);
    ctx.fillStyle = seconds <= 15 ? PALETTE.bad : PALETTE.good;
    ctx.fill();
  }
  text(ctx, `Hints left: ${game.hintsLeft}  (H)`, 1010, 84, 17, PALETTE.muted, 'left', '600');
}

function drawFooter(ctx, game) {
  const y = PANEL.y + PANEL.h + 38;
  text(ctx, game.message, 640, y, 23, game.messageGood ? PALETTE.good : PALETTE.bad, 'center', '700');
  text(ctx, 'Click a difference on either picture · a wrong click costs 5 seconds · arrows + Enter work too', 640, y + 36, 17, PALETTE.muted, 'center', '400');
}

function drawOverlay(ctx, game, screen, best) {
  ctx.fillStyle = 'rgba(16,12,38,0.72)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  if (screen === SCREEN_TITLE) {
    roundRect(ctx, 290, 196, 700, 300, 24);
    ctx.fillStyle = PALETTE.panel;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.stroke();
    text(ctx, 'DOUBLE TAKE', 640, 262, 58, PALETTE.accent, 'center', '800');
    text(ctx, 'Two pictures look the same. They are not.', 640, 322, 25, PALETTE.text, 'center', '700');
    text(ctx, 'Click every difference you can spot, on either picture.', 640, 362, 21, PALETTE.text, 'center', '400');
    text(ctx, 'Three scenes: 5, then 7, then 9 differences, against the clock.', 640, 396, 21, PALETTE.text, 'center', '400');
    text(ctx, 'A wrong click costs 5 seconds · H spends a hint', 640, 430, 21, PALETTE.muted, 'center', '400');
    text(ctx, 'Press Space or click to start', 640, 472, 22, PALETTE.accent, 'center', '800');
    return;
  }
  roundRect(ctx, 340, 206, 600, 290, 24);
  ctx.fillStyle = PALETTE.panel;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.stroke();
  text(ctx, game.won ? 'YOU SPOTTED THEM ALL!' : 'TIME UP!', 640, 272, 46, game.won ? PALETTE.good : PALETTE.bad, 'center', '800');
  text(ctx, `You scored ${game.score} points`, 640, 332, 28, PALETTE.text, 'center', '700');
  text(ctx, game.won ? 'Every difference in all three scenes, found.' : `${remaining(game)} differences were still hiding in ${game.level.name}.`, 640, 374, 21, PALETTE.text, 'center', '400');
  text(ctx, `Best score: ${Math.max(best, game.score)}`, 640, 412, 21, PALETTE.muted, 'center', '400');
  text(ctx, 'Press Space or click to play again', 640, 462, 22, PALETTE.accent, 'center', '800');
}

/** The whole frame: header, both pictures with their marks, footer, overlay. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    draw(game, screen, best, now = 0) {
      ctx.fillStyle = PALETTE.backdrop;
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      drawHeader(ctx, game, best);
      drawPicture(ctx, game.level, game.left, PANEL.leftX);
      drawPicture(ctx, game.level, game.right, PANEL.rightX);
      // Found marks ride on both pictures, so a find reads from either side.
      for (const index of game.found) {
        const spot = game.spots[index];
        drawFoundMark(ctx, PANEL.leftX + spot.x, PANEL.y + spot.y);
        drawFoundMark(ctx, PANEL.rightX + spot.x, PANEL.y + spot.y);
      }
      if (game.hintSpot) {
        const pulse = 40 + Math.sin(now * 9) * 9;
        for (const panelX of [PANEL.leftX, PANEL.rightX]) {
          ctx.beginPath();
          ctx.arc(panelX + game.hintSpot.x, PANEL.y + game.hintSpot.y, pulse, 0, Math.PI * 2);
          ctx.lineWidth = 4;
          ctx.strokeStyle = PALETTE.accent;
          ctx.stroke();
        }
      }
      if (game.wrongMark) {
        for (const panelX of [PANEL.leftX, PANEL.rightX]) {
          const x = panelX + game.wrongMark.x;
          const y = PANEL.y + game.wrongMark.y;
          ctx.beginPath();
          ctx.moveTo(x - 13, y - 13);
          ctx.lineTo(x + 13, y + 13);
          ctx.moveTo(x + 13, y - 13);
          ctx.lineTo(x - 13, y + 13);
          ctx.lineWidth = 6;
          ctx.strokeStyle = PALETTE.bad;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }
      drawFooter(ctx, game);
      if (screen !== SCREEN_PLAY) drawOverlay(ctx, game, screen, best);
      else if (game.levelDone) {
        text(ctx, 'SCENE CLEAR!', 640, 375, 54, PALETTE.good, 'center', '800');
      }
    },
  };
}
