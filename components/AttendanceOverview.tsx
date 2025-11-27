"use client";

import { FC } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", present: 118, absent: 3 },
  { name: "Tue", present: 115, absent: 4 },
  { name: "Wed", present: 116, absent: 2 },
  { name: "Thu", present: 119, absent: 1 },
  { name: "Fri", present: 117, absent: 3 },
  { name: "Sat", present: 90, absent: 10 },
  { name: "Sun", present: 0, absent: 0 },
];

const AttendanceOverview: FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm h-full">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-sm font-semibold">Attendance Overview</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Last 7 days attendance trends
          </p>
        </div>
        <button className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200">
          Week
        </button>
      </div>

      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#64748b" }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#64748b" }}
            />
            <Tooltip
              cursor={{ fill: "rgba(148,163,184,0.15)" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                fontSize: 12,
              }}
            />
            <Bar dataKey="present" stackId="a" fill="#22c55e" radius={[6, 6, 0, 0]} />
            <Bar dataKey="absent" stackId="a" fill="#ef4444" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendanceOverview;
