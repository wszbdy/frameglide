/**
 * Continuous One-Take Virtual Camera Math (100% original, deterministic pure functions of frame).
 *
 * Design principles:
 * - One continuous 2D/2.5D camera across all beats on a unified spatial world canvas (zero hard cuts).
 * - Half-beat anticipation: transition begins slightly before the beat boundary and lands crisply.
 * - Mid-flight zoom dip (e.g. 1.0 -> 0.88 -> 1.0) reveals the spatial corridor and carry conduit.
 * - Velocity-coupled motion blur: smooth blur strictly during fast camera sweeps, 0px during holds.
 * - Reading-window dead-still lock: camera locks 100% stationary during reading holds so text is razor-sharp.
 */

export type TransitionStyle = "whip_pan" | "zoom_push" | "arc_glide" | "zoom_blur";

export interface BeatCameraPose {
  /** World-space center X of this beat's 1920x1080 frame (in pixels). */
  x: number;
  /** World-space center Y of this beat's 1920x1080 frame (in pixels). */
  y: number;
  /** Target camera zoom while resting on this beat (default 1.0). */
  zoom?: number;
  /** Subtle target camera roll in degrees (default 0). */
  rotateDeg?: number;
  /** Transition style used when arriving AT this beat from the previous beat. */
  transition?: TransitionStyle;
  /** Optional custom transition duration in frames (default 20 frames = 0.67s at 30fps). */
  transitionFrames?: number;
  /** Mid-flight zoom multiplier dip for whip_pan / arc_glide (default 0.87). */
  zoomDip?: number;
  /** Peak radial zoom-blur strength in px for zoom_blur (default 80). */
  zoomBlurAmount?: number;
}

export interface CameraBeatTiming {
  startFrame: number;
  durationInFrames: number;
  pose: BeatCameraPose;
}

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
  rotateDeg: number;
  /** Instantaneous normalized camera speed [0..1] for motion blur and SFX/visual coupling. */
  speedNorm: number;
  /** Recommended Gaussian/directional motion blur in px (strictly 0 during reading holds). */
  blurPx: number;
  /** True radial zoom-blur strength in px (0 unless inside a zoom_blur transition). */
  zoomBlurPx: number;
  /** Active beat index (nearest/current beat). */
  activeBeatIndex: number;
  /** If currently transitioning from beat i -> i+1, progress in (0..1); otherwise -1. */
  transitionIndex: number;
  transitionProgress: number;
  /** True when camera is locked dead-still for crisp text reading. */
  isReadingStill: boolean;
}

/** Smooth quintic S-curve with zero 1st & 2nd derivatives at endpoints (silky snap without bounce). */
export function easeInOutQuint(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 16 * c * c * c * c * c : 1 - Math.pow(-2 * c + 2, 5) / 2;
}

/** Asymmetric whip curve: decisive departure, ultra-clean damped settle into reading lock. */
export function easeWhip(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  if (c === 0 || c === 1) return c;
  // Blend cubic-out bias with quintic S-curve for punchy cinematic whip-pan
  const q = easeInOutQuint(c);
  const cubicOut = 1 - Math.pow(1 - c, 3);
  return q * 0.72 + cubicOut * 0.28;
}

/** Bell curve 0 -> 1 -> 0 peaking smoothly at t = 0.5 (for mid-flight zoom dip & velocity blur). */
export function midBell(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return Math.sin(Math.PI * c);
}

/**
 * Generates an editorial spatial world layout for N beats (default 1920x1080 stations).
 * Alternates horizontal right-whips and downward drops with 260px carry corridors so adjacent
 * beats never collide and every camera sweep feels dynamically directional.
 */
export function generateSpatialLayout(
  count: number,
  frameWidth = 1920,
  frameHeight = 1080,
  gutterX = 140,
  gutterY = 90
): BeatCameraPose[] {
  const stepX = frameWidth + gutterX;
  const stepY = frameHeight + gutterY;
  const poses: BeatCameraPose[] = [];
  let cx = 0;
  let cy = 0;

  for (let i = 0; i < count; i++) {
    let transition: TransitionStyle = "whip_pan";
    let zoomDip = 0.85;
    if (i > 0) {
      if (i % 2 === 1) {
        cx += stepX;
        transition = i === 1 ? "whip_pan" : "arc_glide";
        zoomDip = 0.85;
      } else {
        cx += Math.round(stepX * 0.35);
        cy += stepY;
        transition = "whip_pan";
        zoomDip = 0.80;
      }
    }
    poses.push({
      x: cx,
      y: cy,
      zoom: 1,
      rotateDeg: 0,
      transition,
      transitionFrames: 20,
      zoomDip,
    });
  }
  return poses;
}

/**
 * Evaluates the exact deterministic virtual camera state at any integer/fractional frame.
 */
