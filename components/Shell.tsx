"use client";

import React, { useState, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle"; 

const navItems = [
  { label: "Dashboard", href: "/", icon: "🏠" },
  { label: "Attendance", href: "/attendance", icon: "🗓️" },
  { label: "Staff", href: "/staff", icon: "👥" },
  { label: "Shifts", href: "/shifts", icon: "⏱️" },
  { label: "Payroll", href: "/payroll", icon: "💲" },
  { label: "Reports", href: "/reports", icon: "📊" },
];

export default function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex min-h-screen bg-transparent text-inherit">
      {/* SIDEBAR */}
      <aside
        className={`flex flex-col bg-[#020617] border-r border-slate-900 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-900">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold">
              T
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="text-sm font-semibold">TechCorp</div>
                <div className="text-[11px] text-slate-400">Owner Portal</div>
              </div>
            )}
          </div>

          {/* Collapse button */}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="h-8 w-8 flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800"
          >
            {collapsed ? "»" : "«"}
          </button>
        </div>

        {/* MENU */}
        <nav className="flex-1 px-2 py-3 space-y-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              pathname?.startsWith(item.href + "/");

            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-slate-900 px-3 py-4 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center">
            N
          </div>
          {!collapsed && (
            <div className="text-[11px]">
              <div className="font-medium">John Doe</div>
              <div className="text-slate-400">Owner</div>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="h-14 border-b border-slate-900 bg-[#020617] flex items-center justify-between px-4 md:px-6">
          <div className="font-medium text-sm">
            Welcome back, John
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle /> {/* 👈 theme toggle button */}
            <button className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center">
              🔔
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
