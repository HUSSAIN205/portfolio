export function formatStat(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

/** Zero-pad index+1 to 2 digits, e.g. 0 → "01" */
export function padIndex(n: number) {
  return String(n + 1).padStart(2, "0");
}

export type VideoSourceType = "youtube" | "vimeo" | "direct" | "unknown";

export interface ParsedVideoSource {
  type: VideoSourceType;
  src: string;
  videoId?: string;
  embedUrl: string;
  bgEmbedUrl?: string;
}

/** Helper to clean up local paths e.g. "public/video.mp4" -> "/video.mp4" */
export function sanitizeMediaUrl(url?: string): string {
  if (!url) return "";
  let clean = url.trim();
  if (clean.startsWith("public/")) {
    clean = "/" + clean.slice(7);
  } else if (clean.startsWith("./public/")) {
    clean = "/" + clean.slice(9);
  } else if (!clean.startsWith("http://") && !clean.startsWith("https://") && !clean.startsWith("/") && clean.includes(".")) {
    clean = "/" + clean;
  }
  return clean;
}

/**
 * Universal video parser supporting YouTube URLs/IDs, Vimeo URLs/IDs,
 * and direct MP4/WebM video files (local or remote).
 */
export function parseVideoSource(urlOrId?: string): ParsedVideoSource | null {
  if (!urlOrId || !urlOrId.trim()) return null;
  const input = urlOrId.trim();

  // YouTube pattern: full URL, short URL, embed URL, or 11-character video ID
  const ytMatch = input.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
  );
  const isYtId = !ytMatch && input.length === 11 && /^[\w-]{11}$/.test(input) && !input.includes(".");

  if (ytMatch || isYtId) {
    const id = ytMatch ? ytMatch[1] : input;
    return {
      type: "youtube",
      src: input,
      videoId: id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&controls=1&rel=0&modestbranding=1`,
      bgEmbedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&disablekb=1&playsinline=1`,
    };
  }

  // Vimeo pattern: URL or numeric ID
  const vimeoMatch = input.match(
    /vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/[^\/]*\/videos\/|album\/(?:\d+\/)?video\/|video\/|)(\d+)/
  );
  const isVimeoId = !vimeoMatch && /^\d{6,12}$/.test(input);

  if (vimeoMatch || isVimeoId) {
    const id = vimeoMatch ? vimeoMatch[1] : input;
    return {
      type: "vimeo",
      src: input,
      videoId: id,
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&byline=0&title=0&dnt=1`,
      bgEmbedUrl: `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&dnt=1`,
    };
  }

  // Direct video file (e.g. /Outp.mp4, public/Outp.mp4, https://example.com/video.mp4, webm, etc.)
  const directSrc = sanitizeMediaUrl(input);
  return {
    type: "direct",
    src: directSrc,
    embedUrl: directSrc,
    bgEmbedUrl: directSrc,
  };
}

/** YouTube thumbnail generator */
export function youtubeThumb(
  urlOrId: string,
  quality: "maxresdefault" | "hqdefault" = "maxresdefault"
) {
  const parsed = parseVideoSource(urlOrId);
  const id = parsed?.videoId || urlOrId;
  return `https://img.youtube.com/vi/${id}/${quality}.jpg`;
}

/** High-res Vimeo thumbnail via vumbnail.com */
export function vimeoThumb(idOrUrl: string) {
  const parsed = parseVideoSource(idOrUrl);
  const id = parsed?.videoId || idOrUrl;
  return `https://vumbnail.com/${id}_large.jpg`;
}
