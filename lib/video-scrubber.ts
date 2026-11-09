import type { ScrubVideo } from "@/lib/media";

/** Seeking to the very last instant can show an empty frame in some browsers. */
const END_MARGIN_S = 0.05;
/** Half a frame at 24 FPS: closer targets would show the same frame anyway. */
const HALF_FRAME_S = 1 / 48;

/**
 * Picks the 720p copy for small viewports, Save-Data and slow connections.
 * Both copies are all-intra (every frame a keyframe), so seeks never decode
 * a run of earlier frames — essential for smooth reverse scrubbing.
 */
export function selectScrubSource(video: Pick<ScrubVideo, "full" | "compact">) {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  const constrained =
    connection?.saveData ||
    ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
  const compact = window.matchMedia(
    "(max-width: 900px), (max-height: 500px)",
  ).matches;
  return compact || constrained ? video.compact : video.full;
}

/**
 * Drives a paused video from a 0–1 progress value. Only one seek is in flight
 * at a time; while it runs, newer targets overwrite each other and the latest
 * one is applied when the browser reports `seeked`, so fast scrolling in
 * either direction never queues a backlog of seeks.
 *
 * Loading is explicit (`load()`), so callers can defer it until the section
 * approaches the viewport.
 */
export class VideoScrubber {
  private progress = 0;
  private duration = 0;
  private seeking = false;
  private objectUrl: string | null = null;
  private loading: Promise<boolean> | null = null;
  private readonly abort = new AbortController();

  constructor(private readonly video: HTMLVideoElement) {
    video.muted = true;
    video.pause();
    video.addEventListener("seeked", this.handleSeeked, {
      signal: this.abort.signal,
    });
  }

  /** Resolves once the first frame is shown; `false` if the video failed. */
  load(src: string) {
    this.loading ??= this.fetchAndShow(src);
    return this.loading;
  }

  setProgress(progress: number) {
    this.progress = Math.min(Math.max(progress, 0), 1);
    this.flush();
  }

  dispose() {
    this.abort.abort();
    this.video.removeAttribute("src");
    this.video.load();
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
  }

  private async fetchAndShow(src: string) {
    const { signal } = this.abort;
    try {
      // Holding the whole (small, all-intra) file in memory keeps every seek
      // local, including on browsers that ignore `preload="auto"`.
      const response = await fetch(src, { signal });
      if (!response.ok) throw new Error(`Video unavailable: ${src}`);
      const blob = await response.blob();
      if (signal.aborted) return false;
      this.objectUrl = URL.createObjectURL(blob);
      this.video.src = this.objectUrl;
    } catch {
      if (signal.aborted) return false;
      this.video.src = src;
    }

    // Duration is only read once metadata has arrived.
    const hasMetadata = await new Promise<boolean>((resolve) => {
      if (this.video.readyState >= 1) return resolve(true);
      this.video.addEventListener("loadedmetadata", () => resolve(true), { once: true, signal });
      this.video.addEventListener("error", () => resolve(false), { once: true, signal });
    });
    if (!hasMetadata || signal.aborted) return false;

    this.duration = this.video.duration;
    const shown = new Promise<boolean>((resolve) => {
      this.video.addEventListener("seeked", () => resolve(true), { once: true, signal });
      this.video.addEventListener("error", () => resolve(false), { once: true, signal });
    });
    // An explicit first seek makes every browser decode and paint a frame
    // without ever calling play().
    this.flush(true);
    return shown;
  }

  private flush(force = false) {
    if (this.seeking || !this.duration) return;
    const time = this.progress * Math.max(this.duration - END_MARGIN_S, 0);
    if (!force && Math.abs(this.video.currentTime - time) < HALF_FRAME_S) return;
    this.seeking = true;
    this.video.currentTime = time;
  }

  private readonly handleSeeked = () => {
    this.seeking = false;
    this.flush();
  };
}
