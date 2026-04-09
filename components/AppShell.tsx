"use client";

import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWidget = pathname?.startsWith("/widget");

  return (
    <>
      {!isWidget && <TopBar />}
      <main className="relative flex-1 min-h-0 w-full">{children}</main>
      {!isWidget && <BottomNav />}
    </>
  );
}
