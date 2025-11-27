"use client";

import React, { Fragment, useState } from "react";

type Staff = {
  id: string;
  name: string;
  code: string;
  role: string;
  phone: string;
  salary: number;
  status: "Active" | "Inactive";
};

const STAFF_DATA: Staff[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    code: "EMP-1023",
    role: "Sales Executive",
    phone: "9876543210",
    salary: 25000,
    status: "Active",
  },
  {
    id: "2",
    name: "Priya Verma",
    code: "EMP-1041",
    role: "HR Manager",
    phone: "9123456780",
    salary: 38000,
    status: "Active",
  },
  {
    id: "3",
    name: "Amit Patel",
    code: "EMP-1088",
    role: "Technician",
    phone: "9988776655",
    salary: 22000,
    status: "Inactive",
  },
];

export default function StaffPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="flex-1 bg-[#050816] text-slate-50 px-4 py-6 md:px-8 md:py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold">Staff</h1>
          <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm font-medium">
            + Add Staff
          </button>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-md">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="text-left px-4 py-3">Employee</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-right px-4 py-3">Salary</th>
                <th className="text-center px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {STAFF_DATA.map((staff) => {
                const isOpen = expandedId === staff.id;

                return (
                  // ✅ KEY IS ON Fragment — this fixes your warning
                  <Fragment key={staff.id}>
                    <tr
                      onClick={() => toggleRow(staff.id)}
                      className="border-b border-slate-800 hover:bg-slate-800/60 cursor-pointer"
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-50">
                          {staff.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          {staff.code}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-200">
                        {staff.role}
                      </td>
                      <td className="px-4 py-3 text-slate-200">
                        {staff.phone}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-200">
                        ₹{staff.salary.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`px-2 py-1 rounded-full text-[11px] ${
                            staff.status === "Active"
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-slate-500/15 text-slate-300"
                          }`}
                        >
                          {staff.status}
                        </span>
                      </td>
                    </tr>

                    {isOpen && (
                      <tr className="bg-slate-900">
                        <td colSpan={5} className="px-4 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-300">
                            <div>
                              <span className="text-slate-500">Employee ID</span>
                              <p>{staff.code}</p>
                            </div>
                            <div>
                              <span className="text-slate-500">Monthly Salary</span>
                              <p>₹{staff.salary.toLocaleString()}</p>
                            </div>
                            <div>
                              <span className="text-slate-500">Mobile</span>
                              <p>{staff.phone}</p>
                            </div>
                            <div>
                              <span className="text-slate-500">Current Status</span>
                              <p>{staff.status}</p>
                            </div>
                          </div>

                          <div className="mt-4 flex gap-2">
                            <button className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800">
                              View Attendance
                            </button>
                            <button className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800">
                              Edit Profile
                            </button>
                            <button className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800">
                              Payroll History
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
