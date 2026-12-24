"use client";
import SiteImage from "@/components/SiteImage";

import { projects, type Project } from "@/lib/showcase";
import { useEffect, useState } from "react";
import { pages, type Copy } from "@/lib/pages";
import { Photo } from "@/components/Photo";
import type { Content } from "@/lib/content";
type Asset = { url: string; originalName: string; mimeType: string };
const path = (a: Asset) => (a.mimeType === "video/mp4" ? "video:" : "") + a.url;
export default function PageFields({
  data,
  update,
  busy,
}: {
  data: Content;
  update: (patch: Partial<Content>) => void;
  busy: (b: boolean) => void;
}) {
  const [page, select] = useState("home"),
    [assets, list] = useState<Asset[]>([]),
    [error, warn] = useState("");
  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((d) => list(d.assets || []))
      .catch(() => warn("Library unavailable"));
  }, []);
  const edits = JSON.parse(data.pageEdits),
    base = pages[page],
    copy: Copy = { ...base, ...edits[page] };
  function edit(patch: Copy) {
    const next = { ...edits[page], ...patch };
    for (const key in next) if (next[key] === base[key]) delete next[key];
    update({ pageEdits: JSON.stringify({ ...edits, [page]: next }) });
  }
  async function upload(file: File, choose: (a: Asset) => void) {
    warn("");
    if (file.size > 4 * 1024 * 1024) return warn("Choose a file up to 4 MB.");
    busy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const r = await fetch("/api/admin/media", { method: "POST", body }),
        d = await r.json();
      if (!r.ok) throw Error(d.error || "Upload failed");
      list((old) => [d.asset, ...old]);
      choose(d.asset);
    } catch (e) {
      warn(e instanceof Error ? e.message : "Upload failed");
    } finally {
      busy(false);
    }
  }
  function picker(
    label: string,
    current: string,
    choose: (a: Asset) => void,
    portrait = false,
  ) {
    return (
      <div className="space-y-3 my-3">
        <select
          className="border rounded p-2 w-full"
          aria-label={label + " library"}
          value={current}
          onChange={(e) => {
            const a = assets.find((x) => path(x) === e.target.value);
            if (a) choose(a);
          }}
        >
          <option value={current} disabled>
            {assets.find((a) => path(a) === current)?.originalName ||
              "Choose from Media Library"}
          </option>
          {assets
            .filter(
              (a) =>
                path(a) !== current &&
                (!portrait || a.mimeType.startsWith("image/")),
            )
            .map((a) => (
              <option key={a.url} value={path(a)}>
                {a.originalName}
              </option>
            ))}
        </select>
        <input
          aria-label={"Upload " + label}
          className="block max-w-full"
          type="file"
          accept={
            "image/png,image/jpeg,image/webp" + (portrait ? "" : ",video/mp4")
          }
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) upload(f, choose);
          }}
        />
      </div>
    );
  }
  function field(key: string, label = key) {
    return (
      <label className="block my-4 font-medium" key={key}>
        {label}
        <textarea
          aria-label={label}
          className="block mt-1 p-3 w-full border rounded-lg font-normal"
          rows={Math.min(9, 1 + Math.floor(copy[key].length / 65))}
          value={copy[key]}
          onChange={(e) => edit({ [key]: e.target.value })}
        />
        {copy[key] !== base[key] && (
          <button
            type="button"
            className="underline text-sm"
            onClick={() => edit({ [key]: base[key] })}
          >
            Reset field
          </button>
        )}
      </label>
    );
  }
  const entries = projects(copy.portfolio);
  function saveEntries(items: Project[]) {
    edit({ portfolio: JSON.stringify(items) });
  }
  function replace(i: number, patch: Partial<Project>) {
    saveEntries(entries.map((p, n) => (i === n ? { ...p, ...patch } : p)));
  }
  function move(i: number, delta: number) {
    const next = [...entries];
    next.splice(i + delta, 0, ...next.splice(i, 1));
    saveEntries(next);
  }
  const team = data.team.split("\n");
  return (
    <div className="pageFields">
      <h3 className="font-bold text-xl mt-5">Pages & media</h3>
      <select
        aria-label="Choose page"
        className="w-full p-3 my-3 border rounded-lg capitalize"
        value={page}
        onChange={(e) => select(e.target.value)}
      >
        {Object.keys(pages).map((x) => (
          <option key={x} value={x}>
            {x.replaceAll("-", " ")}
          </option>
        ))}
      </select>
      <p>
        JPG, PNG, WebP or MP4 · 4 MB per file. Uploads enter the library
        immediately. Publish to update the website. Use only public files you
        have permission to share.
      </p>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}

      {base.portfolio && (
        <section className="portfolioEditor" key={page}>
          <h3>Service portfolio · {entries.length} / 40</h3>
          <p>
            Upload one item at a time or select a library file. The first item
            appears first. An empty portfolio stays hidden.
          </p>
          {entries.length < 40 &&
            picker("portfolio item", "", (a) =>
              saveEntries([
                ...entries,
                {
                  src: a.url,
                  kind: a.mimeType === "video/mp4" ? "Video" : "Photo",
                  title:
                    a.originalName.replace(/\.[^.]+$/, "").slice(0, 120) ||
                    "Project",
                  caption: "",
                },
              ]),
            )}
          {entries.map((p, i) => (
            <article key={i + p.src}>
              <div>
                {p.kind === "Photo" ? (
                  <SiteImage src={p.src} alt={p.title} />
                ) : (
                  <video controls preload="metadata" playsInline src={p.src} />
                )}
                {p.kind !== "Photo" && (
                  <label>
                    Display as
                    <select
                      value={p.kind}
                      onChange={(e) =>
                        replace(i, { kind: e.target.value as Project["kind"] })
                      }
                    >
                      <option>Video</option>
                      <option>Reel</option>
                    </select>
                  </label>
                )}
              </div>
              <div>
                <label>
                  Project title
                  <input
                    maxLength={120}
                    value={p.title}
                    onChange={(e) => replace(i, { title: e.target.value })}
                  />
                </label>
                <label>
                  Project caption
                  <textarea
                    rows={2}
                    maxLength={420}
                    value={p.caption}
                    onChange={(e) => replace(i, { caption: e.target.value })}
                  />
                </label>
                <button disabled={!i} onClick={() => move(i, -1)}>
                  ↑ Earlier
                </button>
                <button
                  disabled={i === entries.length - 1}
                  onClick={() => move(i, 1)}
                >
                  ↓ Later
                </button>
                <button
                  onClick={() => {
                    if (
                      confirm(
                        "Remove this project from this portfolio? The file stays in the library.",
                      )
                    )
                      saveEntries(entries.filter((_, n) => n !== i));
                  }}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
      {base.portfolio && <h3 className="text-xl font-bold">Page cover</h3>}
      <div className="grid md:grid-cols-2 gap-4 my-4">
        {Object.keys(base)
          .filter((k) => k.startsWith("media"))
          .map((key) => {
            const slot = key.slice(5),
              alt = "description" + slot,
              caption = "caption" + slot;
            return (
              <div key={page + key} className="min-w-0 rounded-xl border p-4">
                <h4 className="font-bold mb-3">{slot}</h4>
                <Photo copy={copy} slot={slot} />
                {picker(slot, copy[key], (a) =>
                  edit({
                    [key]: path(a),
                    [caption]: "",
                    [alt]: a.originalName.replace(/\.[^.]+$/, ""),
                  }),
                )}
                {field(alt, "Image or video description")}
                {field(caption, "Caption (optional)")}
                <button
                  className="underline"
                  onClick={() =>
                    edit({
                      [key]: base[key],
                      [alt]: base[alt],
                      [caption]: base[caption],
                    })
                  }
                >
                  Restore stock photo
                </button>
              </div>
            );
          })}
        {["founder", "about", "home"].includes(page) &&
          [
            data.founder + " | Founder | " + data.portrait,
            ...(page === "home" ? [] : team),
          ].map((row, i) => {
            const [name, , src] = row.split("|").map((x) => x.trim());
            if (!src) return null;
            return (
              <details key={i} className="border p-4 rounded-lg min-w-0">
                <summary className="cursor-pointer">
                  {name} · Shared portrait
                </summary>
                <SiteImage src={src} width={110} alt={name} />
                {picker(
                  name,
                  src,
                  (a) => {
                    if (!i) return update({ portrait: a.url });
                    const cols = row.split("|");
                    cols[2] = " " + a.url + " ";
                    team[i - 1] = cols.join("|");
                    update({ team: team.join("\n") });
                  },
                  true,
                )}
              </details>
            );
          })}
      </div>
      {Object.keys(base)
        .filter(
          (k) => k !== "portfolio" && !/^(media|description|caption)/.test(k),
        )
        .map((k) => field(k, k.replace(/([a-z])([A-Z])/g, "$1 $2")))}
    </div>
  );
}
