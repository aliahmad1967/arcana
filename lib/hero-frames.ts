export const HERO_FRAME_COUNT = 181;
export const HERO_SCROLL_MAX_FRAME = 240;
export const HERO_FRAME_BASE_PATH = "/images/hero-back";

export function getHeroFramePath(frameNumber: number): string {
  const clamped = Math.min(
    Math.max(1, frameNumber),
    HERO_FRAME_COUNT,
  );
  return `${HERO_FRAME_BASE_PATH}/ezgif-frame-${String(clamped).padStart(3, "0")}.png`;
}

/** Maps scroll progress (0–1) to a 0-based frame index across the available sequence. */
export function scrollProgressToFrameIndex(progress: number): number {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const targetFrame1Based =
    clampedProgress * (HERO_SCROLL_MAX_FRAME - 1) + 1;
  const normalized =
    ((targetFrame1Based - 1) / (HERO_SCROLL_MAX_FRAME - 1)) *
    (HERO_FRAME_COUNT - 1);
  return Math.min(Math.max(normalized, 0), HERO_FRAME_COUNT - 1);
}
