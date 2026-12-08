import { describe, expect, test } from "bun:test";
import { creativeCampaigns } from "./campaigns";
import { getEventVideoSource } from "../lib/event-video";

describe("curated campaign galleries", () => {
  test("Setembro Surdo has two desktop groups of three, in the supplied order", () => {
    const campaign = creativeCampaigns[0];
    expect(campaign.id).toBe("september");
    expect(campaign.desktopGroupSize).toBe(3);
    expect(campaign.videos.length / campaign.desktopGroupSize).toBe(2);
    expect(campaign.videos.map(url => getEventVideoSource(url)?.url)).toEqual([
      "https://www.instagram.com/p/DOEFBaPDXup/embed/",
      "https://www.instagram.com/p/DOJhEKLDNbd/embed/",
      "https://www.instagram.com/p/DOYhbzNj4Ql/embed/",
      "https://www.instagram.com/p/DOgfgduAb4K/embed/",
      "https://www.instagram.com/p/DOtdYfxgfiT/embed/",
      "https://www.instagram.com/p/DPBvOFgDDLO/embed/",
    ]);
  });

  test("Mês da Libras has one desktop group of three, in the supplied order", () => {
    const campaign = creativeCampaigns[1];
    expect(campaign.id).toBe("libras");
    expect(campaign.desktopGroupSize).toBe(3);
    expect(campaign.videos.length / campaign.desktopGroupSize).toBe(1);
    expect(campaign.videos.map(url => getEventVideoSource(url)?.url)).toEqual([
      "https://www.instagram.com/p/DW6wiT8gX_b/embed/",
      "https://www.instagram.com/p/DW9GXOjCQBG/embed/",
      "https://www.instagram.com/p/DXpNj1FgoWT/embed/",
    ]);
  });
});