export interface ScrollState {
  /** Normalized master scroll progress in [0, 1] */
  progress: number;
  /** Instantaneous scroll velocity from Lenis */
  velocity: number;
  /** Normalized pointer coordinates in [-1, 1] */
  pointerX: number;
  pointerY: number;
  /** Accessibility & device flags */
  reducedMotion: boolean;
  isMobile: boolean;
  /** Visual studio theme */
  theme: "dark" | "paper";
}

export const scrollStore: ScrollState = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  isMobile: false,
  theme: "dark",
};

export function getBandProgress(progress: number, start: number, end: number): number {
  if (end <= start) return 0;
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

export function getBandVisibility(
  progress: number,
  start: number,
  end: number,
  fadeMargin = 0.05
): number {
  if (progress < start - fadeMargin || progress > end + fadeMargin) return 0;
  if (progress < start) {
    return (progress - (start - fadeMargin)) / fadeMargin;
  }
  if (progress > end) {
    return 1 - (progress - end) / fadeMargin;
  }
  return 1;
}
