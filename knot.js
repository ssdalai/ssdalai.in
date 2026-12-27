// Draw a tube around a parametric curve, sorting the surface patches by depth.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const { sin, cos, hypot, PI } = Math;
const shapes = ["Trefoil", "Cinquefoil", "Torus"];
let shape = 0,
  angle = -0.32,
  tilt = 0.42;
function path(t) {
  if (shape === 3) return [2.7 * cos(t), 2.7 * sin(t), 1.4 * sin(5 * t)];
  if (shape === 2) return [2.5 * cos(t), 2.5 * sin(t), 1.2 * sin(3 * t)];
  const n = shape === 1 ? 5 : 3;
  const r = 2.15 + 1.05 * cos(n * t);
  return [r * cos(2 * t), r * sin(2 * t), 1.28 * sin(n * t)];
}
const unit = (v) => v.map((x) => x / hypot(...v));
const cross = ([x, y, z], [a, b, c]) => [
  y * c - z * b,
  z * a - x * c,
  x * b - y * a,
];
function mesh() {
  const rings = [];
  const count = shape === 1 ? 260 : 192;
  const radius = [0.83, 0.56, 0.96, 0.64][shape];
  for (let i = 0; i <= count; i++) {
    const t = (2 * PI * i) / count,
      p = path(t);
    const tangent = unit(path(t + 0.001).map((x, k) => x - p[k]));
    const normal = unit(cross(tangent, [0, 0, 1]));
    const side = cross(normal, tangent);
    const ring = [];
    for (let j = 0; j <= 32; j++) {
      const a = (j * PI) / 16;
      const n = normal.map((x, k) => cos(a) * x + sin(a) * side[k]);
      ring.push([...p.map((x, k) => x + radius * n[k]), ...n]);
    }
    rings.push(ring);
  }
  return rings;
}
let rings = mesh();
function draw() {
  const w = canvas.width,
    h = canvas.height;
  const ca = cos(angle),
    sa = sin(angle),
    ct = cos(tilt),
    st = sin(tilt);
  const faces = [];
  let left = Infinity,
    right = -Infinity,
    top = Infinity,
    bottom = -Infinity;
  const points = rings.map((r) =>
    r.map(([x, y, z, a, b, c]) => {
      const u = x * ca - y * sa,
        v = (x * sa + y * ca) * ct - z * st;
      left = Math.min(left, u);
      right = Math.max(right, u);
      top = Math.min(top, v);
      bottom = Math.max(bottom, v);
      const light =
        -(a * ca - b * sa) * 0.35 -
        ((a * sa + b * ca) * ct - c * st) * 0.55 +
        ((a * sa + b * ca) * st + c * ct) * 0.65;
      return [u, v, (x * sa + y * ca) * st + z * ct, light];
    }),
  );
  for (let i = 1; i < points.length; i++)
    for (let j = 1; j <= 32; j++) {
      const a = points[i - 1][j - 1],
        b = points[i][j - 1],
        c = points[i][j],
        d = points[i - 1][j];
      faces.push({ a, b, c, d, z: (a[2] + b[2] + c[2] + d[2]) / 4 });
    }
  const scale = 0.92 * Math.min(w / (right - left), h / (bottom - top));
  ctx.resetTransform();
  ctx.clearRect(0, 0, w, h);
  ctx.translate(w / 2, h * 0.48);
  ctx.scale(scale, scale);
  ctx.translate(-(left + right) / 2, -(top + bottom) / 2);
  for (const { a, b, c, d, z } of faces.sort((p, q) => p.z - q.z)) {
    const light = 46 + 14 * a[3] + z * 4;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = "hsl(15 100% " + light + "%)";
    ctx.fill();
    ctx.lineWidth = 0.009;
    ctx.strokeStyle = "rgba(111,28,2,.52)";
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.lineWidth = 0.018;
    ctx.strokeStyle = "rgba(83,20,4,.76)";
    ctx.stroke();
  }
}
new ResizeObserver(() => {
  canvas.width = canvas.clientWidth * 2;
  canvas.height = canvas.clientHeight * 2;
  draw();
}).observe(canvas);
document.querySelector("#shuffle").onclick = () => {
  shape = (shape + 1) % shapes.length;
  document.querySelector("#caption").textContent =
    "Fig. 0" + (shape + 1) + " / " + shapes[shape];
  rings = mesh();
  draw();
};
canvas.onpointerdown = (e) => canvas.setPointerCapture(e.pointerId);
canvas.onpointermove = (e) => {
  if (!canvas.hasPointerCapture(e.pointerId)) return;
  angle += e.movementX * 0.012;
  tilt += e.movementY * 0.012;
  draw();
};
canvas.addEventListener("keydown", (e) => {
  const d = {
    ArrowLeft: [-0.15, 0],
    ArrowRight: [0.15, 0],
    ArrowUp: [0, -0.15],
    ArrowDown: [0, 0.15],
  }[e.key];
  if (d) {
    e.preventDefault();
    angle += d[0];
    tilt += d[1];
    draw();
  }
});
window.addEventListener("bonus", () => {
  shape = 3;
  rings = mesh();
  draw();
  document.querySelector("#caption").textContent = "Fig. 04 / Hidden wave";
  canvas.focus();
});
