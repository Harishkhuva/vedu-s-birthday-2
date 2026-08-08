import { useEffect, useRef } from 'react';
const COLORS = ['#E91E63', '#F48FB1', '#F8BBD0', '#FADADD', '#B76E79', '#D4AF6A', '#F7E7CE'];
function heartPath(ctx, x, y, size) {
    ctx.beginPath();
    const s = size / 16;
    ctx.moveTo(x, y + 4 * s);
    ctx.bezierCurveTo(x, y, x - 5 * s, y, x - 5 * s, y + 4 * s);
    ctx.bezierCurveTo(x - 5 * s, y + 7 * s, x, y + 10 * s, x, y + 12 * s);
    ctx.bezierCurveTo(x, y + 10 * s, x + 5 * s, y + 7 * s, x + 5 * s, y + 4 * s);
    ctx.bezierCurveTo(x + 5 * s, y, x, y, x, y + 4 * s);
    ctx.closePath();
    ctx.fill();
}
function starPath(ctx, cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0)
            ctx.moveTo(x, y);
        else
            ctx.lineTo(x, y);
        const a2 = a + Math.PI / 5;
        ctx.lineTo(cx + Math.cos(a2) * r * 0.45, cy + Math.sin(a2) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
}
/**
 * Fullscreen canvas particle system for confetti + fireworks.
 * Mount once; call `burstConfetti()` or `launchFirework()` via the returned api.
 */
export function ParticleCanvas({ active }) {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const raf = useRef(0);
    const running = useRef(false);
    const lastSpark = useRef(0);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        function resize() {
            if (!canvas)
                return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);
        function loop(t) {
            if (!ctx || !canvas)
                return;
            running.current = active;
            if (!active) {
                raf.current = requestAnimationFrame(loop);
                return;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // ambient sparkles while active
            if (t - lastSpark.current > 80) {
                lastSpark.current = t;
                spawnAmbient();
            }
            const next = [];
            for (const p of particles.current) {
                p.vy += p.gravity;
                p.vx *= 0.99;
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.vr;
                p.life += 1;
                const alpha = 1 - p.life / p.maxLife;
                if (alpha <= 0 || p.y > canvas.height + 40)
                    continue;
                ctx.save();
                ctx.globalAlpha = Math.max(0, alpha);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                if (p.shape === 'rect') {
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                }
                else if (p.shape === 'circle') {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                else if (p.shape === 'heart') {
                    heartPath(ctx, 0, 0, p.size);
                }
                else {
                    starPath(ctx, 0, 0, p.size / 2);
                }
                ctx.restore();
                next.push(p);
            }
            particles.current = next;
            raf.current = requestAnimationFrame(loop);
        }
        function spawnAmbient() {
            if (!canvas)
                return;
            const p = {
                x: Math.random() * canvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 1.5,
                vy: Math.random() * 1.5 + 0.5,
                life: 0,
                maxLife: 220,
                size: Math.random() * 4 + 2,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                shape: 'circle',
                rotation: 0,
                vr: 0,
                gravity: 0.01,
            };
            particles.current.push(p);
        }
        raf.current = requestAnimationFrame(loop);
        // expose API on window for cross-component triggers
        window.__particleApi = {
            confetti: burstConfetti,
            firework: launchFirework,
            hearts: burstHearts,
        };
        function burstConfetti(x, y, n = 140) {
            if (!canvas)
                return;
            const cx = x ?? canvas.width / 2;
            const cy = y ?? canvas.height / 2;
            const shapes = ['rect', 'circle', 'star', 'heart'];
            for (let i = 0; i < n; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 9 + 4;
                particles.current.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 4,
                    life: 0,
                    maxLife: 140 + Math.random() * 60,
                    size: Math.random() * 8 + 5,
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                    shape: shapes[Math.floor(Math.random() * shapes.length)],
                    rotation: Math.random() * Math.PI,
                    vr: (Math.random() - 0.5) * 0.3,
                    gravity: 0.18,
                });
            }
        }
        function burstHearts(x, y, n = 30) {
            if (!canvas)
                return;
            const cx = x ?? canvas.width / 2;
            const cy = y ?? canvas.height / 2;
            for (let i = 0; i < n; i++) {
                const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
                const speed = Math.random() * 6 + 3;
                particles.current.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 0,
                    maxLife: 160,
                    size: Math.random() * 10 + 8,
                    color: COLORS[Math.floor(Math.random() * 3)],
                    shape: 'heart',
                    rotation: 0,
                    vr: (Math.random() - 0.5) * 0.1,
                    gravity: 0.08,
                });
            }
        }
        function launchFirework(x, y) {
            if (!canvas)
                return;
            const cx = x ?? Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
            const cy = y ?? Math.random() * canvas.height * 0.4 + canvas.height * 0.1;
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            const n = 90;
            for (let i = 0; i < n; i++) {
                const angle = (Math.PI * 2 * i) / n + Math.random() * 0.1;
                const speed = Math.random() * 6 + 3;
                particles.current.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 0,
                    maxLife: 90 + Math.random() * 40,
                    size: Math.random() * 3 + 2,
                    color,
                    shape: 'circle',
                    rotation: 0,
                    vr: 0,
                    gravity: 0.06,
                });
            }
        }
        return () => {
            cancelAnimationFrame(raf.current);
            window.removeEventListener('resize', resize);
            delete window.__particleApi;
        };
    }, [active]);
    return (<canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[60]" style={{ width: '100vw', height: '100vh' }}/>);
}
export function getParticleApi() {
    return window.__particleApi;
}
