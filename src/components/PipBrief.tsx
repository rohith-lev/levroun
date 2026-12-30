"use client";
import { useState } from "react";
export default function PipBrief({
  suggestion,
  cancel,
  saved,
}: {
  suggestion: string;
  cancel: () => void;
  saved: (ref: string) => void;
}) {
  const [data, set] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Not sure yet",
    brief: suggestion,
    budget: "",
    timeline: "",
  });
  const [review, check] = useState(false),
    [pending, wait] = useState(false),
    [error, say] = useState("");
  const [id] = useState(() =>
    Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join(""),
  );
  const labels = {
    name: "Name",
    email: "Email",
    phone: "Phone (optional)",
    service: "Service",
    brief: "Project brief",
    budget: "Budget (optional)",
    timeline: "Timeline (optional)",
  };
  const keys = Object.keys(data) as (keyof typeof data)[];
  return (
    <form
      className="pipBrief"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!review) {
          check(true);
          e.currentTarget.scrollTop = 0;
          return;
        }
        if (pending) return;
        wait(true);
        say("");
        try {
          const r = await fetch("/api/pip/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, id, confirm: true }),
          });
          const d = await r.json();
          if (!r.ok || !d.saved) throw Error(d.error || "Please try again.");
          saved(d.reference);
        } catch (e) {
          say(e instanceof Error ? e.message : "Please try again.");
          wait(false);
        }
      }}
    >
      <h3>{review ? "Review your enquiry" : "Start a project enquiry"}</h3>
      {review ? (
        <>
          {keys
            .filter((k) => data[k])
            .map((k) => (
              <p key={k}>
                <b>{labels[k]}</b>
                <br />
                {data[k]}
              </p>
            ))}
          <p>
            Send these details to Levroun to discuss your project. The chat
            history is excluded.{" "}
            <a href="/privacy" target="_blank" rel="noreferrer">
              Privacy policy
            </a>
          </p>
        </>
      ) : (
        keys.map((k) => {
          const bind = {
            name: k,
            value: data[k],
            onChange: (
              e: React.ChangeEvent<
                HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
              >,
            ) => set({ ...data, [k]: e.target.value }),
          };
          return (
            <label key={k}>
              {labels[k]}
              {k === "brief" ? (
                <textarea {...bind} rows={3} required maxLength={1500} />
              ) : k === "service" ? (
                <select {...bind}>
                  {[
                    "Not sure yet",
                    "Website",
              "Billing systems & hardware",
              "E-commerce store",
              "Digital marketing & paid ads",
              "Social media production",
                    "Business software",
                    "Mobile app",
                    "AI and automation",
                    "Product photography & video",
                    "Logos, posters & rebranding",
                    "Software and film",
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...bind}
                  required={k === "name" || k === "email"}
                  type={
                    k === "email" ? "email" : k === "phone" ? "tel" : "text"
                  }
                  maxLength={
                    {
                      name: 100,
                      email: 150,
                      phone: 30,
                      timeline: 100,
                      budget: 80,
                    }[k]
                  }
                />
              )}
            </label>
          );
        })
      )}
      {error && <p role="alert">{error}</p>}
      <div>
        <button
          type="button"
          disabled={pending}
          onClick={() => (review ? check(false) : cancel())}
        >
          {review ? "Edit" : "Cancel"}
        </button>
        <button disabled={pending} type="submit">
          {review ? (pending ? "Sending…" : "Send enquiry") : "Review enquiry"}
        </button>
      </div>
    </form>
  );
}
