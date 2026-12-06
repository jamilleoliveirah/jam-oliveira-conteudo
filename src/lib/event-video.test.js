import { describe, expect, test } from "bun:test";
import { getEventVideoSource } from "./event-video";

describe("event video URLs", () => {
  test("incorporates YouTube watch and shared links without redirecting", () => {
    for (const url of ["https://www.youtube.com/watch?v=GEZwi-9dRak", "https://youtu.be/GEZwi-9dRak", "https://www.youtube.com/shorts/GEZwi-9dRak"]) {
      expect(getEventVideoSource(url)).toEqual({ type: "embed", url: "https://www.youtube-nocookie.com/embed/GEZwi-9dRak" });
    }
  });
  test("incorporates Vimeo", () => {
    expect(getEventVideoSource("https://vimeo.com/123456789")).toEqual({ type: "embed", url: "https://player.vimeo.com/video/123456789" });
  });
  test("incorporates all five supplied Instagram publications", () => {
    for (const [url, id] of [
      ["https://www.instagram.com/handtalkbr/reel/DbtZg6UpdVr/", "DbtZg6UpdVr"],
      ["https://www.instagram.com/handtalkbr/reel/DdUDfTlgLB1/", "DdUDfTlgLB1"],
      ["https://www.instagram.com/handtalkbr/reel/DdbsUpsiG5Q/", "DdbsUpsiG5Q"],
      ["https://www.instagram.com/p/DYFH4XhCAYf/", "DYFH4XhCAYf"],
      ["https://www.instagram.com/p/DW9GXOjCQBG/", "DW9GXOjCQBG"],
    ]) {
      expect(getEventVideoSource(url)).toEqual({ type: "instagram", url: `https://www.instagram.com/p/${id}/embed/` });
    }
  });
  test("plays direct video files", () => {
    expect(getEventVideoSource("https://example.com/webinar.mp4")).toEqual({ type: "video", url: "https://example.com/webinar.mp4" });
  });
  test("rejects unsafe or unsupported URLs", () => {
    for (const url of ["javascript:alert(1)", "https://example.com/", "https://youtube.com.evil.example/watch?v=GEZwi-9dRak", "https://instagram.com.evil.example/p/DYFH4XhCAYf/", "https://www.instagram.com/handtalkbr/", "invalid"]) {
      expect(getEventVideoSource(url)).toBeNull();
    }
  });
});