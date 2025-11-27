"use client";

import { useState } from "react";

type Shift = {
  id: string;
  name: string;
  type: "Regular" | "Weekend" | "Night";
  start: string;
  end: string;
  staffCount: number;
  status: "Active" | "Inactive";
};

const MOCK_SHIFTS: Shift[] = [
  {
    id: "1",
    name: "Morning Shift",
    type: "Regular",
    start: "09:00",
    end: "18:00",
    staffCount: 18,
    status: "Active",
  },
  {
    id: "2",
    name: "Evening Shift",
    type: "Regular",
    start: "14:00",
    end: "22:00",
    staffCount: 9,
    status: "Active",
  },
  {
    id: "3",
    name: "Night Shift",
    type: "Night",
    start: "22:00",
    end: "06:00",
    staffCount: 5,
    status: "Inactive",
  },
];

export default function ShiftsPage() {
  const [selectedShiftId, setSelectedShiftId] = useState<string>("1");
  const selectedShift =
    MOCK_SHIFTS.find((s) => s.id === selectedShiftId) ?? MOCK_SHIFTS[0];

  return (
    <div className="flex-1 bg-[#050816] text-slate-50 px-4 py-6 md:px-8 md:py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">Shifts</h1>
            <p className="text-xs md:text-sm text-slate-400">
              Manage shift timings and staff allocation.
            </p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-xs md:text-sm font-medium px-3 md:px-4 py-2 rounded-lg">
            + Create New Shift
          </button>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <OverviewCard
            label="Total Shifts Today"
            value={MOCK_SHIFTS.length.toString()}
          />
          <OverviewCard label="Staff Scheduled" value="32" />
          <OverviewCard label="Vacant Slots" value="4" />
          <OverviewCard label="Night Shifts" value="1" />
        </div>

        {/* Main content: table + details */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.7fr,1.1fr] gap-4">
          {/* Shifts table */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <h2 className="text-sm font-semibold">Shift List</h2>
              <span className="text-[11px] text-slate-400">
                Click a row to see details
              </span>
            </div>
            <table className="hidden md:table w-full text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="text-left px-4 py-3">Shift</th>
                  <th className="text-left px-4 py-3">Type</th>
                  <th className="text-left px-4 py-3">Time</th>
                  <th className="text-right px-4 py-3">Staff</th>
                  <th className="text-center px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_SHIFTS.map((shift) => (
                  <tr
                    key={shift.id}
                    onClick={() => setSelectedShiftId(shift.id)}
                    className={`border-t border-slate-800 cursor-pointer hover:bg-slate-900 ${
                      selectedShiftId === shift.id ? "bg-slate-900" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-50">
                        {shift.name}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-200">
                      {shift.type}
                    </td>
                    <td className="px-4 py-3 text-slate-200">
                      {shift.start} – {shift.end}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-200">
                      {shift.staffCount}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-[11px] ${
                          shift.status === "Active"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-slate-500/15 text-slate-300"
                        }`}
                      >
                        {shift.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile list */}
            <div className="md:hidden divide-y divide-slate-800">
              {MOCK_SHIFTS.map((shift) => (
                <button
                  key={shift.id}
                  onClick={() => setSelectedShiftId(shift.id)}
                  className={`w-full text-left p-4 bg-transparent ${
                    selectedShiftId === shift.id ? "bg-slate-900" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-medium text-sm text-slate-50">
                      {shift.name}
                    </div>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] ${
                        shift.status === "Active"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-slate-500/15 text-slate-300"
                      }`}
                    >
                      {shift.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mb-1">
                    {shift.type} · {shift.start} – {shift.end}
                  </div>
                  <div className="text-xs text-slate-300">
                    Staff assigned: {shift.staffCount}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected shift details / today’s roster */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md p-4 md:p-5">
            <h2 className="text-sm font-semibold mb-1">
              {selectedShift.name} – Details
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Quick view of today&apos;s roster for this shift.
            </p>

            <div className="space-y-2 text-xs md:text-sm text-slate-200 mb-4">
              <div className="flex items-center justify-between">
                <span>Type</span>
                <span>{selectedShift.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Time</span>
                <span>
                  {selectedShift.start} – {selectedShift.end}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Staff Assigned</span>
                <span>{selectedShift.staffCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span>{selectedShift.status}</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Today&apos;s presence (sample data)
                </span>
                <span className="text-xs text-slate-300">
                  14 Present · 3 Absent
                </span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-xs md:text-sm font-medium px-3 py-2 rounded-lg">
                View Attendance for this Shift
              </button>
              <button className="w-full border border-slate-700 bg-slate-900/40 text-xs md:text-sm px-3 py-2 rounded-lg">
                Edit Shift & Assign Staff
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3">
      <div className="text-[11px] md:text-xs text-slate-400 mb-1">{label}</div>
      <div className="text-base md:text-lg font-semibold text-slate-50">
        {value}
      </div>
    </div>
  );
}
