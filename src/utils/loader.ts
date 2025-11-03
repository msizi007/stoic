import fs from "fs";

export function loadSlides(title: string, slides: string[]): string[] {
  const results: string[] = [];

  for (const slide of slides) {
    const data = fs.readFileSync(`public/slides/${title}/${slide}`, "utf-8");
    results.push(data);
  }
  return results;
}
