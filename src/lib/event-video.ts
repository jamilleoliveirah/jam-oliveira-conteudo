export function getEventVideoSource(input: string): { type: "embed" | "video" | "instagram"; url: string } | null {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.replace(/^www\./, "");
    if (host === "instagram.com") {
      const id = url.pathname.match(/^\/(?:[\w.]+\/)?(?:p|reel|reels)\/([\w-]+)\/?$/)?.[1];
      return id ? { type: "instagram", url: `https://www.instagram.com/p/${id}/embed/` } : null;
    }
    if (["youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(host)) {
      const id = host === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
      return id && /^[\w-]{11}$/.test(id) ? { type: "embed", url: `https://www.youtube-nocookie.com/embed/${id}` } : null;
    }
    if (["vimeo.com", "player.vimeo.com"].includes(host)) {
      const id = url.pathname.match(/(?:\/video)?\/(\d+)$/)?.[1];
      return id ? { type: "embed", url: `https://player.vimeo.com/video/${id}${url.search}` } : null;
    }
    if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) return { type: "video", url: url.href };
    return null;
  } catch {
    return null;
  }
}