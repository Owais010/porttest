/**
 * Memory-bounded progressive ImageBitmap frame loader for scroll-scrubbed
 * animation sequences (Scenes 02 & 03).
 *
 * Maintains a bounded sliding window of decoded ImageBitmaps around the active
 * scroll frame, aborts stale fetches on fast scroll jumps, and releases
 * out-of-window bitmaps with .close() to keep VRAM/RAM usage flat.
 */
export interface SequenceSpec {
  id: string;
  ready: boolean;
  totalFrames: number;
  frameWidth: number;
  frameHeight: number;
  basePath: string;
  extension: "webp" | "png";
  padLength?: number;
}

export const SCENE_02_SEQUENCE: SequenceSpec = {
  id: "s1-to-s2",
  ready: true,
  totalFrames: 4,
  frameWidth: 1320,
  frameHeight: 1280,
  basePath: "/assets/sequences/s1-to-s2",
  extension: "webp",
  padLength: 4,
};

export const SCENE_NARRATIVE_SEQUENCE: SequenceSpec = {
  id: "s1-to-s3",
  ready: true,
  totalFrames: 7,
  frameWidth: 1320,
  frameHeight: 1280,
  basePath: "/assets/sequences/s1-to-s3",
  extension: "webp",
  padLength: 4,
};

export function formatSequenceFrameUrl(
  spec: SequenceSpec,
  index: number
): string {
  const num = String(index + 1).padStart(spec.padLength ?? 4, "0");
  return `${spec.basePath}/frame-${num}.${spec.extension}`;
}

export interface FrameWindowOptions {
  totalFrames: number;
  getFrameUrl: (index: number) => string;
  windowRadius?: number;
  maxCached?: number;
  onFrameReady?: (index: number) => void;
}

export class BoundedFrameLoader {
  private readonly totalFrames: number;
  private readonly getFrameUrl: (index: number) => string;
  private readonly windowRadius: number;
  private readonly maxCached: number;
  private readonly onFrameReady?: (index: number) => void;
  private readonly cache = new Map<number, ImageBitmap>();
  private readonly inflight = new Map<
    number,
    { controller: AbortController; promise: Promise<ImageBitmap | null> }
  >();
  private disposed = false;
  private missingAssetDetected = false;

  constructor(options: FrameWindowOptions) {
    this.totalFrames = options.totalFrames;
    this.getFrameUrl = options.getFrameUrl;
    this.windowRadius = options.windowRadius ?? 10;
    this.maxCached = options.maxCached ?? 28;
    this.onFrameReady = options.onFrameReady;
  }

  public get hasMissingAssets(): boolean {
    return this.missingAssetDetected;
  }

  /**
   * Probes whether the first sequence frame exists on disk before activating
   * canvas playback, avoiding repeated 404 requests when assets are pending.
   */
  public async probeAvailability(): Promise<boolean> {
    if (this.disposed) return false;
    try {
      const first = await this.loadSingleFrame(0);
      if (!first) {
        this.missingAssetDetected = true;
        return false;
      }
      this.missingAssetDetected = false;
      // Quietly prime the initial opening frames after first frame resolves
      // so initial downward scroll never hits an un-decoded gap.
      this.prefetchWindow(0);
      return true;
    } catch {
      this.missingAssetDetected = true;
      return false;
    }
  }

  /**
   * Returns a cached ImageBitmap for the requested frame (or nearest cached
   * neighbor to prevent blank flashes), while updating the prefetch window.
   */
  public getFrame(index: number): ImageBitmap | null {
    if (this.disposed || this.missingAssetDetected) return null;
    const clamped = Math.max(0, Math.min(this.totalFrames - 1, index));
    this.prefetchWindow(clamped);

    const exact = this.cache.get(clamped);
    if (exact) {
      this.cache.delete(clamped);
      this.cache.set(clamped, exact);
      return exact;
    }

    // Nearest cached neighbor fallback during rapid scroll scrubs
    let best: ImageBitmap | null = null;
    let bestDist = Infinity;
    for (const [k, bmp] of this.cache.entries()) {
      const dist = Math.abs(k - clamped);
      if (dist < bestDist) {
        bestDist = dist;
        best = bmp;
      }
    }
    return best;
  }

  private prefetchWindow(center: number): void {
    const start = Math.max(0, center - Math.floor(this.windowRadius / 2));
    const end = Math.min(this.totalFrames - 1, center + this.windowRadius);

    // Abort inflight requests outside the active window + small buffer
    for (const [key, entry] of this.inflight.entries()) {
      if (key < start - 4 || key > end + 4) {
        entry.controller.abort();
        this.inflight.delete(key);
      }
    }

    for (let i = start; i <= end; i += 1) {
      if (!this.cache.has(i) && !this.inflight.has(i)) {
        void this.loadSingleFrame(i);
      }
    }
  }

  private async loadSingleFrame(index: number): Promise<ImageBitmap | null> {
    if (this.disposed || this.missingAssetDetected) return null;
    const existing = this.inflight.get(index);
    if (existing) return existing.promise;

    const controller = new AbortController();
    const promise = (async () => {
      try {
        const res = await fetch(this.getFrameUrl(index), {
          signal: controller.signal,
        });
        if (!res.ok) {
          if (res.status === 404) {
            this.missingAssetDetected = true;
          }
          return null;
        }
        const blob = await res.blob();
        if (this.disposed) return null;
        const bitmap = await createImageBitmap(blob);
        if (this.disposed) {
          bitmap.close();
          return null;
        }
        this.cache.set(index, bitmap);
        this.evictOverflow(index);
        this.onFrameReady?.(index);
        return bitmap;
      } catch {
        return null;
      } finally {
        this.inflight.delete(index);
      }
    })();

    this.inflight.set(index, { controller, promise });
    return promise;
  }

  private evictOverflow(activeIndex: number): void {
    while (this.cache.size > this.maxCached) {
      let evictKey: number | null = null;
      let maxDistance = -1;

      for (const key of this.cache.keys()) {
        const dist = Math.abs(key - activeIndex);
        if (dist > maxDistance) {
          maxDistance = dist;
          evictKey = key;
        }
      }

      if (evictKey === null) break;
      const bitmap = this.cache.get(evictKey);
      this.cache.delete(evictKey);
      bitmap?.close();
    }
  }

  public dispose(): void {
    this.disposed = true;
    for (const entry of this.inflight.values()) {
      entry.controller.abort();
    }
    this.inflight.clear();
    for (const bitmap of this.cache.values()) {
      bitmap.close();
    }
    this.cache.clear();
  }
}
