export function createNetworkView(canvas) {
    const ctx = canvas.getContext('2d');
    const state = { weights: null, loss: null, prediction: null };
    const nodes = [
        { id: 'x1', x: 70, y: 75, label: 'Humedad' },
        { id: 'x2', x: 70, y: 205, label: 'Luz' },
        { id: 'h1', x: 285, y: 75, label: 'Oculta 1' },
        { id: 'h2', x: 285, y: 205, label: 'Oculta 2' },
        { id: 'out', x: 495, y: 140, label: 'Riego' }
    ];
    const links = [['x1', 'h1'], ['x1', 'h2'], ['x2', 'h1'], ['x2', 'h2'], ['h1', 'out'], ['h2', 'out']];

    function draw() {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        canvas.width = 570 * ratio;
        canvas.height = 280 * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, 570, 280);
        const bg = ctx.createLinearGradient(0, 0, 570, 280);
        bg.addColorStop(0, '#0b1026'); bg.addColorStop(1, '#17132f');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 570, 280);
        ctx.strokeStyle = 'rgba(167,139,250,.12)';
        for (let x = 0; x < 570; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 280); ctx.stroke(); }
        for (let y = 0; y < 280; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(570, y); ctx.stroke(); }

        for (const [from, to] of links) {
            const a = nodes.find(node => node.id === from), b = nodes.find(node => node.id === to);
            const weight = state.weights?.[from]?.[to];
            ctx.strokeStyle = weight === undefined ? 'rgba(122,162,247,.28)' : weight >= 0 ? '#34d399' : '#fb7185';
            ctx.lineWidth = weight === undefined ? 1 : Math.min(4, 1 + Math.abs(weight));
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (weight !== undefined) {
                ctx.fillStyle = '#aab5d4'; ctx.font = '9px monospace'; ctx.textAlign = 'center';
                ctx.fillText(weight.toFixed(2), (a.x + b.x) / 2, (a.y + b.y) / 2 - 5);
            }
        }
        for (const node of nodes) {
            const gradient = ctx.createRadialGradient(node.x - 6, node.y - 6, 2, node.x, node.y, 28);
            gradient.addColorStop(0, '#d8b4fe'); gradient.addColorStop(0.35, '#8b5cf6'); gradient.addColorStop(1, '#312e81');
            ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(node.x, node.y, 24, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#c4b5fd'; ctx.lineWidth = 1; ctx.stroke();
            ctx.fillStyle = '#eef2ff'; ctx.font = '10px system-ui'; ctx.textAlign = 'center'; ctx.fillText(node.label, node.x, node.y + 39);
        }
        ctx.textAlign = 'left'; ctx.font = '11px monospace';
        if (state.loss !== null) { ctx.fillStyle = '#fbbf24'; ctx.fillText(`Pérdida: ${state.loss.toFixed(5)}`, 18, 25); }
        if (state.prediction !== null) { ctx.fillStyle = '#a7f3d0'; ctx.fillText(`Salida: ${state.prediction.toFixed(3)}`, 18, 43); }
    }
    draw();

    return {
        setWeights(weights) { state.weights = weights; draw(); },
        setLoss(loss) { state.loss = loss; draw(); },
        setPrediction(prediction) { state.prediction = prediction; draw(); },
        snapshot() { return { ...state }; }
    };
}
