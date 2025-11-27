"use client";

import React from "react";

const ATTENDANCE_LAST_7_DAYS = [
  { label: "Mon", value: 92 },
  { label: "Tue", value: 88 },
  { label: "Wed", value: 95 },
  { label: "Thu", value: 90 },
  { label: "Fri", value: 93 },
  { label: "Sat", value: 80 },
  { label: "Sun", value: 0 },
];

const PAYROLL_LAST_6_MONTHS = [
  { label: "Jun", value: 210000 },
  { label: "Jul", value: 224000 },
  { label: "Aug", value: 230000 },
  { label: "Sep", value: 238500 },
  { label: "Oct", value: 242000 },
  { label: "Nov", value: 248500 },
];

const KEY_REPORTS = [
  {
    id: 1,
    name: "Monthly Attendance Summary",
    description: "Present / absent / late breakdown per employee.",
    format: "CSV, PDF",
  },
  {
    id: 2,
    name: "Payroll Summary",
    description: "Net salary, deductions and advances per employee.",
    format: "CSV, PDF",
  },
  {
    id: 3,
    name: "Overtime Report",
    description: "Overtime hours and payouts by employee.",
    format: "CSV",
  },
  {
    id: 4,
    name: "Advance / Loan Ledger",
    description: "Outstanding and recovered advances.",
    format: "CSV, PDF",
  },
];

export default function ReportsPage() {
  return (
    <div className="flex-1 bg-[#050816] text-slate-50 px-4 py-6 md:px-8 md:py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">Reports</h1>
            <p className="text-xs md:text-sm text-slate-400">
              Insights on attendance, payroll and overtime.
            </p>
          </div>
          <div className="flex gap-2">
            <select className="bg-slate-900/60 border border-slate-700 text-xs md:text-sm rounded-lg px-3 py-2 focus:outline-none">
              <option>November 2025</option>
              <option>October 2025</option>
              <option>September 2025</option>
            </select>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-xs md:text-sm font-medium px-3 md:px-4 py-2 rounded-lg">
              Export All
            </button>
          </div>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <OverviewCard label="Average Attendance" value="91%" sub="This month" />
          <OverviewCard label="Total Staff" value="54" sub="Active employees" />
          <OverviewCard label="Payroll (This Month)" value="$248,500" sub="Net payout" />
          <OverviewCard label="Overtime Hours" value="126h" sub="This month" />
        </div>

        {/* Charts area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Attendance chart */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md p-4 md:p-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold">Attendance – Last 7 Days</h2>
              <span className="text-[11px] text-slate-400">Percent present</span>
            </div>
            <div className="h-40 flex items-end gap-2 mt-4">
              {ATTENDANCE_LAST_7_DAYS.map((d) => (
                <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-slate-800 rounded-full overflow-hidden h-28 flex items-end">
                    <div
                      className="w-full rounded-full bg-emerald-500"
                      style={{ height: `${d.value}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-slate-400">{d.label}</span>
                  <span className="text-[11px] text-slate-300">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payroll chart */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md p-4 md:p-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold">Payroll – Last 6 Months</h2>
              <span className="text-[11px] text-slate-400">Net payout trend</span>
            </div>
            <div className="h-40 mt-4 flex flex-col justify-between">
              <div className="flex-1 flex items-end gap-2">
                {PAYROLL_LAST_6_MONTHS.map((d) => {
                  const max = Math.max(...PAYROLL_LAST_6_MONTHS.map((x) => x.value));
                  const height = (d.value / max) * 100;
                  return (
                    <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full bg-slate-800 rounded-full overflow-hidden h-28 flex items-end">
                        <div
                          className="w-full rounded-full bg-indigo-500"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-400">{d.label}</span>
                      <span className="text-[11px] text-slate-300">
                        ${(d.value / 1000).toFixed(1)}k
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Key reports table */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
            <h2 className="text-sm font-semibold">Downloadable Reports</h2>
            <span className="text-[11px] text-slate-400">
              Choose a report type and export.
            </span>
          </div>

          <table className="hidden md:table w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="text-left px-4 py-3">Report</th>
                <th className="text-left px-4 py-3">Description</th>
                <th className="text-left px-4 py-3">Formats</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {KEY_REPORTS.map((r) => (
                <tr key={r.id} className="border-t border-slate-800">
                  <td className="px-4 py-3 text-slate-50 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-slate-200">{r.description}</td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{r.format}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button className="text-[11px] border border-slate-700 rounded-lg px-3 py-1 bg-slate-900/40 hover:bg-slate-800">
                      Download CSV
                    </button>
                    <button className="text-[11px] border border-slate-700 rounded-lg px-3 py-1 bg-slate-900/40 hover:bg-slate-800">
                      Download PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile list */}
          <div className="md:hidden divide-y divide-slate-800">
            {KEY_REPORTS.map((r) => (
              <div key={r.id} className="p-4">
                <div className="font-medium text-sm text-slate-50 mb-1">
                  {r.name}
                </div>
                <div className="text-xs text-slate-300 mb-1">{r.description}</div>
                <div className="text-[11px] text-slate-400 mb-3">
                  Formats: {r.format}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 border border-slate-700 rounded-lg py-1.5 text-[11px] bg-slate-900/40">
                    CSV
                  </button>
                  <button className="flex-1 border border-slate-700 rounded-lg py-1.5 text-[11px] bg-slate-900/40">
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3">
      <div className="text-[11px] md:text-xs text-slate-400 mb-1">{label}</div>
      <div className="text-base md:text-lg font-semibold text-slate-50">
        {value}
      </div>
      {sub && (
        <div className="text-[10px] md:text-[11px] text-slate-500 mt-1">
          {sub}
        </div>
      )}
    </div>
  );
}
