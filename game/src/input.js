// Input: mouse clicks on either picture, and a keyboard crosshair for
// players who would rather hunt with the arrow keys. The canvas is scaled to
// the window, so a click is mapped back into the 1280x720 logical area first.

import { FIELD, PANEL } from './config.js';

export const ACTION_CONFIRM = 'confirm';
export const ACTION_HINT = 'hint';

/** The panel-local point of a click, or null when it lands on neither picture. */
export function panelPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * FIELD.width;
  const y = ((event.clientY - box.top) / box.height) * FIELD.height;
  const localY = y - PANEL.y;
  if (localY < 0 || localY > PANEL.h) return null;
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    const localX = x - panelX;
    if (localX >= 0 && localX <= PANEL.w) return { x: localX, y: localY };
  }
  return null;
}

/**
 * Wire the canvas and keys: clicks and arrow-key moves call `onPoint` with a
 * panel-local point, Space/Enter call `onAction(ACTION_CONFIRM)`, H calls
 * `onAction(ACTION_HINT)`, and any click also confirms (title, next scene).
 */
export function createInput(canvas, { onPoint, onAction, onMove }) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = panelPoint(canvas, event);
    if (point) onPoint(point);
    // A click also confirms (title, next scene, play again), but it is not a
    // second mark at the keyboard crosshair: that is Space/Enter alone.
    onAction(ACTION_CONFIRM, true);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault();
      onAction(ACTION_CONFIRM);
    } else if (key === 'h' || key === 'H') {
      onAction(ACTION_HINT);
    } else if (key.startsWith('Arrow')) {
      event.preventDefault();
      const step = event.shiftKey ? 6 : 22;
      const dx = key === 'ArrowLeft' ? -step : key === 'ArrowRight' ? step : 0;
      const dy = key === 'ArrowUp' ? -step : key === 'ArrowDown' ? step : 0;
      onMove(dx, dy);
    }
  });
}
