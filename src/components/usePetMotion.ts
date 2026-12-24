"use client";
import { useEffect, useCallback, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";

export default function usePetMotion(
  ref: RefObject<HTMLButtonElement | null>,
  open: boolean,
) {
  const home = usePathname() === "/";
  const anim = useRef<Animation | null>(null);
  const idleUntil = useRef(0);
  const cursor = useRef({ x: 0, y: 0, seen: false });
  const paused = () =>
    document.documentElement.classList.contains("flight-paused") ||
    matchMedia("(prefers-reduced-motion:reduce)").matches;
  const gaze=useCallback(()=> {
    const el = ref.current;
    if (!el || !cursor.current.seen || paused()) return;
    const r = el.getBoundingClientRect(),
      dx = cursor.current.x - r.left - r.width / 2,
      dy = cursor.current.y - r.top - r.height * 0.365;
    const length = Math.max(55, Math.hypot(dx, dy));
    el.style.setProperty("--pupil-x", (dx / length) * 3.7 + "px");
    el.style.setProperty("--pupil-y", (dy / length) * 2.8 + "px");
  },[ref]);
  const stop=useCallback(()=> {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    anim.current?.cancel();
    anim.current = null;
    el.style.left = r.left + "px";
    el.style.top = r.top + "px";
    el.classList.remove("running", "falling", "carried");
    delete el.dataset.pose;
    idleUntil.current = performance.now() + 4500;
  },[ref]);
  function move(x: number, y: number, release = false) {
    const el = ref.current;
    if (!el) return;
    const left = Math.max(5, Math.min(innerWidth - el.offsetWidth - 5, x)),
      ground = innerHeight - el.offsetHeight - 7;
    const top = Math.min(ground, Math.max(5, y));
    el.style.left = left + "px";
    el.style.top = top + "px";
    el.classList.toggle("carried", !release);
    if (!release) return;
    idleUntil.current = performance.now() + 5500;
    const dest = Math.max(56, left);
    el.style.left = dest + "px";
    el.style.top = ground + "px";
    try {
      localStorage.setItem("pipPosition", JSON.stringify({ left: dest }));
    } catch {}
    const distance = ground - top;
    if (paused() || distance < 6) return;
    el.classList.add("falling");
    const frames: Keyframe[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      frames.push({
        transform: "translateY(" + -distance * (1 - t * t) + "px)",
        offset: t * 0.68,
      });
    }
    frames.push(
      { transform: "scale(1.12,.83)", offset: 0.73 },
      {
        transform: "translateY(-" + Math.min(32, distance * 0.1) + "px)",
        offset: 0.85,
      },
      { transform: "none", offset: 1 },
    );
    anim.current = el.animate(frames, {
      duration: Math.sqrt((2 * distance) / 2600) * 1000 + 190,
    });
    anim.current.onfinish = () => {
      el.classList.remove("falling");
      anim.current = null;
      gaze();
    };
  }
  useEffect(() => {
    const el = ref.current!;
    function reset() {
      stop();
      let left = innerWidth - el.offsetWidth - 16;
      try {
        const saved = JSON.parse(localStorage.getItem("pipPosition") || "null");
        if (Number.isFinite(saved?.left)) left = saved.left;
      } catch {}
      el.style.top = innerHeight - el.offsetHeight - 7 + "px";
      el.toggleAttribute("data-room-left", left > 190);
      el.style.left =
        Math.max(56, Math.min(innerWidth - el.offsetWidth - 5, left)) + "px";
      el.style.setProperty(
        "--pet-x",
        el.offsetLeft + el.offsetWidth / 2 + "px",
      );
    }
    reset();
    idleUntil.current = performance.now() + 1800;
    let raf = 0;
    function eyeFrame() {
      gaze();
      raf = el.classList.contains("running")
        ? requestAnimationFrame(eyeFrame)
        : 0;
    }

    let lastActivity = performance.now();
    let until = 0;
    let nearby = false;
    let nextHello = 0;
    function freeze() {
      if (el.classList.contains("running")) stop();
      delete el.dataset.pose;
      gaze();
    }
    function dragging() {
      return el.matches(".carried,.falling,:active");
    }
    function activity() {
      lastActivity = performance.now();
      if (el.dataset.pose === "sleep" || el.dataset.pose === "bamboo") {
        freeze();
        idleUntil.current = lastActivity + 1800;
      }
    }
    function track(e: PointerEvent) {
      const sleepy = el.dataset.pose === "sleep";
      activity();
      if (e.pointerType === "touch") return;
      cursor.current = { x: e.clientX, y: e.clientY, seen: true };
      if (!raf) raf = requestAnimationFrame(eyeFrame);
      const r = el.getBoundingClientRect();
      const distance = Math.hypot(
        e.clientX - r.left - r.width / 2,
        e.clientY - r.top - r.height / 2,
      );
      if (distance > 205) nearby = false;
      if (distance > 135 || nearby) return;
      nearby = true;
      if (
        el.hasAttribute("data-welcome") ||
        paused() ||
        dragging() ||
        el.matches("[aria-expanded=true]")
      )
        return;
      if (el.classList.contains("running")) stop();
      if (lastActivity < nextHello) return;
      freeze();
      el.dataset.pose = sleepy ? "wake" : "wave";
      until = lastActivity + 2400;
      nextHello = lastActivity + 12000;
    }
    function run() {
      const now = performance.now();
      if (
        document.hidden || el.hasAttribute("data-parked") ||
        paused() ||
        anim.current ||
        dragging() ||
        el.matches("[data-welcome],:focus-visible,[aria-expanded=true]")
      )
        return;
      const pose = el.dataset.pose;
      if (pose === "sleep") return;
      if (pose === "bamboo") {
        if (now >= until) el.dataset.pose = "sleep";
        return;
      }
      if (now - lastActivity >= 8000 && now >= idleUntil.current) {
        el.dataset.pose = Math.random() < 0.65 ? "bamboo" : "sleep";
        until = now + 7000;
        return;
      }
      if (pose) {
        if (now < until) return;
        delete el.dataset.pose;
        idleUntil.current = now + 1700 + Math.random() * 2500;
        return;
      }
      if (now < idleUntil.current || now - lastActivity > 3500) return;
      if (!home || el.hasAttribute("data-stay") || nearby || el.matches(":hover") || Math.random() < 0.52) {
        el.dataset.pose = "sit";
        until = now + 2800 + Math.random() * 2600;
        return;
      }
      const from = el.getBoundingClientRect().left;
      const width = innerWidth - el.offsetWidth - 64;
      if (width < 85) return;
      const to =
        56 +
        width *
          (from > innerWidth * 0.5
            ? 0.04 + Math.random() * 0.37
            : 0.56 + Math.random() * 0.43);
      el.classList.add("running");
      el.style.setProperty("--lean", to > from ? "7deg" : "-7deg");
      anim.current = el.animate([{ left: from + "px" }, { left: to + "px" }], {
        duration: Math.max(1100, Math.abs(to - from) * 3.7),
        easing: "cubic-bezier(.32,.05,.55,.96)",
      });
      anim.current.onfinish = () => {
        el.style.left = to + "px";
        el.classList.remove("running");
        anim.current = null;
        idleUntil.current = performance.now() + 3400 + Math.random() * 4900;
        gaze();
      };
      if (!raf) raf = requestAnimationFrame(eyeFrame);
    }
    const timer = setInterval(run, 280);
    const obs = new MutationObserver(() => {
      if (paused()) freeze();
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("scroll", activity, { passive: true });
    window.addEventListener("keydown", activity);
    window.addEventListener("pointerdown", activity);
    el.addEventListener("focus", freeze);
    el.addEventListener("pip:stop",freeze);
    window.addEventListener("resize", reset);
    window.addEventListener("pointermove", track);
    return () => {
      delete el.dataset.pose;
      obs.disconnect();
      clearInterval(timer);
      cancelAnimationFrame(raf);
      anim.current?.cancel();
      anim.current = null;
      window.removeEventListener("scroll", activity);
      window.removeEventListener("keydown", activity);
      window.removeEventListener("pointerdown", activity);
      el.removeEventListener("focus", freeze);
      el.removeEventListener("pip:stop",freeze);
      window.removeEventListener("resize", reset);
      window.removeEventListener("pointermove", track);
    };
  }, [home,gaze,ref,stop]);
  useEffect(() => {
    if (open) stop();
  }, [open,stop]);
  return { move, stop };
}
