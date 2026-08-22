import { youtubeThumb, vimeoThumb } from "@/components/sections/showreel/utils";

export { youtubeThumb, vimeoThumb };

export interface showReelI {
  title: string;
  /**
   * Universal video source:
   * - YouTube URL (e.g. "https://www.youtube.com/watch?v=dQw4w9WgXcQ" or "https://youtu.be/dQw4w9WgXcQ") or ID ("dQw4w9WgXcQ")
   * - Local video file (e.g. "/hv.webm" or "/videos/reel.mp4" in public/)
   * - Hosted direct video link (e.g. "https://cdn.example.com/video.mp4")
   * - Vimeo URL or ID (optional)
   */
  videoUrl?: string;
  /** @deprecated Use videoUrl instead */
  vimeoId?: string;
  thumbnail: string;
  stats: {
    views: number;
    likes: number;
    comments: number;
    repost: number;
  };
}

// Example project data — replace with your own YouTube links, direct video files, titles, and stats.
export const showRealData: showReelI[] = [
  {
    title: "Intro Video",
    videoUrl: "/Intro Video.mp4",
    thumbnail: "/Final.png",
    stats: {
      views: 124000,
      likes: 18400,
      comments: 340,
      repost: 920,
    },
  },
  {
    title: "Logo Reveal Work Video",
    videoUrl: "/Logo Reveal.mp4", // Replace with your video URL
    thumbnail: "/Final.png",
    stats: {
      views: 98000,
      likes: 12500,
      comments: 210,
      repost: 640,
    },
  },
];
