import { createRenderer } from './renderers';
import { sampleShape } from './shapes';

const PHONE_WIDTH = 800;
const TAU = Math.PI * 2;
// Dots move in fixed steps of 1/60 s, so speed is the same on slow phones and 120 Hz screens.
const STEP = 1000 / 60;
const MAX_STEPS = 12;

// How each shape moves once its dots have settled. `t` is seconds since it appeared.
const MOTION = {
    name: () => ({ wave: 9 }),
    atom: (t) => ({ angle: t * 0.28 }),
    radar: (t) => ({ angle: -t * 0.4 }),
    diya: (t) => ({ dy: Math.sin(t * 1.4) * 6 }),
    truck: (t, width) => ({ dx: Math.sin(t * 1.1) * width * 0.035, dy: -Math.abs(Math.sin(t * 9)) * 4 }),
    phone: (t) => ({ dy: Math.sin(t * 1.4) * 8 }),
    bag: (t) => ({ angle: Math.sin(t * 1.5) * 0.06 }),
    bell: (t) => ({ angle: Math.sin(t * 2.4) * 0.14 }),
    book: (t) => ({ dy: Math.sin(t * 1.4) * 8 }),
    envelope: (t) => ({ dy: Math.sin(t * 1.8) * 12 }),
};
const STILL = () => ({});

/**
 * Draws thousands of dots that rearrange into a different shape for each section.
 * With `reduced` set, the shapes are drawn without any movement.
 */
export const createDotField = ({ canvas, shapes, reduced }) => {
    const renderer = createRenderer(canvas);
    const samples = shapes.map(sampleShape);
    const pointer = { x: -999, y: -999 };
    const listeners = new AbortController();
    let width = 0;
    let height = 0;
    let layouts = [];
    let dots = [];
    let active = 0;
    let centre = { x: 0, y: 0 };
    let shownAt = 0;
    let frame = 0;

    const layOut = ({ points, step, size, ...shape }, index, count) => {
        const phone = width <= PHONE_WIDTH;
        const isName = shapes[index] === 'name';
        const maxWidth = width * (isName ? 0.88 : phone ? 0.8 : 0.4);
        const maxHeight = height * (isName ? 0.42 : phone ? 0.4 : 0.66);
        const scale = Math.min(maxWidth / shape.width, maxHeight / shape.height);
        const cx = width * (isName || phone ? 0.5 : index % 2 ? 0.27 : 0.73);
        const cy = height * (isName ? 0.38 : phone ? 0.33 : 0.54);
        const gap = Math.sqrt((points.length * step * step) / Math.min(count, points.length)) * scale;

        const order = [...points];
        for (let i = order.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
        }
        const targets = Array.from({ length: count }, (_, i) => {
            const [x, y, color] = order[i % order.length];
            const spread = i >= order.length ? gap * 0.6 : 0;
            return {
                x: cx + (x - shape.width / 2) * scale + (Math.random() - 0.5) * spread,
                y: cy + (y - shape.height / 2) * scale + (Math.random() - 0.5) * spread,
                color,
                r: Math.max(1.1, gap * size),
            };
        });
        return { targets, centre: { x: cx, y: cy } };
    };

    const move = (now) => {
        const seconds = now / 1000;
        const settled = Math.max(0, (now - shownAt) / 1000 - 0.6);
        const { angle = 0, dx = 0, dy = 0, wave = 0 } = (MOTION[shapes[active]] ?? STILL)(settled, width);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        dots.forEach((dot) => {
            const { target } = dot;
            const ox = target.x - centre.x;
            const oy = target.y - centre.y;
            const goalX = centre.x + ox * cos - oy * sin + dx + Math.cos(seconds * 1.3 + dot.phase) * 1.3;
            const goalY = centre.y + ox * sin + oy * cos + dy + Math.sin(seconds * 1.6 + dot.phase) * 1.3
                + (wave && Math.sin(seconds * 1.7 - (target.x / width) * 7) * wave);
            dot.x += (goalX - dot.x) * dot.speed + dot.vx;
            dot.y += (goalY - dot.y) * dot.speed + dot.vy;
            dot.vx *= 0.88;
            dot.vy *= 0.88;
            dot.r += (target.r - dot.r) * 0.08;

            const px = dot.x - pointer.x;
            const py = dot.y - pointer.y;
            const distance = px * px + py * py;
            if (distance > 0 && distance < 9000) {
                const push = ((1 - distance / 9000) * 2.5) / Math.sqrt(distance);
                dot.vx += px * push;
                dot.vy += py * push;
            }
        });
    };

    const show = (index, scatter = true) => {
        active = index;
        if (!layouts.length) return;
        shownAt = performance.now();
        centre = layouts[index].centre;
        dots.forEach((dot, i) => {
            dot.target = layouts[index].targets[i];
            if (scatter) {
                dot.vx = (Math.random() - 0.5) * 26;
                dot.vy = (Math.random() - 0.5) * 26;
            }
        });
        if (reduced) {
            dots.forEach((dot) => Object.assign(dot, { x: dot.target.x, y: dot.target.y, r: dot.target.r }));
            renderer.draw(dots);
        }
    };

    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        renderer.resize(width, height, ratio);
        const count = width <= PHONE_WIDTH ? 3000 : 5400;
        layouts = samples.map((sample, i) => layOut(sample, i, count));
        dots = Array.from({ length: count }, (_, i) => dots[i] ?? {
            x: Math.random() * width,
            y: Math.random() * height,
            r: 2,
            vx: 0,
            vy: 0,
            speed: 0.05 + Math.random() * 0.07,
            phase: Math.random() * TAU,
        });
        show(active, false);
    };

    const burst = (event) => {
        if (event.target.closest('a, button, form')) return;
        dots.forEach((dot) => {
            const dx = dot.x - event.clientX;
            const dy = dot.y - event.clientY;
            const distance = Math.hypot(dx, dy) || 1;
            if (distance > 260) return;
            const force = (1 - distance / 260) * 46;
            dot.vx += (dx / distance) * force;
            dot.vy += (dy / distance) * force;
        });
    };

    const on = (target, type, handler) => target.addEventListener(type, handler, { signal: listeners.signal, passive: true });
    const clearPointer = () => { pointer.x = -999; pointer.y = -999; };

    on(window, 'resize', () => {
        // Phone browsers fire resize when the address bar hides; only the width matters there.
        if (window.innerWidth !== width || window.innerWidth > PHONE_WIDTH) resize();
    });
    if (!reduced) {
        on(window, 'pointermove', (event) => { pointer.x = event.clientX; pointer.y = event.clientY; });
        on(window, 'pointerdown', burst);
        on(window, 'pointerup', (event) => { if (event.pointerType !== 'mouse') clearPointer(); });
        on(window, 'pointercancel', clearPointer);
        on(document.documentElement, 'pointerleave', clearPointer);
    }

    resize();
    if (!reduced) {
        let last = performance.now();
        const loop = (now) => {
            const steps = Math.min(MAX_STEPS, Math.floor((now - last) / STEP + 0.01));
            for (let i = 0; i < steps; i += 1) move(now);
            if (steps > 0) {
                last = steps === MAX_STEPS ? now : last + steps * STEP;
                renderer.draw(dots);
            }
            frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);
    }

    return {
        show,
        destroy: () => {
            cancelAnimationFrame(frame);
            listeners.abort();
        },
    };
};
