import { portrait } from '../data/portrait';

const NAVY = '#1B1464';
const CORAL = '#FF4D6D';
const YELLOW = '#FFB400';
const TEAL = '#00A896';
const VIOLET = '#7B5CFF';
const PALETTE = [NAVY, CORAL, YELLOW, TEAL, VIOLET];
const PORTRAIT_TONES = [NAVY, '#6A3FD8', '#E8476A', '#FF8F5E', '#FFBE85'];

const PALETTE_RGB = PALETTE.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
const nearestColor = (r, g, b) => {
    const distances = PALETTE_RGB.map(([pr, pg, pb]) => (pr - r) ** 2 + (pg - g) ** 2 + (pb - b) ** 2);
    return PALETTE[distances.indexOf(Math.min(...distances))];
};

const box = (ctx, color, x, y, w, h, r = 0) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
};
const disc = (ctx, color, x, y, r) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
};
const erase = (ctx, paint) => {
    ctx.globalCompositeOperation = 'destination-out';
    paint();
    ctx.globalCompositeOperation = 'source-over';
};

// Each drawing is painted once on a hidden canvas, then sampled into dots.
const drawings = {
    name: [1000, 170, (ctx) => {
        ctx.font = '900 176px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const letters = [...'TAMANNA'];
        const widths = letters.map((letter) => ctx.measureText(letter).width);
        let x = 500 - widths.reduce((sum, w) => sum + w, 0) / 2;
        letters.forEach((letter, i) => {
            ctx.fillStyle = PALETTE[i % PALETTE.length];
            ctx.fillText(letter, x + widths[i] / 2, 92);
            x += widths[i];
        });
    }],
    atom: [300, 300, (ctx) => {
        [CORAL, TEAL, VIOLET].forEach((color, i) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 12;
            ctx.beginPath();
            ctx.ellipse(150, 150, 138, 53, (i * Math.PI) / 3, 0, Math.PI * 2);
            ctx.stroke();
        });
        disc(ctx, NAVY, 150, 150, 27);
    }],
    // A lit oil lamp, for Nyota's family celebrations.
    diya: [300, 300, (ctx) => {
        const flame = (color, top, half, bottom) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(150, top);
            ctx.bezierCurveTo(150 + half * 0.5, top + 45, 150 + half * 1.6, bottom - 14, 150, bottom);
            ctx.bezierCurveTo(150 - half * 1.6, bottom - 14, 150 - half * 0.5, top + 45, 150, top);
            ctx.fill();
        };
        flame(CORAL, 34, 38, 160);
        flame(YELLOW, 82, 22, 156);
        for (let i = 0; i < 9; i += 1) {
            const angle = Math.PI * (1.08 + i * 0.105);
            disc(ctx, i % 2 ? VIOLET : YELLOW, 150 + Math.cos(angle) * 128, 150 + Math.sin(angle) * 128, 9);
        }
        ctx.fillStyle = NAVY;
        ctx.beginPath();
        ctx.moveTo(18, 172);
        ctx.quadraticCurveTo(150, 212, 282, 172);
        ctx.bezierCurveTo(262, 250, 212, 266, 150, 266);
        ctx.bezierCurveTo(88, 266, 38, 250, 18, 172);
        ctx.fill();
        [80, 115, 150, 185, 220].forEach((x, i) => {
            const y = 224 + (i === 2 ? 8 : i % 2 ? 5 : -2);
            erase(ctx, () => disc(ctx, '#000', x, y, 12));
            disc(ctx, i % 2 ? TEAL : YELLOW, x, y, 9);
        });
        box(ctx, CORAL, 104, 272, 92, 14, 7);
    }],
    radar: [300, 300, (ctx) => {
        [[140, VIOLET], [104, CORAL], [68, YELLOW]].forEach(([radius, color], i) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 13;
            ctx.beginPath();
            ctx.arc(150, 150, radius, i * 1.4, i * 1.4 + 5);
            ctx.stroke();
        });
        disc(ctx, NAVY, 150, 150, 34);
        disc(ctx, TEAL, 250, 62, 20);
    }],
    truck: [340, 220, (ctx) => {
        box(ctx, TEAL, 8, 52, 196, 102, 8);
        ctx.fillStyle = VIOLET;
        ctx.beginPath();
        [[212, 40], [276, 40], [312, 96], [332, 108], [332, 164], [212, 164]].forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.fill();
        ctx.clearRect(228, 56, 34, 38);
        box(ctx, YELLOW, 316, 120, 16, 16, 4);
        box(ctx, NAVY, 8, 158, 326, 12);
        [66, 268].forEach((x) => {
            ctx.clearRect(x - 30, 142, 60, 60);
            disc(ctx, NAVY, x, 176, 28);
            erase(ctx, () => disc(ctx, '#000', x, 176, 11));
        });
    }],
    phone: [170, 300, (ctx) => {
        box(ctx, NAVY, 8, 6, 154, 288, 28);
        ctx.clearRect(22, 32, 126, 236);
        [50, 84, 40, 104, 126].forEach((h, i) => box(ctx, i % 2 ? CORAL : TEAL, 32 + i * 22, 176 - h, 16, h, 4));
        [0, 1, 2].forEach((i) => {
            box(ctx, VIOLET, 32, 194 + i * 24, 62, 10, 5);
            box(ctx, YELLOW, 110, 192 + i * 24, 28, 14, 7);
        });
    }],
    bag: [260, 300, (ctx) => {
        ctx.strokeStyle = NAVY;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(130, 90, 52, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = CORAL;
        ctx.beginPath();
        [[28, 88], [232, 88], [250, 290], [10, 290]].forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.fill();
        box(ctx, NAVY, 71, 84, 14, 40, 7);
        box(ctx, NAVY, 175, 84, 14, 40, 7);
        ctx.strokeStyle = YELLOW;
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(130, 178, 46, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
    }],
    bell: [300, 300, (ctx) => {
        disc(ctx, NAVY, 150, 30, 18);
        ctx.fillStyle = VIOLET;
        ctx.beginPath();
        ctx.moveTo(40, 226);
        ctx.bezierCurveTo(84, 186, 56, 44, 150, 44);
        ctx.bezierCurveTo(244, 44, 216, 186, 260, 226);
        ctx.fill();
        box(ctx, NAVY, 28, 232, 244, 18, 9);
        disc(ctx, YELLOW, 150, 272, 20);
        erase(ctx, () => disc(ctx, '#000', 228, 76, 44));
        disc(ctx, CORAL, 228, 76, 34);
    }],
    book: [340, 250, (ctx) => {
        [[1, TEAL], [-1, VIOLET]].forEach(([side, color]) => {
            const x = (offset) => 170 + side * offset;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(x(6), 44);
            ctx.quadraticCurveTo(x(80), 2, x(160), 30);
            ctx.lineTo(x(160), 210);
            ctx.quadraticCurveTo(x(80), 182, x(6), 226);
            ctx.fill();
            erase(ctx, () => [0, 1, 2].forEach((i) => box(ctx, '#000', Math.min(x(34), x(136)), 66 + i * 36, 102, 14, 7)));
        });
        box(ctx, NAVY, 164, 40, 12, 196, 6);
        box(ctx, CORAL, 268, 14, 20, 62, 3);
    }],
    climb: [300, 300, (ctx) => {
        box(ctx, NAVY, 16, 14, 9, 272);
        box(ctx, NAVY, 16, 277, 272, 9);
        [60, 96, 142, 196, 250].forEach((h, i) => box(ctx, PALETTE[1 + (i % 4)], 42 + i * 49, 270 - h, 34, h, 7));
        ctx.strokeStyle = NAVY;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(40, 190);
        ctx.quadraticCurveTo(170, 160, 262, 8);
        ctx.stroke();
    }],
    envelope: [320, 240, (ctx) => {
        box(ctx, CORAL, 8, 24, 304, 204, 20);
        erase(ctx, () => {
            ctx.lineWidth = 13;
            ctx.beginPath();
            ctx.moveTo(16, 40);
            ctx.lineTo(160, 146);
            ctx.lineTo(304, 40);
            ctx.stroke();
        });
        disc(ctx, YELLOW, 294, 32, 24);
    }],
};

const samplePortrait = () => ({
    width: portrait[0].length,
    height: portrait.length,
    step: 1,
    size: 0.53,
    points: portrait.flatMap((row, y) =>
        [...row].flatMap((tone, x) => (tone === '.' ? [] : [[x, y, PORTRAIT_TONES[tone]]]))),
});

export const sampleShape = (name) => {
    if (name === 'portrait') return samplePortrait();
    const [width, height, paint] = drawings[name];
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    paint(ctx);
    const { data } = ctx.getImageData(0, 0, width, height);
    const points = [];
    for (let y = 1; y < height; y += 2) {
        for (let x = 1; x < width; x += 2) {
            const i = (y * width + x) * 4;
            if (data[i + 3] > 140) points.push([x, y, nearestColor(data[i], data[i + 1], data[i + 2])]);
        }
    }
    return { width, height, step: 2, size: 0.46, points };
};
