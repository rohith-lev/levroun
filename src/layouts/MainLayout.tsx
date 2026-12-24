"use client";
import { usePathname } from "next/navigation";
import OverlaySpace,{AskPip} from "@/components/OverlaySpace";
import Journey from "@/components/Journey";
import Pip from "@/components/Pip";
import { Header } from "@/components/StudioNav";
import Link from "next/link";

import VisitorTracker from "@/components/ui/VisitorTracker";
import PopupBanner from "@/components/ui/PopupBanner";
export default function Layout({
  children,
  registration,
}: {
  children: React.ReactNode;
  registration: React.ReactNode;
}) {
  const path = usePathname();
  if (path.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <VisitorTracker />
      <PopupBanner />
      <Header />
      <Journey key={path} />
      <Pip />
      <OverlaySpace/>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot">
        {path === "/" && (
          <aside className="airfield" aria-hidden="true">
            <span className="strip">
              <b>09</b>
              <em />
              <b>27</b>
            </span>
            <span className="approachLights" />
          </aside>
        )}
        <a href="#" className="backTop">
          Back to top ↑
        </a>
        <Link prefetch={false} className="word" href="/">
          LEVROUN<span>INDIA</span>
        </Link>
        <div>
          {[
            "services",
            "media-production",
            "work",

            "about",
            "founder",
            "reviews",
            "insights",
            "contact",
            "privacy",
            "terms",
          ].map((x) => (
            <a key={x} href={"/" + x}>
              {x === "work" ? "Process" : x.replace("-", " ")}
            </a>
          ))}
        </div>
        <aside className="footerSupport"><AskPip/><button type="button" onClick={()=>document.querySelector<HTMLButtonElement>(".motion")?.click()}>Toggle motion</button></aside>
        {registration}
        <small>
          © {new Date().getFullYear()} Levroun India Private Limited · Erode,
          Tamil Nadu
        </small>
      </footer>
    </>
  );
}
