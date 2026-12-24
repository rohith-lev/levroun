import { validatePortfolio } from "./showcase";
import catalog from "./catalog.json";
export type Copy = Record<string, string>;
export const pages: Record<string, Copy> = catalog;
export function pageCopy(d: { pageEdits: string }, page: string): Copy {
  return { ...pages[page], ...JSON.parse(d.pageEdits || "{}")[page] };
}
export const stepRows = (c: Copy) =>
  [1, 2, 3, 4].map((i) =>
    [
      "name",
      ...(c["Step 1 film"] ? ["software", "film"] : ["details", "delivery"]),
    ].map((k) => c["Step " + i + " " + k]),
  );
export function validEdits(value: string) {
  try {
    const obj = JSON.parse(value);
    const plain = (x: unknown) => x && typeof x === "object" && !Array.isArray(x);
    return Boolean(
      plain(obj) &&
      Object.entries(obj).every(
        ([page, fields]) =>
          Object.prototype.hasOwnProperty.call(pages, page) &&
          plain(fields) &&
          Object.entries(fields as Copy).every(
            ([key, v]) =>
              Object.prototype.hasOwnProperty.call(pages[page], key) &&
              typeof v === "string" &&
              (key === "portfolio"
                ? v.length <= 48000 && validatePortfolio(v)
                : v.length <= 8000) &&
              (key.startsWith("media")
                ? v === pages[page][key] ||
                  /^(video:)?\/api\/media\/[a-f0-9]{24}$/.test(v)
                : key.startsWith("caption") || v.trim()),
          ),
      ),
    );
  } catch {
    return false;
  }
}
