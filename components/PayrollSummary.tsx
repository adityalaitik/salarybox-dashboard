"use client";
import React, { useMemo, useState } from "react";

type EmployeePayroll = {
  id: string;
  name: string;
  code: string;
  role: string;
  basic: number;
  overtime: number;
  deductions: number;
  net: number;
  status: "PAID" | "PENDING";
};

const MOCK_EMPLOYEES: EmployeePayroll[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    code: "EMP-1023",
    role: "Sales Executive",
    basic: 25000,
    overtime: 1200,
    deductions: 800,
    net: 25400,
    status: "PAID",
  },
  {
    id: "2",
    name: "Priya Verma",
    code: "EMP-1041",
    role: "HR Manager",
    basic: 38000,
    overtime: 0,
    deductions: 1200,
    net: 36800,
    status: "PENDING",
  },
  // add more rows…
];

export default function PayrollPage() {
  const [search, setSearch] = useState("");

  const filteredEmployees = useMemo(
    () =>
      MOCK_EMPLOYEES.filter((emp) => {
        const q = search.toLowerCase();
        return (
          emp.name.toLowerCase().includes(q) ||
          emp.code.toLowerCase().includes(q)
        );
      }),
    [search]
  );

  // TODO: plug these into real logic
  const handleDownloadAll = () => {
    console.log("Download ALL PDFs");
  };
  const handleEmailAll = () => {
    console.log("Email ALL payslips");
  };
  const handleDownloadOne = (emp: EmployeePayroll) => {
    console.log("Download PDF for", emp);
  };
  const handleEmailOne = (emp: EmployeePayroll) => {
    console.log("Email payslip for", emp);
  };

  return (
    // outer wrapper assumes sidebar/header already present
    <div className="flex-1 bg-[#050816] text-slate-50 px-4 py-6 md:px-8 md:py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* PAGE TITLE */}
        <h1 className="text-xl md:text-2xl font-semibold mb-1">Payroll</h1>

        {/* PAYROLL SUMMARY CARD (matches your screenshot) */}
        <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 text-slate-900">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base md:text-lg font-semibold">
              Payroll Summary
            </h2>
            <button className="text-xs md:text-sm text-blue-600 hover:underline">
              Details
            </button>
          </div>

          <div className="bg-[#EEF3FF] rounded-xl px-4 py-3 flex items-center justify-between mb-4">
            <div>
              <div className="text-xs md:text-sm text-slate-500">
                Total Payroll (This Month)
              </div>
              <div className="text-2xl md:text-3xl font-semibold">
                $248,500
              </div>
            </div>
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#4F46E5] flex items-center justify-center">
              {/* wallet icon placeholder */}
              <span className="text-white text-xl">💳</span>
            </div>
          </div>

          <div className="flex items-start justify-between text-sm mb-4">
            <div>
              <div className="text-slate-500 text-xs md:text-sm">
                Pending Advances
              </div>
              <div className="font-medium">$12,400</div>
            </div>
            <div className="text-right">
              <div className="text-slate-500 text-xs md:text-sm">
                Overtime Pay
              </div>
              <div className="font-medium">$8,200</div>
            </div>
          </div>

          <button className="w-full bg-[#00B87C] hover:bg-[#00a26d] text-white font-semibold py-2.5 md:py-3 rounded-full text-sm md:text-base">
            Generate Payroll Report
          </button>
        </div>

        {/* CONTROLS: search + bulk actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-100">
              Employees
            </div>
            <div className="text-xs text-slate-400">
              Showing {filteredEmployees.length} of {MOCK_EMPLOYEES.length}{" "}
              employees
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-2 md:gap-3 md:items-center">
            <div className="relative w-full md:w-64">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                🔍
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or ID"
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-slate-900/40 border border-slate-700 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={handleDownloadAll}
              className="text-xs md:text-sm border border-slate-700 rounded-lg px-3 py-2 bg-slate-900/40 hover:bg-slate-800"
            >
              Download All (PDF)
            </button>
            <button
              onClick={handleEmailAll}
              className="text-xs md:text-sm border border-slate-700 rounded-lg px-3 py-2 bg-slate-900/40 hover:bg-slate-800"
            >
              Email All Payslips
            </button>
          </div>
        </div>

        {/* EMPLOYEE TABLE / CARDS */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-md overflow-hidden">
          {/* Desktop table */}
          <table className="hidden md:table w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="text-left px-4 py-3">Employee</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-right px-4 py-3">Basic</th>
                <th className="text-right px-4 py-3">Overtime</th>
                <th className="text-right px-4 py-3">Deductions</th>
                <th className="text-right px-4 py-3">Net</th>
                <th className="text-center px-4 py-3">Status</th>
                <th className="text-center px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="border-t border-slate-800">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-50">{emp.name}</div>
                    <div className="text-xs text-slate-400">{emp.code}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-200">{emp.role}</td>
                  <td className="px-4 py-3 text-right text-slate-200">
                    ${emp.basic.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-200">
                    ${emp.overtime.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-200">
                    ${emp.deductions.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-50">
                    ${emp.net.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-[11px] ${
                        emp.status === "PAID"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-amber-500/15 text-amber-400"
                      }`}
                    >
                      {emp.status === "PAID" ? "Paid" : "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center space-x-2">
                    <button
                      onClick={() => handleDownloadOne(emp)}
                      className="text-[11px] underline text-slate-200 hover:text-white"
                    >
                      PDF
                    </button>
                    <button
                      onClick={() => handleEmailOne(emp)}
                      className="text-[11px] underline text-slate-200 hover:text-white"
                    >
                      Email
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-6 text-center text-slate-400"
                  >
                    No employees match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-slate-800">
            {filteredEmployees.map((emp) => (
              <div key={emp.id} className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-medium text-sm text-slate-50">
                    {emp.name}
                  </div>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-[11px] ${
                      emp.status === "PAID"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {emp.status === "PAID" ? "Paid" : "Pending"}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-2">
                  {emp.code} · {emp.role}
                </div>
                <div className="flex justify-between text-xs mb-1 text-slate-200">
                  <span>Basic: ${emp.basic.toLocaleString()}</span>
                  <span>
                    OT: ${emp.overtime.toLocaleString()} · Ded: $
                    {emp.deductions.toLocaleString()}
                  </span>
                </div>
                <div className="text-xs mb-3 text-slate-200">
                  Net:{" "}
                  <span className="font-semibold">
                    ${emp.net.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownloadOne(emp)}
                    className="flex-1 border border-slate-700 rounded-lg py-1.5 text-xs bg-slate-900/40 text-slate-100"
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => handleEmailOne(emp)}
                    className="flex-1 border border-slate-700 rounded-lg py-1.5 text-xs bg-slate-900/40 text-slate-100"
                  >
                    Email
                  </button>
                </div>
              </div>
            ))}

            {filteredEmployees.length === 0 && (
              <div className="p-4 text-center text-slate-400 text-xs">
                No employees match your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
