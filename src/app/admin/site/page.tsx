"use client";
import PageFields from "./PageFields";
import { useEffect, useState } from "react";
import { defaults } from "@/lib/content";
export default function Editor() {
  const [feed,setFeed]=useState(false);
  const [uploading, busy] = useState(false);
  const [data, set] = useState(defaults),
    [status, msg] = useState("Loading…"),
    [ready, enable] = useState(false);
  useEffect(() => {
    fetch("/api/admin/site")
      .then((r) => r.json())
      .then((d) => {
        if (!d.content) throw Error();
        set(d.content);
        setFeed(d.feed);
        enable(true);
        msg(
          (d.draft ? "Draft" : "Published") +
            " • " + d.sync,
        );
      })
      .catch(() => msg("Connect MongoDB and sign in to edit."));
  }, []);
  async function save(mode: string) {
    enable(false);
    try {
      const r = await fetch("/api/admin/site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, content: data }),
      });
      const d = await r.json();
      msg(d.message || d.error);
      if (r.ok && mode === "publish")
        msg("Published · All saved pages are live");
      if (r.ok && mode === "restore") location.reload();
    } catch {
      msg("Unable to save. Check your session.");
    } finally {
      enable(true);
    }
  }
  return (
    <div className="p-5 bg-white text-slate-900 max-w-5xl">
      <h2 className="text-3xl font-bold">Website editor</h2>
      <div className="sticky top-0 z-10 bg-white py-4 flex gap-3 flex-wrap">
        <p role="status" className="w-full">
          {status}
        </p>
        {["draft", "publish", "restore"].map((m) => (
          <button
            key={m}
            disabled={!ready || uploading}
            className="bg-indigo-950 text-white p-3 rounded"
            onClick={() => {
              if (
                m !== "restore" ||
                confirm("Replace current content with the previous release?")
              )
                save(m);
            }}
          >
            {m === "draft"
              ? "Save draft"
              : m === "publish"
                ? "Publish"
                : "Restore previous"}
          </button>
        ))}
      </div>
      <fieldset disabled={!ready || uploading}>
        {uploading && <p role="status">Uploading…</p>}
        <PageFields
          data={data}
          busy={busy}
          update={(patch) => {
            set((old) => ({ ...old, ...patch }));
            msg("Unsaved changes");
          }}
        />
        <details className="my-6">
          <summary className="cursor-pointer font-bold text-xl">
            Shared content, team, services & SEO
          </summary>
          <p>
            One item per line. Separate columns with |. Copy image paths from
            Media Library. Publishing updates all linked pages.
          </p>
          {Object.entries(data)
            .filter(([k]) => k !== "pageEdits")
            .map(([key, v]) => (
              <label key={key} className="block my-5 capitalize">
                {key==="gstin"?"GSTIN (optional)":key.replace(/([A-Z])/g, " $1")}
                <small className="block normal-case">
                  {key==="approvedCases"?"Only publish with client permission. One per line. City | Client | Challenge | Levroun’s role | Verified result and period | HTTPS evidence URL":key === "founderFocus"
                    ? "Focus area | Description"
                    : key === "technology"
                      ? "Heading | Description | Guide slug"
                      : key === "team"
                        ? "Name | Role | Portrait URL | Biography | Focus areas separated by commas"
                        : key === "placeId"
                          ? "Optional Google Places fallback ID. Business Profile uses a separate authorised feed."
                          : [
                                "questions",
                                "examples",
                                "technology",
                                "production",
                              ].includes(key)
                            ? "Heading | Description"
                            : ""}
                </small>
                <textarea
                  className="w-full border p-3 normal-case"
                  rows={Math.min(
                    12,
                    Math.ceil(v.length / 75) + v.split("\n").length,
                  )}
                  value={v}
                  onChange={(e) => {
                    set({ ...data, [key]: e.target.value });
                    msg("Unsaved changes");
                  }}
                />
                {key === "placeId" && (
                  <button
                    disabled={!ready || uploading}
                    onClick={() => save(feed?"syncReviews":"test")}
                    className="underline"
                  >
                    {feed?"Refresh Google reviews":"Test Google Places fallback"}
                  </button>
                )}
              </label>
            ))}
        </details>
      </fieldset>
    </div>
  );
}
