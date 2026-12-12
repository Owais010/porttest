/**
 * Memory-bounded progressive ImageBitmap frame loader for future scroll-scrubbed
 * animation sequences (Scenes 02 & 03).
 *
 * Keeps only a sliding window of decoded ImageBitmaps in GPU/RAM around the
 * active scroll frame and releases out-of-window bitmaps with .close() to
 * prevent mobile and desktop memory bloat.
 */
export interface FrameWindowOptions {
  totalFrames: number;
  getFrameUrl: (index: number) => string;
  windowRadius?: number;
  maxCached?: number;
}

export class BoundedFrameLoader {
  private readonly totalFrames: number;
  private readonly getFrameUrl: (index: number) => string;
  private readonly windowRadius: number;
  private readonly maxCached: number;
  private readonly cache = new Map<number, ImageBitmap>();
  private readonly inflight = new Map<number, Promise<ImageBitmap | null>>();

  constructor(options: FrameWindowOptions) {
    this.totalFrames = options.totalFrames;
    this.getFrameUrl = options.getFrameUrl;
    this.windowRadius = options.windowRadius ?? 10;
    this.maxCached = options.maxCached ?? 28;
  }

  /**
   * Returns a cached ImageBitmap immediately if available, or triggers bounded
   * progressive prefetching around the requested frame index.
   */
  public getFrame(index: number): ImageBitmap | null {
    const clamped = Math.max(0, Math.min(this.totalFrames - 1, index));
    this.prefetchWindow(clamped);

    const hit = this.cache.get(clamped);
    if (hit) {
      // Refresh LRU insertion order
      this.cache.delete(clamped);
      this.cache.set(clamped, hit);
      return hit;
    }
    return null;
  }

  private prefetchWindow(center: number): void {
    const start = Math.max(0, center - Math.floor(this.windowRadius / 2));
    const end = Math.min(this.totalFrames - 1, center + this.windowRadius);

    for (let i = start; i <= end; i += 1) {
      if (!this.cache.has(i) && !this.inflight.has(i)) {
        void this.loadSingleFrame(i);
      }
    }
  }

  private async loadSingleFrame(index: number): Promise<ImageBitmap | null> {
    const existing = this.inflight.get(index);
    if (existing) return existing;

    const task = (async () => {
      try {
        const res = await fetch(this.getFrameUrl(index));
        if (!res.ok) return null;
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        this.cache.set(index, bitmap);
        this.evictOverflow(index);
        return bitmap;
      } catch {
        return null;
      } finally {
        this.inflight.delete(index);
      }
    })();

    this.inflight.set(index, task);
    return task;
  }

  private evictOverflow(activeIndex: number): void {
    while (this.cache.size > this.maxCached) {
      // Evict the oldest entry that is farthest from activeIndex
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
    for (const bitmap of this.cache.values()) {
      bitmap.close();
    }
    this.cache.clear();
    this.inflight.clear();
  }
}