export function evaluateCamera(
  frame: number,
  beats: CameraBeatTiming[]
): CameraState {
  if (beats.length === 0) {
    return {
      x: 0,
      y: 0,
      zoom: 1,
      rotateDeg: 0,
      speedNorm: 0,
      blurPx: 0,
      zoomBlurPx: 0,
      activeBeatIndex: 0,
      transitionIndex: -1,
      transitionProgress: 0,
      isReadingStill: true,
    };
  }

  // Check if frame falls inside any transition window between beat (i - 1) -> beat i
  for (let i = 1; i < beats.length; i++) {
    const prev = beats[i - 1];
    const next = beats[i];
    const dur = next.pose.transitionFrames ?? 20;
    // Half-beat anticipation: start 45% of transition duration BEFORE boundary, settle 55% AFTER
    const leadFrames = Math.round(dur * 0.45);
    const tStart = next.startFrame - leadFrames;
    const tEnd = tStart + dur;

    if (frame >= tStart && frame <= tEnd) {
      const u = (frame - tStart) / Math.max(1, dur);
      const e = easeWhip(u);
      const bell = midBell(u);
      const style = next.pose.transition ?? "whip_pan";

      const x0 = prev.pose.x;
      const y0 = prev.pose.y;
      const z0 = prev.pose.zoom ?? 1;
      const r0 = prev.pose.rotateDeg ?? 0;

      const x1 = next.pose.x;
      const y1 = next.pose.y;
      const z1 = next.pose.zoom ?? 1;
      const r1 = next.pose.rotateDeg ?? 0;

      let x = x0 + (x1 - x0) * e;
      let y = y0 + (y1 - y0) * e;
      let zoom = z0 + (z1 - z0) * e;
      let rotateDeg = r0 + (r1 - r0) * e;

      // Compute instantaneous velocity curve for motion blur (peaks smoothly mid-whip, 0 at ends)
      let speedNorm = Math.pow(bell, 1.6);
      let blurPx = speedNorm > 0.08 ? Number((speedNorm * 3.2).toFixed(2)) : 0;
      let zoomBlurPx = 0;
      let activeBeatIndex = u < 0.5 ? i - 1 : i;

      if (style === "whip_pan") {
        // Pull back subtly mid-pan to reveal the visual carry corridor, then punch cleanly in
        const dip = next.pose.zoomDip ?? 0.86;
        zoom *= 1 - (1 - dip) * Math.pow(bell, 1.35);
        // Subtle dynamic bank angle aligned with pan direction
        const dirSign = x1 >= x0 ? 1 : -1;
        rotateDeg += dirSign * 0.75 * Math.sin(u * Math.PI * 2) * bell;
      } else if (style === "zoom_push") {
        // Push gently forward then pull into arrival for a depth-dive feel
        const pushWave = Math.sin(u * Math.PI * 2);
        zoom *= 1 + 0.14 * pushWave * bell;
      } else if (style === "arc_glide") {
        // Gentle parabolic spatial arc across the world canvas
        const arcOffset = -90 * bell;
        y += arcOffset;
        const dip = next.pose.zoomDip ?? 0.88;
        zoom *= 1 - (1 - dip) * bell;
      } else if (style === "zoom_blur") {
        // True radial zoom-blur hard cut: the picture stays locked on the
        // outgoing beat, smears radially to a peak exactly at the beat
        // boundary, then hard-cuts to the incoming beat as the blur clears.
        // No camera travel — the blur itself is the transition.
        const cutU = leadFrames / Math.max(1, dur);
        const pastCut = u >= cutU;
        x = pastCut ? x1 : x0;
        y = pastCut ? y1 : y0;
        rotateDeg = pastCut ? r1 : r0;
        // Small scale punch only; the radial blur does the work.
        zoom = (pastCut ? z1 : z0) * (1 + 0.06 * bell);
        const maxAmount = next.pose.zoomBlurAmount ?? 80;
        zoomBlurPx = Math.round(maxAmount * bell);
        blurPx = 0;
        speedNorm = bell;
        activeBeatIndex = pastCut ? i : i - 1;
      }

      return {
        x,
        y,
        zoom,
        rotateDeg,
        speedNorm,
        blurPx,
        zoomBlurPx,
        activeBeatIndex,
        transitionIndex: i - 1,
        transitionProgress: u,
        isReadingStill: false,
      };
    }
  }

  // Otherwise, camera is locked DEAD STILL on the active beat for razor-sharp reading
  let activeIdx = beats.length - 1;
  for (let i = 0; i < beats.length; i++) {
    const b = beats[i];
    if (frame < b.startFrame + b.durationInFrames) {
      activeIdx = i;
      break;
    }
  }

  const active = beats[activeIdx];
  return {
    x: active.pose.x,
    y: active.pose.y,
    zoom: active.pose.zoom ?? 1,
    rotateDeg: active.pose.rotateDeg ?? 0,
    speedNorm: 0,
    blurPx: 0,
    zoomBlurPx: 0,
    activeBeatIndex: activeIdx,
    transitionIndex: -1,
    transitionProgress: 0,
    isReadingStill: true,
  };
}
