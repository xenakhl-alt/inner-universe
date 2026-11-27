/** One spiral. The sculpture stays at the origin. Scroll only moves the camera. */

export const SPIRAL_TURNS = 1.35;
export const SPIRAL_RADIUS = 2.55;

export type CameraFrame = {
  position: [number, number, number];
  look: [number, number, number];
};

export function cameraFrame(t: number): CameraFrame {
  const clamped = Math.min(1, Math.max(0, t));
  const angle = clamped * Math.PI * 2 * SPIRAL_TURNS;
  const y = 2.28 - clamped * 2.18;
  const lookY = 1.74 - clamped * 1.58;
  return {
    position: [Math.sin(angle) * SPIRAL_RADIUS, y, Math.cos(angle) * SPIRAL_RADIUS],
    look: [0, lookY, 0],
  };
}

export type Palette = {
  fog: string;
  top: string;
  horizon: string;
  bottom: string;
  key: string;
  fill: string;
  gold: string;
};

const STOPS: { t: number; palette: Palette }[] = [
  { t: 0, palette: { fog: "#140c28", top: "#07060f", horizon: "#2a1860", bottom: "#100818", key: "#8f7cff", fill: "#65f5e3", gold: "#dcc59a" } },
  { t: 0.2, palette: { fog: "#0d1c28", top: "#071018", horizon: "#123246", bottom: "#08141c", key: "#65f5e3", fill: "#7d6cff", gold: "#dcc59a" } },
  { t: 0.4, palette: { fog: "#24101c", top: "#140812", horizon: "#5a2848", bottom: "#1a0c14", key: "#e8a8c5", fill: "#65f5e3", gold: "#f0d7b0" } },
  { t: 0.6, palette: { fog: "#061612", top: "#04110e", horizon: "#0d3a30", bottom: "#041410", key: "#176b58", fill: "#65f5e3", gold: "#dcc59a" } },
  { t: 0.8, palette: { fog: "#121826", top: "#0c101c", horizon: "#243044", bottom: "#10141e", key: "#c9d4ea", fill: "#8f7cff", gold: "#dcc59a" } },
  { t: 1, palette: { fog: "#2a1c12", top: "#1a120c", horizon: "#c47a48", bottom: "#3a2414", key: "#dcc59a", fill: "#e8a8c5", gold: "#fff1d2" } },
];

function hexToRgb(hex: string): [number, number, number] {
  const n = hex.replace("#", "");
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}

function mixHex(a: string, b: string, u: number): string {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * u));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function paletteAt(t: number): Palette {
  const clamped = Math.min(1, Math.max(0, t));
  let i = 0;
  while (i < STOPS.length - 2 && STOPS[i + 1].t < clamped) i += 1;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const u = (clamped - a.t) / (b.t - a.t || 1);
  const keys = Object.keys(a.palette) as (keyof Palette)[];
  const palette = {} as Palette;
  for (const key of keys) palette[key] = mixHex(a.palette[key], b.palette[key], u);
  return palette;
}
