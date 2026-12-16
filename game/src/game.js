// The game itself: three scenes, each shown twice with a few differences
// hidden in the right-hand picture. Click a difference on either picture to
// mark it; a wrong click costs five seconds. Find them all before the clock
// runs out to move on, with a time bonus for every second to spare.

import { FIND_POINTS, WRONG_PENALTY, HINTS_PER_LEVEL, HINT_SECONDS, HIT_RADIUS, PANEL } from './config.js';
import { LEVELS, buildPictures } from './scenes.js';

export const EVENT_FIND = 1;
export const EVENT_WRONG = 2;
export const EVENT_LEVEL = 4;
export const EVENT_OVER = 8;

/** A fresh game at level one: no score, a full clock, nothing found yet. */
export function createGame() {
  const game = {
    levelIndex: 0,
    score: 0,
    best: 0,
    found: new Set(),
    hintsLeft: HINTS_PER_LEVEL,
    hintSpot: null,
    hintTimer: 0,
    wrongMark: null,
    wrongTimer: 0,
    cursor: { x: PANEL.w / 2, y: PANEL.h / 2 },
    message: 'Click a difference on either picture.',
    messageGood: true,
    over: false,
    won: false,
    levelDone: false,
  };
  loadLevel(game, 0);
  return game;
}

/** Put level `index` on the table: its two pictures, spots and clock. */
export function loadLevel(game, index) {
  game.levelIndex = index;
  game.level = LEVELS[index];
  const { left, right, spots } = buildPictures(game.level);
  game.left = left;
  game.right = right;
  game.spots = spots;
  game.found = new Set();
  game.hintsLeft = HINTS_PER_LEVEL;
  game.hintSpot = null;
  game.hintTimer = 0;
  game.wrongMark = null;
  game.timeLeft = game.level.seconds;
  game.levelDone = false;
  game.message = `${game.level.name}: find ${spots.length} differences.`;
  game.messageGood = true;
}

/** Differences still hiding in this level. */
export function remaining(game) {
  return game.spots.length - game.found.size;
}

/**
 * The player clicked panel-local point (x, y) on either picture. A click near
 * an unfound difference marks it; anything else is a wrong click.
 */
export function clickAt(game, x, y) {
  if (game.over || game.levelDone) return 0;
  game.cursor = { x, y };
  let bestIndex = -1;
  let bestDistance = Infinity;
  game.spots.forEach((spot, index) => {
    if (game.found.has(index)) return;
    const spotsToTry = [{ x: spot.x, y: spot.y }];
    if (spot.fromX !== undefined) spotsToTry.push({ x: spot.fromX, y: spot.fromY });
    for (const at of spotsToTry) {
      const d = Math.hypot(x - at.x, y - at.y);
      if (d < bestDistance) {
        bestDistance = d;
        bestIndex = index;
      }
    }
  });
  if (bestIndex >= 0 && bestDistance <= HIT_RADIUS) {
    game.found.add(bestIndex);
    game.score += FIND_POINTS;
    game.hintSpot = null;
    const left = remaining(game);
    game.message = left > 0 ? `Found one! ${left} still hiding.` : 'That was the last one!';
    game.messageGood = true;
    if (left === 0) return EVENT_FIND | finishLevel(game);
    return EVENT_FIND;
  }
  game.wrongMark = { x, y };
  game.wrongTimer = 0.7;
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_PENALTY);
  game.message = `Nothing there — minus ${WRONG_PENALTY} seconds.`;
  game.messageGood = false;
  return EVENT_WRONG;
}

/** The level is clear: bank the time bonus and wait for the next scene. */
function finishLevel(game) {
  const bonus = Math.ceil(game.timeLeft) * 5;
  game.score += bonus;
  game.levelDone = true;
  if (game.levelIndex === LEVELS.length - 1) {
    game.over = true;
    game.won = true;
    game.message = `All three scenes clear! Time bonus ${bonus}.`;
    return EVENT_OVER;
  }
  game.message = `Scene clear! Time bonus ${bonus}. Press Space for the next scene.`;
  return EVENT_LEVEL;
}

/** Move to the next scene, or start over once the game is over. */
export function advance(game) {
  if (game.over) {
    const fresh = createGame();
    fresh.best = game.best;
    Object.assign(game, fresh);
    return;
  }
  if (game.levelDone) loadLevel(game, game.levelIndex + 1);
}

/** Spend a hint: a ring pulses around one difference still unfound. */
export function askHint(game) {
  if (game.over || game.levelDone || game.hintsLeft <= 0) return;
  const hiding = game.spots.map((spot, index) => index).filter((index) => !game.found.has(index));
  if (hiding.length === 0) return;
  game.hintsLeft -= 1;
  game.hintSpot = game.spots[hiding[0]];
  game.hintTimer = HINT_SECONDS;
  game.message = `Hint: look inside the pulsing ring. ${game.hintsLeft} hints left.`;
  game.messageGood = true;
}

/** Advance the clock by `step` seconds; returns events (find, wrong, level, over). */
export function stepGame(game, step) {
  if (game.over) return 0;
  if (game.hintTimer > 0) {
    game.hintTimer -= step;
    if (game.hintTimer <= 0) game.hintSpot = null;
  }
  if (game.wrongTimer > 0) {
    game.wrongTimer -= step;
    if (game.wrongTimer <= 0) game.wrongMark = null;
  }
  if (game.levelDone) return 0;
  game.timeLeft -= step;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.over = true;
    game.won = false;
    game.message = 'Time up! The differences win this round.';
    return EVENT_OVER;
  }
  return 0;
}
