export type DioramaId = "lab" | "work" | "experience" | "skills" | "about" | "contact";
export type TimeOfDay = "auto" | "dawn" | "day" | "dusk" | "night";
export interface DioramaAnchor { id: DioramaId; x: number; y: number; visible: boolean }

export interface DioramaOptions {
  onSelect?: (id: DioramaId) => void;
  onHover?: (id: DioramaId | null) => void;
  onAnchors?: (anchors: DioramaAnchor[]) => void;
  insetLeft?: number;
  /** Height (px) of page chrome over the top / bottom of the host that the framed room must stay clear of. */
  insetTop?: number;
  insetBottom?: number;
  reducedMotion?: boolean;
  timeOfDay?: TimeOfDay;
}

export interface DioramaController {
  setInteractive(on: boolean): void;
  setInsetLeft(px: number): void;
  setTimeOfDay(t: TimeOfDay): void;
  highlight(id: DioramaId | null): void;
  rotateBy(azimuth: number, polar?: number): void;
  zoomBy(factor: number): void;
  resetView(): void;
  dispose(): void;
}

/** Rejects when WebGL is unavailable. */
export function createDiorama(host: HTMLElement, opts?: DioramaOptions): Promise<DioramaController>;
