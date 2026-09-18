'use client';

import React from "react";
import { usePathname } from "next/navigation";
import FloatingNavbar from "@/components/ui/FloatingNavbar";
import InzovateFooter from "@/components/sections/InzovateFooter";
import { DemoModalProvider } from "@/context/DemoModalContext";
import VisitorTracker from "@/components/ui/VisitorTracker";
import PopupBanner from "@/components/ui/PopupBanner";
import CustomCursor from "@/components/ui/CustomCursor";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <DemoModalProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-white selection:bg-slate-900 selection:text-white">
        <CustomCursor />
        <VisitorTracker />
        <PopupBanner />
        <FloatingNavbar />
        <main className="relative flex-1">
          {children}
        </main>
        <InzovateFooter />
      </div>
    </DemoModalProvider>
  );
}
