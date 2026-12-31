const TAU = Math.PI * 2;
const FLOATS_PER_DOT = 6; // x, y, radius, red, green, blue

const VERTEX = `
attribute vec2 position;
attribute float radius;
attribute vec3 color;
uniform vec2 size;
uniform float ratio;
varying vec3 dotColor;
varying float dotSize;
void main() {
    vec2 clip = position / size * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    dotSize = radius * 2.0 * ratio + 1.0;
    gl_PointSize = dotSize;
    dotColor = color;
}`;
const FRAGMENT = `
precision mediump float;
varying vec3 dotColor;
varying float dotSize;
void main() {
    float edge = (0.5 - distance(gl_PointCoord, vec2(0.5))) * dotSize;
    float alpha = clamp(edge, 0.0, 1.0);
    gl_FragColor = vec4(dotColor * alpha, alpha);
}`;

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

// Draws every dot in a single call on the graphics chip.
const createWebGlRenderer = (canvas) => {
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true });
    if (!gl) return null;

    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    });
    const colors = new Map();
    let uniforms;
    let ratio = 1;
    let data = new Float32Array(0);

    const setUp = () => {
        gl.linkProgram(program);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        [['position', 2, 0], ['radius', 1, 2], ['color', 3, 3]].forEach(([name, length, offset]) => {
            const location = gl.getAttribLocation(program, name);
            gl.enableVertexAttribArray(location);
            gl.vertexAttribPointer(location, length, gl.FLOAT, false, FLOATS_PER_DOT * 4, offset * 4);
        });
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        uniforms = { size: gl.getUniformLocation(program, 'size'), ratio: gl.getUniformLocation(program, 'ratio') };
    };
    setUp();

    return {
        resize: (width, height, pixelRatio) => {
            ratio = pixelRatio;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(uniforms.size, width, height);
            gl.uniform1f(uniforms.ratio, ratio);
        },
        draw: (dots) => {
            if (data.length !== dots.length * FLOATS_PER_DOT) data = new Float32Array(dots.length * FLOATS_PER_DOT);
            dots.forEach(({ x, y, r, target }, i) => {
                if (!colors.has(target.color)) colors.set(target.color, toRgb(target.color));
                const [red, green, blue] = colors.get(target.color);
                const o = i * FLOATS_PER_DOT;
                data[o] = x;
                data[o + 1] = y;
                data[o + 2] = r;
                data[o + 3] = red;
                data[o + 4] = green;
                data[o + 5] = blue;
            });
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
            gl.drawArrays(gl.POINTS, 0, dots.length);
        },
    };
};

const createCanvasRenderer = (canvas) => {
    const ctx = canvas.getContext('2d');
    let size = [0, 0];
    return {
        resize: (width, height, ratio) => {
            size = [width, height];
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        },
        draw: (dots) => {
            ctx.clearRect(0, 0, ...size);
            dots.forEach(({ x, y, r, target }) => {
                ctx.fillStyle = target.color;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, TAU);
                ctx.fill();
            });
        },
    };
};

export const createRenderer = (canvas) => createWebGlRenderer(canvas) ?? createCanvasRenderer(canvas);
