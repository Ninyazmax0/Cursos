export const PLAYER_DIRECTION_ROWS = Object.freeze({
  down: 0,
  left: 1,
  right: 2,
  up: 3,
});

/** Return the frame and row to sample from the 4x4 explorer sprite sheet. */
export function getHeroAnimation({ time = 0, speed = 0, facing = 'down', actionUntil = 0, celebrateUntil = 0 } = {}) {
  const row = PLAYER_DIRECTION_ROWS[facing] ?? PLAYER_DIRECTION_ROWS.down;
  let frame = 0;
  let mode = 'idle';

  if (time < celebrateUntil) {
    mode = 'celebrate';
    frame = Math.floor(time / 92) % 4;
  } else if (time < actionUntil) {
    mode = 'action';
    frame = [0, 1, 2, 1][Math.floor(time / 105) % 4];
  } else if (speed > 0.42) {
    mode = 'walk';
    frame = Math.floor(time / 118) % 4;
  }

  return { row, frame, mode };
}

/** Procedural four-beat hover loop for Byte, in addition to the pixel sprite. */
export function getCompanionMotion(time = 0, reacting = false) {
  const frame = Math.floor(time / (reacting ? 100 : 155)) % 4;
  const hover = [-1, -4, -6, -3][frame];
  const tilt = [-0.035, -0.012, 0.035, 0.012][frame];
  const scaleY = [0.98, 1.015, 1.045, 1.015][frame];
  const pulse = 0.35 + (Math.sin(time / (reacting ? 74 : 190)) + 1) * 0.24;
  return { frame, hover, tilt, scaleY, pulse };
}
