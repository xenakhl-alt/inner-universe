import { cameraFrame, SPIRAL_RADIUS } from "../lib/cameraPath.ts";

function len(x: number, y: number, z: number) {
  return Math.hypot(x, y, z);
}

const a = cameraFrame(0);
const mid = cameraFrame(0.5);
const end = cameraFrame(1);

if (Math.abs(a.position[0]) > 0.001) throw new Error(`t=0 should sit on +z, x=${a.position[0]}`);
if (a.position[2] < 2) throw new Error("t=0 camera is not in front of the face");
if (a.position[1] <= a.look[1]) throw new Error("opening camera should look slightly downward");
if (a.look[0] !== 0 || a.look[2] !== 0) throw new Error("look target left the sculpture axis");
if (mid.position[1] >= a.position[1]) throw new Error("camera did not descend");
if (end.position[1] >= mid.position[1]) throw new Error("camera did not keep descending");
if (Math.abs(Math.hypot(end.position[0], end.position[2]) - SPIRAL_RADIUS) > 0.001) {
  throw new Error("spiral radius drifted");
}
const travel = len(end.position[0] - a.position[0], end.position[1] - a.position[1], end.position[2] - a.position[2]);
if (travel < 1) throw new Error("path barely moves");

console.log("camera path ok", { start: a.position, end: end.position, travel: travel.toFixed(2) });
