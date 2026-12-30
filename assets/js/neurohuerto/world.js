export function createWorld() {
    const sprites = ['robot', ...[24, 10, 11, 12, 13, 14, 15, 56, 57, 157, 158, 174, 175, 191, 192].map(id => `tile-${id}`)];
    for (const name of sprites) loadSprite(name, new URL(`../../img/neurohuerto/${name}.png`, import.meta.url).href);
    loadSprite('chunk-24', new URL('../../img/neurohuerto/chunk-24.png', import.meta.url).href);

    const plots = [
        { id: 0, x: 22, y: 24, moisture: 0.24, light: 0.62 },
        { id: 1, x: 24, y: 24, moisture: 0.48, light: 0.71 },
        { id: 2, x: 26, y: 24, moisture: 0.18, light: 0.56 },
        { id: 3, x: 22, y: 26, moisture: 0.72, light: 0.38 },
        { id: 4, x: 24, y: 26, moisture: 0.35, light: 0.81 },
        { id: 5, x: 26, y: 26, moisture: 0.55, light: 0.66 }
    ];
    const robot = add([sprite('robot'), pos(24 * 64, 22 * 64), area(), body(), scale(4), layer('obj')]);
    let target = { x: 24 * 64, y: 22 * 64 };
    let decision = null;

    for (const plot of plots) {
        const idx = tileIndexAt(plot.x, plot.y);
        mapFgIdx[idx] = 10;
        mapOverlayIdx[idx] = 0;
        colliderMask[idx] = 0;
    }
    setCamPos(24 * 64, 24 * 64);

    robot.onUpdate(() => {
        robot.pos = robot.pos.lerp(target, 0.035);
        robot.flipX = target.x < robot.pos.x;
    });

    return {
        setTile(x, y, tile) {
            const idx = tileIndexAt(x, y);
            mapFgIdx[idx] = tile;
        },
        setMoisture(id, value) {
            const plot = plots.find(item => item.id === id);
            if (!plot) return;
            plot.moisture = Math.max(0, Math.min(1, value));
            const tile = plot.moisture < 0.35 ? 10 : plot.moisture < 0.65 ? 13 : 14;
            mapFgIdx[tileIndexAt(plot.x, plot.y)] = tile;
        },
        setRobotDecision(nextDecision) {
            decision = nextDecision;
            if (decision && decision.action === 'regar') {
                const plot = plots.find(item => item.id === decision.plotId);
                if (plot) {
                    target = { x: plot.x * 64, y: plot.y * 64 };
                    mapFgIdx[tileIndexAt(plot.x, plot.y)] = 15;
                }
            } else {
                target = { x: 24 * 64, y: 22 * 64 };
            }
        },
        snapshot() {
            return { plots: plots.map(plot => ({ ...plot })), decision: decision ? { ...decision } : null, robot: { x: robot.pos.x, y: robot.pos.y } };
        }
    };
}
