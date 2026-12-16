// The screenshot scenes behind ?shot=play|start|harbor|end. Each one plays the
// real rules forward — clicking real differences through clickAt — so the
// frame is what a short game really looks like: markers on the differences
// found, several still unfound, and the counter showing how many remain.

import { createGame, loadLevel, clickAt, stepGame } from './game.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Click the first `count` differences of the level, letting the clock run. */
function findSome(game, count, secondsEach) {
  for (let i = 0; i < count; i += 1) {
    const spot = game.spots[i];
    clickAt(game, spot.x, spot.y);
    for (let t = 0; t < secondsEach; t += 1 / 60) stepGame(game, 1 / 60);
  }
}

/**
 * Set up the named scene (play, start, harbor or end; any other name is play)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name) {
  const game = createGame();
  if (name === 'start') {
    return { game, screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'harbor') {
    loadLevel(game, 1);
    game.score = 500;
    findSome(game, 4, 6);
    return { game, screen: SCREEN_PLAY, best: game.score };
  }
  if (name === 'end') {
    loadLevel(game, 2);
    game.score = 1200;
    findSome(game, game.spots.length, 4);
    return { game, screen: SCREEN_OVER, best: game.score };
  }
  findSome(game, 3, 7);
  return { game, screen: SCREEN_PLAY, best: game.score };
}
