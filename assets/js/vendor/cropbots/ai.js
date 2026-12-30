// Adapted from Cropbots (2025), MIT License. See LICENSE-CROPBOTS.
function buildNavMesh() {
  const nodes = [];
  const nodeIndex = new Map();
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = y * cols + x;
      if (colliderMask[idx] === 0) {
        nodeIndex.set(`${x},${y}`, nodes.length);
        nodes.push({ x, y, neighbors: [] });
      }
    }
  }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const node of nodes) {
    for (const [dx, dy] of dirs) {
      const key = `${node.x + dx},${node.y + dy}`;
      if (nodeIndex.has(key)) node.neighbors.push(nodeIndex.get(key));
    }
  }
  return { nodes, nodeIndex };
}
const navMesh = buildNavMesh();
