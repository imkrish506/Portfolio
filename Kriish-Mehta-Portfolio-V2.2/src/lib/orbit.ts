/** Pure geometry: a genuine looping elliptical rail, no DOM measurement per frame. */
export const wrapIndex = (index: number, count: number) => ((index % count) + count) % count;
export function orbitPose(index: number, position: number, count: number, radiusX: number, radiusY: number) {
  const angle = (index - position) * Math.PI * 2 / count;
  const front = Math.cos(angle), side = Math.sin(angle);
  const depth = (front + 1) / 2;
  return { x: side * radiusX, y: front * radiusY, scale: .50 + depth * .50, rotation: -side * 21, depth, opacity: front < -.12 ? Math.max(.10, .23 + front * .12) : .48 + depth * .52 };
}
export const shortestStep = (from: number, to: number, count: number) => {
  const delta = wrapIndex(to - from, count); return delta > count / 2 ? delta - count : delta;
};
