"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePathname } from "next/navigation";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const ease = (v: number) => v * v * v * (10 + v * (6 * v - 15));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
type Sample = { x: number; y: number; age: number };
const dotCount = 30;

export default function Journey() {
  const path = usePathname(),
    jet = useRef<HTMLDivElement>(null),
    wake = useRef<SVGSVGElement>(null);
  const [pause, toggle] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion:reduce)");
    const main = document.querySelector("main")!,
      plane = jet.current!,
      progress = plane.parentElement!;
    const trail = wake.current!;
    const dots = Array.from(trail.querySelectorAll("circle"));
    const root = document.documentElement,
      hero = main.querySelector<HTMLElement>(".hero"),
      atlas = hero?.querySelector<HTMLElement>(".atlas");
    const sections = Array.from(
      main.querySelectorAll<HTMLElement>(".li>section"),
    );
    const footer = document.querySelector<HTMLElement>(".foot");
    const strip = footer?.querySelector<HTMLElement>(".strip");
    const pin = atlas?.querySelector<HTMLElement>(".erodePin");
    let landing = 0,
      runwayY = 0,
      stopX = 0;
    let heights: number[] = [],
      ends: number[] = [],
      crossings: { center: number; range: number; top: number }[] = [];
    let w = 0,
      h = 0,
      limit = 0,
      sx = 0,
      sy = 0,
      launch = 1,
      edge = 0;
    let scroll = window.scrollY,
      extreme = scroll,
      reverse = false,
      heading = -32,
      bank = 0,
      turning = false;
    let frame = 0,
      lastFrame = 0,
      stale = true,
      off = false;
    let shift = 0,
      pointerX = 0,
      pointerY = 0,
      attentionUntil = 0;
    let history: Sample[] = [];
    let routeX = -500,
      routeY = -500;
    let intro = !pin;
    const started = performance.now();

    const service = main.querySelector<HTMLElement>(".serviceTrack");
    let serviceStart = 0,
      serviceSpan = 0;
    const industry = main.querySelector<HTMLElement>("#industries, #leaders");
    let industryStart = 0,
      industrySpan = 0;
    const film = main.querySelector<HTMLElement>("#story.aboutPromo");
    const panel = film?.querySelector<HTMLElement>(".promoPanel");
    const beats = film?.querySelectorAll<HTMLElement>(".filmBeat");
    const chapters = film?.querySelectorAll(" .promoChapters button");
    const leaders = film?.querySelectorAll<HTMLElement>(".filmCast a");
    let start = 0,
      span = 0;
    function play(t: number) {
      if (!film || !span) return;
      film.style.setProperty("--played", String(t));
      film.style.setProperty(
        "--ending",
        String(smooth(clamp((t - 0.69) / 0.1))),
      );
      beats?.forEach((el, i) => {
        const d = t / 0.21 - i;
        el.style.setProperty("--pan", String(d));
        el.style.setProperty(
          "--travel",
          String(Math.max(-1.4, Math.min(1.4, d))),
        );
        el.style.setProperty(
          "--read",
          String(1 - smooth(clamp((Math.abs(d) - 0.34) / 0.15))),
        );
      });
      chapters?.forEach((el, i) =>
        el.setAttribute(
          "aria-current",
          String(i === (t > 0.72 ? 4 : Math.min(3, Math.round(t / 0.21)))),
        ),
      );
      leaders?.forEach((el, i) => {
        const amount = smooth(clamp((t - 0.755 - i * 0.048) / 0.085));
        el.style.setProperty("--show", String(amount));
        el.tabIndex = amount > 0.8 ? 0 : -1;
        el.style.pointerEvents = amount > 0.8 ? "auto" : "none";
      });
    }
    function measure() {
      const resized = w !== innerWidth || h !== innerHeight;
      w = innerWidth;
      h = innerHeight;
      const y = window.scrollY;
      if (film && panel) {
        const enabled =
          !off && ((w >= 350 && h >= 700) || (w >= 920 && h >= 570));
        film.classList.toggle("flying", enabled);
        span = enabled ? film.offsetHeight - panel.offsetHeight : 0;
        start = film.getBoundingClientRect().top + y;
        if (!span)
          leaders?.forEach((el) => {
            el.tabIndex = 0;
            el.style.pointerEvents = "auto";
          });
      }
      limit = Math.max(1, document.documentElement.scrollHeight - h);
      edge = Math.max(12, Math.min(48, w * 0.028));
      const rects = sections.map((s) => s.getBoundingClientRect());
      if (service) {
        serviceStart = service.getBoundingClientRect().top + y;
        serviceSpan =
          service.offsetHeight -
          (service.firstElementChild as HTMLElement).offsetHeight;
      }
      if (industry) {
        industryStart = industry.getBoundingClientRect().top + y;
        industrySpan =
          industry.offsetHeight -
          (industry.firstElementChild as HTMLElement).offsetHeight;
      }
      heights = rects.map((r) => r.top + y);
      ends = rects.map((r) => r.bottom + y);
      const stage = atlas?.offsetParent?.getBoundingClientRect();
      sx =
        atlas && stage
          ? stage.left +
            atlas.offsetLeft +
            (pin?.offsetLeft ?? atlas.offsetWidth * 0.716)
          : w - edge;
      sy =
        atlas && stage
          ? stage.top +
            y +
            atlas.offsetTop +
            (pin?.offsetTop ?? atlas.offsetHeight * 0.509)
          : h * 0.38;
      // Reserve space in the scroll timeline for every crossing including the footer.
      const stops = heights.slice(1);
      if (!strip && footer && limit > h * 0.8)
        stops.push(footer.getBoundingClientRect().top + y);
      const centers = stops.map((top, i) =>
        Math.min(
          top - h * 0.42,
          limit -
            Math.min(h * 0.17, 165) -
            (stops.length - 1 - i) * Math.min(160, h * 0.18),
        ),
      );
      crossings = stops
        .map((top, i) => {
          const center = centers[i];
          const range = Math.max(
            1,
            Math.min(
              250,
              h * 0.26,
              (center - (centers[i - 1] ?? 0)) * 0.48,
              ((centers[i + 1] ?? Infinity) - center) * 0.48,
              limit - center,
            ),
          );
          return { top, center, range };
        })
        .filter((c) => c.center > 0);
      launch = Math.max(
        1,
        Math.min(
          h * 0.54,
          (crossings[0]?.center ?? h) - (crossings[0]?.range ?? 0),
        ),
      );
      const runway = strip?.getBoundingClientRect();
      if (runway) {
        const prev = crossings[crossings.length - 1];
        runwayY = runway.top + y + runway.height / 2;
        stopX = runway.left + runway.width * 0.74;
        landing = Math.max(
          1,
          Math.min(
            480,
            h * 0.53,
            (limit - (prev ? prev.center + prev.range : 0)) * 0.86,
          ),
        );
      }
      if (resized) {
        history = [];
        scroll = y;
        extreme = y;
      }
      stale = false;
    }

    // Cross the page along a shallow arc in the whitespace at each section break.
    // The endpoints meet the vertical lanes with matching position and slope.
    function route(y: number) {
      const last = crossings[crossings.length - 1];
      // Ease the cruising altitude toward the footer before the final turn.
      let base = h * 0.42;
      if (last && !strip) {
        const begin = Math.max(
          crossings.at(-2)?.center ?? 0,
          last.center - last.range - h * 0.72,
        );
        const finish = last.center - last.range;
        const finalY = Math.min(h * 0.77, last.top - last.center);
        if (finish > begin)
          base = mix(
            base,
            finalY,
            smooth(clamp((y - begin) / (finish - begin))),
          );
      }
      if (strip && y >= limit - landing) {
        const u = clamp(1 - (limit - y) / landing);
        const glide = smooth(clamp(u / 0.49));
        const roll = smooth(clamp((u - 0.22) / 0.78));
        return [mix(edge, stopX, roll), mix(base, runwayY - y, glide)];
      }
      if (atlas && y < launch) {
        const t = clamp(y / launch);
        return [
          mix(sx, w - edge, 1 - (1 - t) ** 3),
          mix(sy, base, smooth(clamp((t - 0.37) / 0.63))) -
            t *
              (1 - t) ** 2 *
              Math.min(launch * 1.6, sy * (w <= 760 ? 4.4 : 3.2)),
        ];
      }

      if (
        serviceSpan > 0 &&
        y >= serviceStart &&
        y <= serviceStart + serviceSpan
      ) {
        const t = (y - serviceStart) / serviceSpan;
        const blend = smooth(clamp(t / 0.045)) * smooth(clamp((1 - t) / 0.045));
        return [
          mix(
            edge,
            w - edge,
            t < 0.96 ? t / 0.96 : 1 - smooth((t - 0.96) / 0.04),
          ),
          mix(base, 28 + 5 * Math.sin(10 * Math.PI * t), blend),
        ];
      }
      if (
        industrySpan > 0 &&
        y >= industryStart &&
        y <= industryStart + industrySpan
      ) {
        const t = (y - industryStart) / industrySpan;
        const blend = smooth(clamp(t / 0.085)) * smooth(clamp((1 - t) / 0.085));
        return [
          mix(
            edge,
            w - edge,
            t < 0.88 ? smooth(t / 0.88) : 1 - smooth((t - 0.88) / 0.12),
          ),
          mix(base, 28 + 6 * Math.sin(t * 4 * Math.PI), blend),
        ];
      }
      if (span > 0 && y >= start && y <= start + span) {
        const t = (y - start) / span;
        const u = clamp(t / 0.755);
        const finale = smooth(clamp((t - 0.755) / 0.207));
        const across = (1 - Math.cos(4 * Math.PI * u)) / 2;
        const lane = 0.06 + 0.88 * across;
        const altitude =
          (w < 761 ? 0.28 : 0.32) + 0.105 * Math.cos(8 * Math.PI * u);
        const fade = smooth(clamp(t / 0.045)) * smooth(clamp((1 - t) / 0.035));
        return [
          mix(edge, mix(lane, 0.94, finale) * w, fade),
          mix(
            base,
            h * mix(altitude, 0.205, smooth(clamp((t - 0.69) / 0.07))),
            fade,
          ),
        ];
      }
      let x = w - edge;
      for (const { center, range, top } of crossings) {
        const u = (y - center) / range;
        if (u <= -1) break;
        if (u >= 1) {
          x = w - x;
          continue;
        }
        const t = ease(clamp((u + 0.87) / 1.74));
        const lane = 1 - smooth(clamp((Math.abs(u) - 0.56) / 0.44));
        const arc =
          Math.sin(t * Math.PI) *
          (x > w / 2 ? -1 : 1) *
          Math.min(14, h * 0.018);
        return [
          mix(x, w - x, t),
          mix(base, top - y + arc + u * range * 0.06, lane),
        ];
      }
      return [x, base];
    }

    // Store actual tail positions in page space. Resample by arc length so
    // fast swipes do not leave gaps and slow scrolling cannot stack dots.
    function drawWake(
      x: number,
      y: number,
      angle: number,
      size: number,
      dt: number,
      now: number,
    ) {
      const rad = (angle * Math.PI) / 180;
      const radius = (((w <= 760 ? 54 : 66) * 31) / 72) * size;
      const pageY = window.scrollY;
      const origin = {
        x: x - Math.cos(rad) * radius,
        y: y - Math.sin(rad) * radius + pageY,
        age: 0,
      };
      const life = 780;
      for (const sample of history) sample.age += dt;
      history = history.filter((p) => p.age < life);
      if (!off) {
        const last = history[0];
        if (!last || Math.hypot(origin.x - last.x, origin.y - last.y) > 1.5)
          history.unshift(origin);
      }
      let i = 0;
      const spacing = w <= 760 ? 5.8 : 8;
      let remaining = spacing * 0.65,
        prev = origin;
      for (const next of history) {
        let dist = Math.hypot(next.x - prev.x, next.y - prev.y);
        while (dist >= remaining && i < dotCount) {
          const t = remaining / dist;
          const point = {
            x: mix(prev.x, next.x, t),
            y: mix(prev.y, next.y, t),
            age: mix(prev.age, next.age, t),
          };
          const strength = (1 - i / dotCount) * (1 - point.age / life);
          const dot = dots[i++];
          dot.setAttribute("cx", point.x.toFixed(2));
          dot.setAttribute("cy", (point.y - pageY).toFixed(2));
          dot.setAttribute(
            "r",
            String((w <= 760 ? 1.5 : 1.9) * (0.48 + 0.52 * strength)),
          );
          dot.style.opacity = String(0.78 * strength);
          prev = point;
          dist -= remaining;
          remaining = spacing;
        }
        if (i === dotCount) break;
        remaining -= dist;
        prev = next;
      }
      // A brief curved approach on first load dissolves into the real wake.
      const elapsed = now - started;
      if (intro && (scroll > 3 || history.length > 1)) intro = false;
      if (intro && !off && atlas && elapsed < 2100) {
        for (; i < 20; i++) {
          const t = (i + 1) / 20;
          const dot = dots[i];
          dot.setAttribute(
            "cx",
            String(
              origin.x - Math.min(120, w * 0.22) * (1.5 * t - 0.85 * t ** 3),
            ),
          );
          dot.setAttribute(
            "cy",
            String(
              origin.y -
                pageY +
                Math.min(130, w * 0.24) *
                  (0.8 * t + 1.35 * t * t - 1.18 * t ** 3),
            ),
          );
          dot.setAttribute("r", "1.4");
          dot.style.opacity = String(
            0.62 * (1 - t * 0.65) * smooth(clamp((2100 - elapsed) / 950)),
          );
        }
      }
      for (; i < dots.length; i++) dots[i].style.opacity = "0";
      return !off && ((intro && atlas && elapsed < 2100) || history.length > 1);
    }

    function tick(now: number) {
      frame = 0;
      if (!plane.isConnected || !trail.isConnected) return;
      if (stale) measure();
      const dt = lastFrame ? Math.max(1, Math.min(now - lastFrame, 32)) : 16;
      const target = Math.max(0, Math.min(limit, window.scrollY));
      if (
        Math.abs(target - scroll) > h * 0.85 &&
        !(strip && target === limit)
      ) {
        history = [];
        scroll = target;
        extreme = target;
        lastFrame = 0;
      }
      const landingZone = strip && scroll >= limit - landing;
      const rate = landingZone
        ? Math.min(
            0.0017 * landing * dt,
            Math.abs(target - scroll) * (1 - Math.exp(-dt / 68)),
          )
        : Math.abs(target - scroll) * (1 - Math.exp(-dt / 48));
      scroll += Math.sign(target - scroll) * rate;
      // Limit the distance between the real viewport and the eased route.
      const leash =
        strip && target > limit - landing
          ? landing
          : Math.min(w <= 760 ? 58 : 110, h * 0.13);
      scroll = target + Math.max(-leash, Math.min(leash, scroll - target));
      if (Math.abs(target - scroll) < 0.08 || off) scroll = target;
      const y = off ? 0 : scroll;
      const onIndustry =
        (serviceSpan > 0 &&
          y >= serviceStart &&
          y <= serviceStart + serviceSpan) ||
        (industrySpan > 0 &&
          y >= industryStart &&
          y <= industryStart + industrySpan);
      const storyTime = span > 0 ? clamp((y - start) / span) : 0;
      if (span > 0) play(storyTime);
      const inFilm =
        smooth(clamp(storyTime / 0.055)) *
        smooth(clamp((1 - storyTime) / 0.045));
      const [x, top] = route(y),
        [nx, ny] = route(y + 2),
        [px, py] = route(Math.max(0, y - 2));
      extreme = reverse ? Math.min(y, extreme) : Math.max(y, extreme);
      if (
        Math.abs(y - extreme) > (strip && y > limit - landing * 0.25 ? 3 : 20)
      ) {
        reverse = !reverse;
        extreme = y;
        history = [];
      }
      if (y < 1) {
        reverse = false;
        extreme = y;
      }
      const tangent =
        inFilm > 0.04
          ? (Math.atan2(ny - py, nx - px) * 180) / Math.PI
          : (Math.atan2(Math.max(0.04, ny - py + Math.min(4, y + 2)), nx - px) *
              180) /
            Math.PI;
      const blend = atlas ? smooth(clamp(y / 165)) : 1;
      const approach = strip && !off ? clamp(1 - (limit - y) / landing) : 0;
      const grounded = smooth(clamp((approach - 0.5) / 0.23));
      const departure = atlas
        ? smooth(clamp(y / Math.min(115, launch * 0.55)))
        : 1;
      const airborne = departure * (1 - grounded);
      const runwayTurn = smooth(clamp((approach - 0.18) / 0.32));
      const desired = mix(
        -28,
        mix(tangent, 0, runwayTurn) + (reverse ? -180 : 0),
        blend,
      );
      const delta = ((((desired - heading) % 360) + 540) % 360) - 180;
      const easeTurn = 1 - Math.exp(-dt / 42);
      const step = Math.max(-dt * 1.12, Math.min(dt * 1.12, delta * easeTurn));
      if (off || !lastFrame) heading = desired;
      else heading += Math.abs(delta) < 0.15 ? delta : step;
      const proximity =
        off || now > attentionUntil
          ? 0
          : smooth(clamp(1 - Math.hypot(pointerX - x, pointerY - top) / 138));
      const lift =
        airborne * proximity * (pointerY >= top ? -1 : 1) * (w < 761 ? 10 : 17);
      shift = off ? 0 : mix(shift, lift, 1 - Math.exp(-dt / 105));
      if (Math.abs(shift - lift) < 0.08) shift = lift;
      const targetBank = off
        ? 0
        : airborne * Math.min(38, Math.abs(step / dt) * 27 + proximity * 24);
      bank = mix(bank, targetBank, 1 - Math.exp(-dt / 86));
      if (Math.abs(bank - targetBank) < 0.1) bank = targetBank;
      turning =
        !off &&
        (Math.abs(delta) > 0.15 ||
          bank !== targetBank ||
          shift !== lift ||
          now < attentionUntil);
      const p = atlas ? smooth(clamp(y / (h * 0.62))) : 1;
      const cruise = (w <= 760 ? 0.58 : 1) * (1 - (w <= 760 ? 0.36 : 0.46) * p);
      const scale =
        inFilm * (w < 761 ? 0.3 : 0.52) +
        mix(
          mix(w <= 760 ? 0.55 : 0.68, cruise, departure),
          w <= 760 ? 0.55 : 0.61,
          grounded,
        );
      plane.style.setProperty("--altitude", airborne.toFixed(3));
      strip?.style.setProperty(
        "--approach",
        String(smooth(clamp(approach * 2))),
      );
      // Keep the plane aligned with moving section edges during wheel bursts.
      const offset = off
        ? -window.scrollY
        : (scroll - target) *
          (w <= 760 ? 1 : smooth(clamp(y / Math.max(1, launch))));
      routeX = x;
      routeY = off
        ? top + offset
        : Math.min(
            h - 22,
            Math.max(
              22,
              top +
                shift +
                offset *
                  (1 - inFilm) *
                  (strip && y >= limit - landing
                    ? smooth(clamp(approach / 0.49))
                    : 1),
            ),
          );
      if (onIndustry) routeY = top;
      plane.style.transform = `translate3d(${x}px,${routeY}px,0) rotate(${heading}deg) scale(${scale})`;
      const hideFlight =
        (off && !atlas) ||
        (!inFilm &&
          w < 761 &&
          !onIndustry &&
          (!hero || (y > heights[1] && y < limit - landing)));
      plane.style.opacity = hideFlight ? "0" : "1";
      trail.style.visibility =
        hideFlight || onIndustry ? "hidden" : "visible";
      plane.style.setProperty("--bank", bank + "deg");
      if (grounded > 0.8) history = [];
      const fading = drawWake(
        x,
        routeY,
        heading,
        scale,
        Math.max(dt, now - lastFrame),
        now,
      );
      lastFrame = now;
      progress.style.setProperty("--distance", String(clamp(target / limit)));
      if (hero) hero.style.setProperty("--spread", p.toFixed(5));
      sections.forEach((s, i) => {
        const t = off
          ? 1
          : clamp((y + h - heights[i]) / Math.min(460, h * 0.58));
        const depth = off
          ? 0
          : 2 *
              smooth(clamp((y + h - heights[i]) / (h + ends[i] - heights[i]))) -
            1;
        const d = depth.toFixed(4),
          a = smooth(t).toFixed(4);
        if (s.style.getPropertyValue("--depth") !== d)
          s.style.setProperty("--depth", d);
        if (s.style.getPropertyValue("--arrival") !== a)
          s.style.setProperty("--arrival", a);
      });
      if (scroll !== target || turning || fading) request();
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function resize() {
      stale = true;
      request();
    }
    function sync() {
      off = pause || motion.matches;
      root.classList.toggle("flight-paused", off);
      history = [];
      resize();
    }
    function approach(e: PointerEvent) {
      if (off || Math.hypot(e.clientX - routeX, e.clientY - routeY) > 145)
        return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      attentionUntil = performance.now() + 600;
      request();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(main);
    sections.forEach((s) => observer.observe(s));
    if (footer) observer.observe(footer);
    sync();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", approach, { passive: true });
    window.addEventListener("pointerdown", approach, { passive: true });
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", approach);
      window.removeEventListener("pointerdown", approach);
      motion.removeEventListener("change", sync);
      root.classList.remove("flight-paused");
    };
  }, [pause, path]);
  return (
    <>
      <div className="journey" aria-hidden="true">
        <svg className="wake" ref={wake} fill="#007fb9">
          {Array.from({ length: dotCount }, (_, i) => (
            <circle key={i} r="0" />
          ))}
        </svg>
        <div ref={jet} className="traveller">
          <svg viewBox="-36 -32 72 64">
            <defs>
              <linearGradient id="bodywork" x2="0" y2="1">
                <stop stopColor="#0c1246" />
                <stop offset=".45" stopColor="#174a80" />
                <stop offset=".51" stopColor="#080f36" />
                <stop offset="1" stopColor="#052646" />
              </linearGradient>
            </defs>
            <path
              d="M35 0Q33 -4 21 -4L9 -4 -12 -29 -18 -29 -7 -4 -23 -3 -30 -11 -34 -11 -31 0 -34 11 -30 11 -23 3 -7 4 -18 29 -12 29 9 4 21 4 Q33 4 35 0"
              fill="url(#bodywork)"
            />
            <path
              d="M-17 -28L-12 -28M-17 28L-12 28M22 -2L26 0 22 2"
              stroke="#43ceff"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
      <button
        className="motion"
        type="button"
        aria-label={pause ? "Resume motion" : "Pause motion"}
        onClick={() => toggle(!pause)}
      >
        {pause ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </>
  );
}
