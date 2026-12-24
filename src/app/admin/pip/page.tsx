"use client";
import { useEffect, useState } from "react";
import type { Fact } from "@/lib/pip";
export default function PipEditor() {
  const [entries, change] = useState<Fact[]>([]),
    [facts, sources] = useState<Fact[]>([]),
    [rev, version] = useState(-1),
    [busy, wait] = useState(false),
    [status, say] = useState("Loading…"),
    [online, ready] = useState(false),
    [enabled, enable] = useState(true);
  const [test, result] = useState(""),
    [testing, run] = useState(false);
  useEffect(() => {
    fetch("/api/admin/pip")
      .then((r) => r.json())
      .then((d) => {
        if (!d.facts) throw Error();
        change(d.entries);
        sources(d.facts);
        version(d.revision);
        enable(d.enabled);
        ready(d.online);
        say("");
      })
      .catch(() => say("Unable to load. Check your session and database."));
  }, []);
  async function save() {
    wait(true);
    try {
      const r = await fetch("/api/admin/pip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries, enabled, revision: rev }),
      });
      const d = await r.json();
      if (!r.ok) {
        say(d.error);
        return;
      }
      version(d.revision);
      say("Published. Pip will use these changes on the next question.");
    } catch {
      say("Save failed. Check your connection.");
    } finally {
      wait(false);
    }
  }
  function patch(i: number, p: Partial<Fact>) {
    change(entries.map((v, j) => (j === i ? { ...v, ...p } : v)));
    say("Unpublished changes");
  }
  return (
    <div className="max-w-4xl bg-white text-slate-900 rounded-2xl p-5 md:p-8 space-y-5">
      <h2 className="text-3xl font-semibold">Pip knowledge</h2>
      <p>
        {online
          ? "Language model available for project questions"
          : "Using approved answers without a language model"}{" "}
        · Revision {Math.max(0, rev)}
      </p>
      <p>
        Only add information approved for customers. Never enter passwords,
        private client details or internal notes. Active answers supplement the
        published website.
      </p>
      <label className="flex gap-3">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => {
            enable(e.target.checked);
            say("Unpublished changes");
          }}
        />
        Generate conversational answers with the model
      </label>
      <div className="bg-white py-3 sticky top-0 flex flex-wrap gap-3 z-10">
        <button
          className="px-4 py-3 bg-sky-100 rounded-lg"
          disabled={rev < 0 || busy || entries.length >= 100}
          onClick={() => {
            change([{ question: "", answer: "", active: true }, ...entries]);
            say("Unpublished changes");
          }}
        >
          Add answer
        </button>
        <button
          className="px-4 py-3 bg-indigo-950 text-white rounded-lg"
          disabled={rev < 0 || busy}
          onClick={save}
        >
          {busy ? "Saving…" : "Publish knowledge"}
        </button>
        <div className="w-full" role="status">
          {status}
        </div>
      </div>
      {entries.map((e, i) => (
        <fieldset
          key={i}
          disabled={busy}
          className="border rounded-xl p-4 space-y-3"
        >
          <label className="block">
            Question or topic
            <input
              className="block w-full border rounded p-3"
              maxLength={180}
              value={e.question}
              onChange={(v) => patch(i, { question: v.target.value })}
            />
          </label>
          <label className="block">
            Approved answer
            <textarea
              className="block w-full border rounded p-3"
              rows={3}
              maxLength={700}
              value={e.answer}
              onChange={(v) => patch(i, { answer: v.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={e.active}
              onChange={(v) => patch(i, { active: v.target.checked })}
            />{" "}
            Active
          </label>
          <button
            className="float-right text-red-800 underline"
            onClick={() => {
              change(entries.filter((_, j) => j !== i));
              say("Removed locally. Publish to apply.");
            }}
          >
            Remove
          </button>
        </fieldset>
      ))}
      <form
        className="bg-sky-50 p-4 rounded-xl space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const q = new FormData(e.currentTarget).get("query");
          run(true);
          result("Checking…");
          try {
            const r = await fetch("/api/pip", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ turns: [{ text: q, mine: true }] }),
            });
            const d = await r.json();
            result(
              d.error ||
                (d.mode === "ai" ? "AI" : "Direct answer") + " · " + d.text,
            );
          } catch {
            result("Check failed.");
          } finally {
            run(false);
          }
        }}
      >
        <label>
          Test published knowledge
          <input
            name="query"
            maxLength={400}
            required
            className="p-3 block border w-full"
          />
        </label>
        <button
          disabled={testing}
          className="rounded bg-indigo-950 text-white px-4 py-2"
        >
          Ask Pip
        </button>
        <p aria-live="polite">{test}</p>
      </form>
      <details>
        <summary>Website knowledge ({facts.length})</summary>
        <p>
          Update company details and services in the{" "}
          <a className="underline" href="/admin/site">
            Website editor
          </a>
          . Process and planning guides also supply answers.
        </p>
        {facts.map((f, i) => (
          <div key={i} className="py-4 border-b">
            <b>{f.question}</b>
            <p>{f.answer}</p>
          </div>
        ))}
      </details>
      <a href="/admin/contacts" className="block underline">
        View enquiries in Contacts ↗
      </a>
    </div>
  );
}
