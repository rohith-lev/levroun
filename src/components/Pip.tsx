"use client";
import { useEffect, useState, useRef } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { usePathname } from "next/navigation";
import { Send, X, Phone, Mail, Download, MessageCircle } from "lucide-react";

import usePetMotion from "./usePetMotion";
import Panda, { PandaHead } from "./Panda";
import PipBrief from "./PipBrief";
type Contact = { phone: string; email: string };
type Msg = {
  contact?: Contact;
  websiteChoice?: boolean;
  text: string;
  mine?: boolean;
  intent?: boolean;
  mode?: string;
};
export default function Pip() {
  const path = usePathname();

  const [open, set] = useState(false);
  const [chat, update] = useState<Msg[]>([
    { text: "Hi, I’m Pip, Levroun’s virtual guide. How can I help?" },
  ]);
  const [busy, wait] = useState(false),
    [brief, start] = useState(false);
  const [welcome, showWelcome] = useState(path === "/");
  useEffect(() => {
    const timeout = window.setTimeout(() => showWelcome(false), 4800);
    return () => window.clearTimeout(timeout);
  }, []);
  const [box, setBox] = useState<DOMRect | null>(null);
  const [typing, setTyping] = useState(false);
  const [smile, setSmile] = useState(false);
  const mood = !open
    ? undefined
    : busy
      ? "thinking"
      : smile
        ? "reply"
        : typing && !brief
          ? "reading"
          : "ready";
  useEffect(() => {
    if (!smile) return;
    const timer = window.setTimeout(() => setSmile(false), 2400);
    return () => window.clearTimeout(timer);
  }, [smile]);

  function followMessage(field: HTMLInputElement) {
    setSmile(false);
    setTyping(!!field.value);
    const target = field.getBoundingClientRect();
    const face = pet.current?.getBoundingClientRect();
    if (!face) return;
    const progress = Math.min(
      1,
      ((field.selectionStart ?? field.value.length) * 8) /
        Math.max(1, target.width - 24),
    );
    const x =
      target.left +
      12 +
      progress * (target.width - 24) -
      face.left -
      face.width / 2;
    const y = target.top + target.height / 2 - face.top - face.height * 0.36;
    const distance = Math.max(1, Math.hypot(x, y));
    pet.current?.style.setProperty("--read-x", (x / distance) * 5 + "px");
    pet.current?.style.setProperty("--read-y", (y / distance) * 4 + "px");
    panel.current?.style.setProperty("--read-x", progress * 6 - 1 + "px");
  }
  const drag = useRef<{
      x: number;
      y: number;
      left: number;
      top: number;
    } | null>(null),
    moved = useRef(false);
  const pet = useRef<HTMLButtonElement>(null),
    log = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null),
    panel = useRef<HTMLDivElement>(null);
  const { move, stop } = usePetMotion(pet, open);
  useEffect(()=>{function launch(){stop();showWelcome(false);setBox(pet.current?.getBoundingClientRect()??null);set(true)}window.addEventListener("pip:open",launch);return ()=>window.removeEventListener("pip:open",launch)},[stop]);
  function close() {
    set(false);
    pet.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!open) return;
    input.current?.focus({ preventScroll: true });
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    function outside(e: PointerEvent) {
      if (
        !panel.current?.contains(e.target as Node) &&
        !pet.current?.contains(e.target as Node)
      )
        set(false);
    }
    window.addEventListener("keydown", escape);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat, open, busy, brief]);
  async function ask(s: string) {
    const text = s.trim();
    if (!text || busy) return;
    const msgs = [...chat.slice(-18), { text, mine: true }];
    update(msgs);
    setSmile(false);
    setTyping(false);
    wait(true);
    if (input.current) input.current.value = "";
    const recent = msgs.filter((m) => m.mine || m.mode).slice(-7);
    while (!recent[0].mine) recent.shift();
    try {
      const res = await fetch("/api/pip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          turns: recent.map((m) => ({ mine: !!m.mine, text: m.text })),
        }),
      });
      const d = await res.json();
      setSmile(!!(res.ok && d.text && !d.error));
      update((old) => [
        ...old,
        {
          text: d.error || d.text,
          mode: d.mode,
          intent: d.intent,
          contact: d.contact,
          websiteChoice: d.websiteChoice,
        },
      ]);
    } catch {
      update((old) => [
        ...old,
        { text: "I couldn’t connect. Please retry or start an enquiry." },
      ]);
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    const clear = () => showWelcome(false);
    window.addEventListener("scroll", clear, { once: true });
    return () => window.removeEventListener("scroll", clear);
  }, []);
  const last = chat.at(-1);
  const contact = last?.contact;
  const panelHeight = contact && !brief ? 560 : 486;

  return (
    <>
      <button
        className="pip"

        data-welcome={welcome || undefined}
        data-mood={mood}
        ref={pet}
        type="button"
        title="Chat with Pip · Drag or use arrow keys to move"
        aria-label="Chat with Pip"
        aria-expanded={open}

        onPointerDown={(e) => {
          if (e.button !== 0) return;
          stop();
          const r = e.currentTarget.getBoundingClientRect();
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            left: r.left,
            top: r.top,
          };
          moved.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x,
            dy = e.clientY - d.y;
          if (moved.current || Math.hypot(dx, dy) > 5) {
            set(false);
            showWelcome(false);
            moved.current = true;
            move(d.left + dx, d.top + dy);
          }
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (d && moved.current)
            move(d.left + e.clientX - d.x, d.top + e.clientY - d.y, true);
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
          const r = pet.current!.getBoundingClientRect();
          move(r.left, r.top, true);
        }}
        onKeyDown={(e) => {
          if (!e.key.startsWith("Arrow")) return;
          showWelcome(false);
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          move(
            r.left +
              (e.key === "ArrowLeft" ? -24 : e.key === "ArrowRight" ? 24 : 0),
            r.top +
              (e.key === "ArrowUp" ? -24 : e.key === "ArrowDown" ? 24 : 0),
            true,
          );
        }}
        onClick={(e) => {
          showWelcome(false);
          if (!e.detail || !moved.current) {setTyping(false); setBox(e.currentTarget.getBoundingClientRect()); set(!open);}
        }}
      >
        <Panda />
        <span className="pipHi" aria-hidden="true">
          Hii! <span>♡</span>
        </span>
        {welcome && (
          <span className="pipWelcome">
            <strong>Hey, I’m Pip!</strong> How can I help you?
          </span>
        )}
      </button>
      {open && (
        <div
          className="pipChat"
          data-mood={mood}
          id="pip-chat"
          role="dialog"
          aria-label="Pip chat"
          ref={panel}
          style={{
            left: Math.max(
              10,
              Math.min(innerWidth - 370, (box?.right || innerWidth) - 360),
            ),
            top: Math.max(
              10,
              Math.min(
                innerHeight - panelHeight - 16,
                (box?.top || 0) > panelHeight + 10
                  ? box!.top - panelHeight - 10
                  : (box?.bottom || 0) + 6,
              ),
            ),
          }}
        >
          <header>
            <svg
              className="panda chatFace"
              viewBox="6 0 98 72"
              aria-hidden="true"
              stroke="#0a0e21"
              strokeWidth="1.6"
              fill="url(#blackFur)"
            >
              <PandaHead />
            </svg>
            <div>
              <b>Pip · Levroun India</b>
              <small>
                {brief
                  ? "Project enquiry"
                  : "AI assistant · Check important details"}
              </small>
            </div>
            <button aria-label="Close chat" onClick={close}>
              <X size={19} />
            </button>
          </header>
          {brief ? (
            <PipBrief
              suggestion={chat
                .filter((m) => m.mine && m.text.length > 3)
                .slice(-2)
                .map((m) => m.text)
                .join(" ")
                .slice(0, 1200)}
              cancel={() => start(false)}
              saved={(ref) => {
                setSmile(true);
                start(false);
                update((old) => [
                  ...old,
                  {
                    text:
                      "Your enquiry is saved. Reference " +
                      ref +
                      ". The team can now review your brief.",
                  },
                ]);
              }}
            />
          ) : (
            <>
              <div role="log" aria-live="polite" ref={log}>
                {chat.map((m, i) => (
                  <p key={i} className={m.mine ? "mine" : ""}>
                    {m.text}
                  </p>
                ))}
                {busy && <p>Checking our information…</p>}
              </div>
              {contact && (
                <ContactPass
                  contact={contact}
                  link={whatsappLink(
                    chat.filter((m) => m.mine).map((m) => m.text),
                    path,
                  )}
                />
              )}
              <div className="topics">
                {(last?.websiteChoice
                  ? ["New website", "Redesign my website"]
                  : contact
                    ? []
                    : ["IT services", "Social media production", "Global work"]
                ).map((s) => (
                  <button key={s} disabled={busy} onClick={() => ask(s)}>
                    {s}
                  </button>
                ))}
                <button onClick={() => {setTyping(false);start(true)}}>Start enquiry</button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input.current?.value || "");
                }}
              >
                <input
                  ref={input}
                  onChange={(e) => followMessage(e.currentTarget)}
                  onSelect={(e) => {
                    if (e.currentTarget.value) followMessage(e.currentTarget);
                  }}
                  maxLength={500}
                  placeholder="Ask Pip…"
                  aria-label="Message Pip"
                />
                <button disabled={busy} aria-label="Send message">
                  <Send size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}

