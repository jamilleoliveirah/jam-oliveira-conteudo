import { describe, expect, test } from "bun:test";
import { content } from "./content";
import { eventProjects } from "../data/events";

function collectKeys(obj, prefix = "") {
  if (obj === null || typeof obj !== "object") return [prefix];
  return Object.entries(obj).flatMap(([key, value]) =>
    collectKeys(value, prefix ? `${prefix}.${key}` : key)
  );
}

describe("content dictionaries", () => {
  test("en and pt expose exactly the same keys", () => {
    const ptKeys = collectKeys(content.pt).sort();
    const enKeys = collectKeys(content.en).sort();
    expect(enKeys).toEqual(ptKeys);
  });

  test("english navigation and hero are translated", () => {
    expect(content.en.nav.menuLabel).toBe("My Work");
    expect(content.en.nav.items.events).toBe("Events");
    expect(content.en.hero.bio).toHaveLength(3);
    expect(content.en.hero.bio[0]).toContain("Public Relations");
    expect(content.pt.hero.bio[0]).toContain("Relações Públicas");
  });

  test("both languages keep the eight portfolio menu sections", () => {
    for (const lang of ["pt", "en"]) {
      expect(Object.keys(content[lang].nav.items)).toHaveLength(8);
    }
  });
});

describe("event project texts", () => {
  test("every event project carries both languages", () => {
    expect(eventProjects.length).toBe(2);
    for (const project of eventProjects) {
      expect(Object.keys(project.text).sort()).toEqual(["en", "pt"]);
      expect(project.text.en.responsibilities.length).toBe(
        project.text.pt.responsibilities.length
      );
      expect(project.text.en.results.length).toBe(project.text.pt.results.length);
      for (const image of project.images) {
        expect(Object.keys(image.alt).sort()).toEqual(["en", "pt"]);
      }
      for (const video of project.videos) {
        expect(Object.keys(video.title).sort()).toEqual(["en", "pt"]);
      }
    }
  });

  test("english result texts still start with their metric value", () => {
    for (const project of eventProjects) {
      for (const result of project.text.en.results) {
        expect(result.text.startsWith(result.value)).toBe(true);
      }
    }
  });
});
