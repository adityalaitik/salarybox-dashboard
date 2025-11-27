"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarCheck,
  Users,
  Clock,
  DollarSign,
  BarChart,
} from "lucide-react";

interface SidebarProps {
  open: boolean;
}

const navItems = [
  { label: "Dashboard", icon: Home, href: "/" },
  { label: "Attendance", icon: CalendarCheck, href: "/attendance" },
  { label: "Staff", icon: Users, href: "/staff" },
  { label: "Shifts", icon: Clock, href: "/shifts" },
  { label: "Payroll", icon: DollarSign, href: "/payroll" },
  { label: "Reports", icon: BarChart, href: "/reports" },
];

export default function Sidebar({ open }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`bg-slate-900 text-white transition-all duration-300
        ${open ? "w-64" : "w-20"} min-h-screen flex flex-col`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-slate-800">
        <div className="h-10 w-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">
          T
        </div>
        {open && (
          <div className="ml-3">
            <p className="text-sm font-semibold">TechCorp</p>
            <p className="text-xs text-slate-400">Owner Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition
                ${active ? "bg-indigo-600" : "hover:bg-slate-800"}`}
            >
              <Icon className="h-5 w-5" />
              {open && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="border-t border-slate-800 p-4 flex items-center gap-3">
        <div className="h-9 w-9 bg-slate-700 rounded-full flex items-center justify-center">
          N
        </div>
        {open && (
          <div>
            <p className="text-sm">John Smith</p>
            <p className="text-xs text-slate-400">Owner</p>
          </div>
        )}
      </div>
    </aside>
  );
}
