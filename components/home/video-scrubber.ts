/** Re-encoded for seeking (`public/videos/entrance.mp4` stays the original). */
const SCRUB_SOURCES = {
  full: "/videos/entrance-scrub-1080.mp4",
  compact: "/videos/entrance-scrub-720.mp4",
};

/** Seeking to the very last instant can show an empty frame in some browsers. */
const END_MARGIN_S = 0.05;
/** Half a frame at 24 FPS: closer targets would show the same frame anyway. */
const HALF_FRAME_S = 1 / 48;

export function selectScrubSource() {
  const compact = window.matchMedia(
    "(max-width: 900px), (max-height: 500px)",
  ).matches;
  return compact ? SCRUB_SOURCES.compact : SCRUB_SOURCES.full;
}

/**
 * Drives a paused video from a 0–1 progress value. Only one seek is in flight
 * at a time; while it runs, newer targets overwrite each other and the latest
 * one is applied when the browser reports `seeked`, so fast scrolling in
 * either direction never queues a backlog of seeks.
 */
export class VideoScrubber {
  /** Resolves once the first frame is shown; `false` if the video failed. */
  readonly ready: Promise<boolean>;
  private progress = 0;
  private duration = 0;
  private seeking = false;
  private objectUrl: string | null = null;
  private readonly abort = new AbortController();

  constructor(
    private readonly video: HTMLVideoElement,
    src: string,
  ) {
    video.muted = true;
    video.pause();
    video.addEventListener("seeked", this.handleSeeked, {
      signal: this.abort.signal,
    });
    this.ready = this.load(src);
  }

  setProgress(progress: number) {
    this.progress = progress;
    this.flush();
  }

  dispose() {
    this.abort.abort();
    this.video.removeAttribute("src");
    this.video.load();
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
  }

  private async load(src: string) {
    const { signal } = this.abort;
    try {
      // Holding the whole file in memory keeps every seek local, including
      // on browsers that ignore `preload="auto"`.
      const response = await fetch(src, { signal });
      if (!response.ok) throw new Error(`Video unavailable: ${src}`);
      this.objectUrl = URL.createObjectURL(await response.blob());
      this.video.src = this.objectUrl;
    } catch {
      if (signal.aborted) return false;
      this.video.src = src;
    }

    const hasMetadata = await new Promise<boolean>((resolve) => {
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
