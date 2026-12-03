import { CanvasTexture, SRGBColorSpace } from "three";

function makeTexture(canvas) {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

const MONO = '"Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace';
const SANS = '"Helvetica Neue", Arial, sans-serif';

/* ---------- monitor: rehan.ts ---------- */
const C = {
  kw: "#c792ea",
  id: "#f4f1ea",
  key: "#82aaff",
  str: "#c3e88d",
  num: "#f78c6c",
  bool: "#ff9cac",
  pu: "#89ddff",
  com: "#6b7280",
  fn: "#ffcb6b",
};

const CODE = [
  [["const ", C.kw], ["developer", C.id], [" = {", C.pu]],
  [["  name", C.key], [": ", C.pu], ['"Rehan Pathan"', C.str], [",", C.pu]],
  [["  role", C.key], [": ", C.pu], ['"Full-Stack Developer"', C.str], [",", C.pu]],
  [["  stack", C.key], [": [", C.pu], ['"MERN"', C.str], [", ", C.pu], ['"TS"', C.str], [", ", C.pu], ['"AI"', C.str], ["],", C.pu]],
  [["  dsaSolved", C.key], [": ", C.pu], ["1200", C.num], [",", C.pu]],
  [["  openToWork", C.key], [": ", C.pu], ["true", C.bool], [",", C.pu]],
  [["  greet", C.fn], [": () => ", C.pu], ['"Let\'s build something great!"', C.str], [",", C.pu]],
  [["};", C.pu]],
  [],
  [["// ship it 🚀", C.com]],
  [["export default ", C.kw], ["developer", C.id], [";", C.pu]],
];

export function codeTexture() {
  const W = 1280;
  const H = 740;
  const [c, g] = canvas(W, H);
  g.fillStyle = "#15171c";
  g.fillRect(0, 0, W, H);

  // title bar
  g.fillStyle = "#22252c";
  g.fillRect(0, 0, W, 58);
  [["#ff5f57", 34], ["#febc2e", 64], ["#28c840", 94]].forEach(([col, x]) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, 29, 9, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = "#9aa0aa";
  g.font = `26px ${SANS}`;
  g.fillText("rehan.ts", 130, 38);

  g.font = `34px ${MONO}`;
  const lh = 54;
  CODE.forEach((line, i) => {
    const y = 120 + i * lh;
    g.fillStyle = "#4b5160";
    g.textAlign = "right";
    g.fillText(String(i + 1), 70, y);
    g.textAlign = "left";
    let x = 104;
    line.forEach(([text, col]) => {
      g.fillStyle = col;
      g.fillText(text, x, y);
      x += g.measureText(text).width;
    });
  });
  // cursor
  g.fillStyle = "#f4f1ea";
  g.fillRect(104, 120 + CODE.length * lh - 30, 16, 36);
  return makeTexture(c);
}

/* ---------- laptop: contribution graph ---------- */
const GREENS = ["#1a2620", "#0e4429", "#006d32", "#26a641", "#39d353"];

export function contribTexture() {
  const W = 1024;
  const H = 660;
  const [c, g] = canvas(W, H);
  g.fillStyle = "#0e1411";
  g.fillRect(0, 0, W, H);

  g.fillStyle = "#f4f1ea";
  g.font = `bold 46px ${SANS}`;
  g.fillText("rehanpathan650", 56, 92);
  g.fillStyle = "#8b949e";
  g.font = `28px ${SANS}`;
  g.fillText("Hacktoberfest 2024 · 6 PRs merged", 56, 136);

  // deterministic pseudo-random levels
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cols = 22;
  const rows = 7;
  const cell = 36;
  const gap = 6;
  const ox = 56;
  const oy = 180;
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      const r = rnd();
      const lvl = r < 0.18 ? 0 : r < 0.4 ? 1 : r < 0.62 ? 2 : r < 0.84 ? 3 : 4;
      g.fillStyle = GREENS[lvl];
      g.fillRect(ox + x * (cell + gap), oy + y * (cell + gap), cell, cell);
    }
  }

  const ly = oy + rows * (cell + gap) + 40;
  g.fillStyle = "#8b949e";
  g.font = `24px ${SANS}`;
  g.fillText("Less", ox, ly + 20);
  GREENS.forEach((col, i) => {
    g.fillStyle = col;
    g.fillRect(ox + 66 + i * 32, ly, 24, 24);
  });
  g.fillStyle = "#8b949e";
  g.fillText("More", ox + 66 + 5 * 32 + 8, ly + 20);

  g.fillStyle = "#39d353";
  g.font = `30px ${MONO}`;
  g.fillText("$ git push origin main ✓", ox, H - 44);
  return makeTexture(c);
}

/* ---------- scene background: sage → beige ---------- */
export function skyTexture() {
  const [c, g] = canvas(8, 512);
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#6f906f");
  grad.addColorStop(0.55, "#a9b48f");
  grad.addColorStop(1, "#dbd3b5");
  g.fillStyle = grad;
  g.fillRect(0, 0, 8, 512);
  return makeTexture(c);
}
