"use client";

import type { ReactNode } from "react";
import { TopHeader } from "./top-header";
import { SidebarNav } from "./sidebar-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <TopHeader />
      <div className="mx-auto flex max-w-[1600px] gap-4 px-4 pb-6 pt-4 md:px-6">
        <SidebarNav />
        <main className="min-h-[calc(100vh-96px)] flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
