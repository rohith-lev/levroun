export type Project = {
  src: string;
  title: string;
  caption: string;
  kind: "Photo" | "Video" | "Reel";
};
export function projects(raw: string): Project[] {
  return JSON.parse(raw || "[]");
}
export function validatePortfolio(raw: string) {
  const items = projects(raw);
  return (
    Array.isArray(items) &&
    items.length <= 40 &&
    items.every(
      (p) =>
        p &&
        Object.keys(p).length === 4 &&
        typeof p.title === "string" &&
        p.title.trim() &&
        p.title.length <= 120 &&
        typeof p.caption === "string" &&
        p.caption.length <= 420 &&
        ["Photo", "Video", "Reel"].includes(p.kind) &&
        typeof p.src === "string" &&
        /^\/api\/media\/[a-f0-9]{24}$/.test(p.src),
    )
  );
}
