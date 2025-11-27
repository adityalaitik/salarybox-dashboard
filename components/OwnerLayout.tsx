"use client";

import React, { useState, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: <span>🏠</span> },
  { label: "Attendance", href: "/attendance", icon: <span>🗓️</span> },
  { label: "Staff", href: "/staff", icon: <span>👥</span> },
  { label: "Shifts", href: "/shifts", icon: <span>⏱️</span> },
  { label: "Payroll", href: "/payroll", icon: <span>💲</span> },
  { label: "Reports", href: "/reports", icon: <span>📊</span> },
];

export default function OwnerLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="min-h-screen flex bg-[#050816] text-slate-50">
      {/* SIDEBAR */}
      <aside
        className={`flex flex-col bg-[#020617] border-r border-slate-900 transition-all duration-200 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Top logo + collapse button */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-900">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-indigo-600 flex items-center justify-center text-sm font-bold">
              T
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="text-sm font-semibold">TechCorp</div>
                <div className="text-[11px] text-slate-400">Owner Portal</div>
              </div>
            )}
          </div>

          {/* collapse / expand button */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="ml-2 h-8 w-8 flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-xs"
          >
            {collapsed ? "»" : "«"}
          </button>
        </div>

        {/* NAV ITEMS */}
        <nav className="flex-1 mt-2 space-y-1 px-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname?.startsWith(item.href));

            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800/80"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* bottom avatar */}
        <div className="px-3 py-4 border-t border-slate-900 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs">
            N
          </div>
          {!collapsed && (
            <div className="text-[11px] leading-tight">
              <div className="font-medium">John Doe</div>
              <div className="text-slate-400">Owner</div>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* top bar */}
        <header className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-slate-900 bg-[#020617]">
          <div className="text-sm md:text-base font-medium">
            Dashboard
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <span className="hidden md:inline">Welcome back, John</span>
            <button className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center">
              🔔
            </button>
          </div>
        </header>

        {/* page content (your dashboard/payroll/etc) */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
