// Boot and the one loop: input is read as it lands, the clock advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves
// between three screens: title, play and round over.
//
// ?shot=play|start|harbor|end stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.

import { BEST_KEY, PANEL, STEP } from './config.js';
import { createGame, clickAt, askHint, advance, stepGame, EVENT_OVER, EVENT_LEVEL } from './game.js';
import { ACTION_CONFIRM, ACTION_HINT, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name);
  let painted = 0;
  function paint() {
    renderer.draw(scene.game, scene.screen, scene.best, 0.4);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = SCREEN_TITLE;
  let best = readBest();
  const game = createGame();
  game.best = best;
  // For testing and debugging: the live game, readable from the page.
  window.__game = game;
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each find.
  function announce(message) {
    status.textContent = message;
  }

  function confirm(viaPointer = false) {
    if (screen === SCREEN_TITLE) {
      screen = SCREEN_PLAY;
      announce('Playing. Click a difference on either picture.');
    } else if (screen === SCREEN_OVER) {
      advance(game);
      screen = SCREEN_PLAY;
      announce('Playing again. Click a difference on either picture.');
    } else if (game.levelDone) {
      advance(game);
      announce(game.message);
    } else if (!viaPointer) {
      // Enter with the crosshair: mark where the arrows have moved it.
      clickAt(game, game.cursor.x, game.cursor.y);
      announce(game.message);
      afterEvents();
    }
  }

  function afterEvents() {
    if (game.over) {
      screen = SCREEN_OVER;
      if (game.score > best) {
        best = game.score;
        saveBest(best);
      }
      announce(game.message);
    }
  }

  createInput(canvas, {
    onPoint(point) {
      if (screen !== SCREEN_PLAY) return;
      clickAt(game, point.x, point.y);
      announce(game.message);
      afterEvents();
    },
    onAction(action, viaPointer) {
      if (action === ACTION_HINT && screen === SCREEN_PLAY) {
        askHint(game);
        announce(game.message);
      } else if (action === ACTION_CONFIRM) {
        confirm(viaPointer);
      }
    },
    onMove(dx, dy) {
      game.cursor.x = Math.min(PANEL.w, Math.max(0, game.cursor.x + dx));
      game.cursor.y = Math.min(PANEL.h, Math.max(0, game.cursor.y + dy));
    },
  });

  function frame(now) {
    const elapsed = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    if (screen === SCREEN_PLAY) {
      accumulator += elapsed;
      while (accumulator >= STEP) {
        const events = stepGame(game, STEP);
        accumulator -= STEP;
        if (events & EVENT_OVER) afterEvents();
        if (events & EVENT_LEVEL) announce(game.message);
      }
    }
    renderer.draw(game, screen, best, now / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
