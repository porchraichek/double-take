// Double Take — every tuning number, colour and piece of text in one place.
// The board is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** The two picture panels, side by side; a click on either one counts. */
export const PANEL = { w: 560, h: 470, y: 140, leftX: 40, rightX: 680 };

/** Points for one difference found, and the seconds a wrong click costs. */
export const FIND_POINTS = 100;
export const WRONG_PENALTY = 5;

/** Hints per level: one pulses a ring around a difference still unfound. */
export const HINTS_PER_LEVEL = 3;
export const HINT_SECONDS = 1.6;

/** How close a click must land to a difference's centre, in panel pixels. */
export const HIT_RADIUS = 46;

export const PALETTE = {
  backdrop: '#171331',
  panel: '#241d45',
  panelEdge: '#453a7d',
  text: '#f4f1ff',
  muted: '#b3a8dd',
  accent: '#f2c94c',
  good: '#5fe08a',
  bad: '#ff8a7a',
  ring: '#ff5f8f',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'double-take.best';
