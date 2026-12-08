export type CreativeCampaign = {
  id: "september" | "libras";
  year: string;
  desktopGroupSize: number;
  videos: string[];
};

export const creativeCampaigns: CreativeCampaign[] = [
  {
    id: "september",
    year: "2025",
    desktopGroupSize: 3,
    videos: [
      "https://www.instagram.com/p/DOEFBaPDXup/",
      "https://www.instagram.com/p/DOJhEKLDNbd/",
      "https://www.instagram.com/p/DOYhbzNj4Ql/",
      "https://www.instagram.com/p/DOgfgduAb4K/",
      "https://www.instagram.com/p/DOtdYfxgfiT/",
      "https://www.instagram.com/p/DPBvOFgDDLO/",
    ],
  },
  {
    id: "libras",
    year: "2026",
    desktopGroupSize: 3,
    videos: [
      "https://www.instagram.com/p/DW6wiT8gX_b/",
      "https://www.instagram.com/p/DW9GXOjCQBG/",
      "https://www.instagram.com/p/DXpNj1FgoWT/",
    ],
  },
];