function ContactPass({ contact, link }: { contact: Contact; link: string }) {
  const phone = contact.phone.replace(/[^+\d]/g, "");
  const mail = contact.email.trim();
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Levroun India;;;;",
    "FN:Levroun India",
    "ORG:Levroun India Pvt Ltd",
    "TEL;TYPE=WORK,VOICE:" + phone,
    "EMAIL;TYPE=WORK:" + mail.replace(/[\r\n]/g, ""),
    "URL:https://www.levroun.com/",
    "END:VCARD",
    "",
  ].join("\r\n");
  return (
    <aside className="contactPass" aria-label="Levroun India contact">
      <div>
        <strong>Talk to Levroun</strong>
        <a
          download="Levroun-India.vcf"
          href={"data:text/vcard;charset=utf-8," + encodeURIComponent(card)}
        >
          <Download size={14} /> Save contact
        </a>
      </div>
      <a
        className="pipWa"
        target="_blank"
        rel="noopener noreferrer"
        href={link}
      >
        <MessageCircle size={16} /> WhatsApp our team ↗
      </a>
      <a href={"tel:" + phone}>
        <Phone size={15} />
        {contact.phone}
      </a>
      <a href={"mailto:" + mail}>
        <Mail size={15} />
        {mail}
      </a>
    </aside>
  );
}
