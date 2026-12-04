import { interpolate, spring } from "remotion";

/**
 * Measured motion primitives for One-Take beats.
 * Every move settles cleanly before the reading window so text never wobbles while read.
 */

export function beatLocalFrame(globalFrame: number, beatStartFrame: number): number {
  return Math.max(0, globalFrame - beatStartFrame);
}

/** Crisp spring pop with zero long oscillation tail (settles in ~14 frames). */
export function snapPop(fps: number, localFrame: number, delayFrames = 0): number {
  return spring({
    fps,
    frame: Math.max(0, localFrame - delayFrames),
    config: { damping: 16, stiffness: 170, mass: 0.85 },
  });
}

/** Smooth slide-in + fade that locks cleanly at 1.0. */
export function slideInStyle(
  fps: number,
  localFrame: number,
  delayFrames = 0,
  offsetX = 0,
  offsetY = 30
): { opacity: number; transform: string } {
  const p = snapPop(fps, localFrame, delayFrames);
  const dx = (1 - p) * offsetX;
  const dy = (1 - p) * offsetY;
  return {
    opacity: Math.min(1, p * 1.25),
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${(0.96 + p * 0.04).toFixed(4)})`,
  };
}

/** Crisp number count-up that locks solidly on target value well before beat exit. */
export function countUp(
  localFrame: number,
  from: number,
  to: number,
  startFrame = 10,
  durationFrames = 48
): number {
  return interpolate(localFrame, [startFrame, startFrame + durationFrames], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Progress bar width percentage (0..targetPct) with smooth ease-out arrival. */
export function barGrow(
  localFrame: number,
  targetPct: number,
  startFrame = 16,
  durationFrames = 42
): number {
  const t = interpolate(localFrame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - t, 3);
  return targetPct * eased;
}

/**
 * Keynote-style vertical slot-machine text/element wipe.
 * Crisp upward reveal that locks solidly at 0px offset for reading stillness.
 */
export function slotWipeStyle(
  fps: number,
  localFrame: number,
  delayFrames = 0
): { opacity: number; transform: string } {
  const p = spring({
    fps,
    frame: Math.max(0, localFrame - delayFrames),
    config: { damping: 18, stiffness: 210, mass: 0.75 },
  });
  const yPct = (1 - p) * 105;
  return {
    opacity: Math.min(1, p * 1.4),
    transform: `translate3d(0, ${yPct.toFixed(2)}%, 0)`,
  };
}
