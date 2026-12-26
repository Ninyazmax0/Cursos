// Adapted from Cropbots (2025), MIT License. See LICENSE-CROPBOTS.
const mapPixelWidth = 512 * 64;
const mapPixelHeight = 512 * 64;
const tileSize = 64;
const thickness = Math.max(tileSize, 16);
const cols = Math.ceil(mapPixelWidth / tileSize);
const rows = Math.ceil(mapPixelHeight / tileSize);
const tileCount = cols * rows;
const CHUNK_TILES = 16;
const CHUNK_PX = CHUNK_TILES * tileSize;
const chunkCols = Math.ceil(cols / CHUNK_TILES);
const chunkRows = Math.ceil(rows / CHUNK_TILES);
const chunkCount = chunkCols * chunkRows;
const map = add([pos(0, 0), scale(1), layer('bg')]);
const mapOverlay = add([pos(0, 0), scale(1), layer('fg')]);
const mapBgIdx = new Uint16Array(tileCount);
const mapFgIdx = new Uint16Array(tileCount);
const colliderMask = new Uint8Array(tileCount);
const mapOverlayIdx = new Uint16Array(tileCount);
const chunks = Array.from({ length: chunkCount }, () => ({ visible: false, bodies: [], lastSeen: 0 }));
let frameCounter = 0;

function tileIndexAt(x, y) { return y * cols + x; }
function chunkIndexAt(cx, cy) { return cy * chunkCols + cx; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function canPlaceTree(x, y) {
  for (let dy = 0; dy < 4; dy++) {
    for (let dx = 0; dx < 3; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
        const idx = tileIndexAt(nx, ny);
        if (mapFgIdx[idx] !== 0 || mapOverlayIdx[idx] !== 0) return false;
      }
    }
  }
  return true;
}

function createTiles() {
  mapBgIdx.fill(24);
  let seed = 418;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = tileIndexAt(x, y);
      const r = random();
      if (r < 0.018 && canPlaceTree(x, y)) {
        const sprites = [157, 158, 174, 175, 191, 192];
        for (let ty = 0; ty < 3; ty++) {
          for (let tx = 0; tx < 2; tx++) {
            const treeIdx = tileIndexAt(x + tx, y + ty);
            const spriteIdx = sprites[ty * 2 + tx];
            if (ty < 2) mapOverlayIdx[treeIdx] = spriteIdx;
            else { mapFgIdx[treeIdx] = spriteIdx; colliderMask[treeIdx] = 1; }
          }
        }
      } else if (r < 0.075 && mapFgIdx[idx] === 0 && mapOverlayIdx[idx] === 0) {
        mapFgIdx[idx] = 56 + Math.round(random());
        colliderMask[idx] = 1;
      }
    }
  }
  const boundaries = [
    { _pos: [0, -thickness], size: [mapPixelWidth, thickness] },
    { _pos: [0, mapPixelHeight], size: [mapPixelWidth, thickness] },
    { _pos: [-thickness, 0], size: [thickness, mapPixelHeight] },
    { _pos: [mapPixelWidth, 0], size: [thickness, mapPixelHeight] },
  ];
  boundaries.forEach(({ _pos, size }) => {
    map.add([pos(..._pos), area({ shape: new Rect(vec2(0), ...size) }), body({ isStatic: true })]);
  });
}
createTiles();

function createChunkColliders(cx, cy) {
  const chunk = chunks[chunkIndexAt(cx, cy)];
  if (!chunk || chunk.visible) return;
  const startX = cx * CHUNK_TILES, startY = cy * CHUNK_TILES;
  const endX = Math.min(startX + CHUNK_TILES, cols), endY = Math.min(startY + CHUNK_TILES, rows);
  for (let y = startY; y < endY; y++) {
    let x = startX;
    while (x < endX) {
      const idx = tileIndexAt(x, y);
      if (colliderMask[idx]) {
        let sx = x, ex = x + 1;
        while (ex < endX && colliderMask[tileIndexAt(ex, y)]) ex++;
        const bodyEnt = map.add([pos(sx * tileSize, y * tileSize), area({ shape: new Rect(vec2(0), (ex - sx) * tileSize, tileSize) }), body({ isStatic: true })]);
        chunk.bodies.push(bodyEnt);
        x = ex;
      } else x++;
    }
  }
  chunk.visible = true;
  chunk.lastSeen = frameCounter;
}

function removeChunkColliders(cx, cy) {
  const chunk = chunks[chunkIndexAt(cx, cy)];
  if (!chunk || !chunk.visible) return;
  chunk.bodies.forEach(body => { try { destroy(body); } catch {} });
  chunk.bodies.length = 0;
  chunk.visible = false;
}

let lastVisibleChunks = { minChunkX: 0, maxChunkX: 0, minChunkY: 0, maxChunkY: 0 };
function updateVisibleChunks(minTileX, maxTileX, minTileY, maxTileY) {
  frameCounter++;
  if (frameCounter % 3 === 0) {
    const minChunkX = clamp(Math.floor(minTileX / CHUNK_TILES), 0, chunkCols - 1);
    const maxChunkX = clamp(Math.floor(maxTileX / CHUNK_TILES), 0, chunkCols - 1);
    const minChunkY = clamp(Math.floor(minTileY / CHUNK_TILES), 0, chunkRows - 1);
    const maxChunkY = clamp(Math.floor(maxTileY / CHUNK_TILES), 0, chunkRows - 1);
    for (let cy = 0; cy < chunkRows; cy++) {
      for (let cx = 0; cx < chunkCols; cx++) {
        const inView = cx >= minChunkX && cx <= maxChunkX && cy >= minChunkY && cy <= maxChunkY;
        if (inView) createChunkColliders(cx, cy);
        else if (chunks[chunkIndexAt(cx, cy)].visible) removeChunkColliders(cx, cy);
      }
    }
    lastVisibleChunks = { minChunkX, maxChunkX, minChunkY, maxChunkY };
  }
  return lastVisibleChunks;
}
