import { FC } from "react";

const shifts = [
  { name: "Morning Shift", time: "9:00 AM - 6:00 PM", staff: 85 },
  { name: "Evening Shift", time: "2:00 PM - 10:00 PM", staff: 32 },
  { name: "Night Shift", time: "10:00 PM - 6:00 AM", staff: 7 },
];

const UpcomingShifts: FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold">Upcoming Shifts</h2>
        <button className="text-xs text-indigo-600 font-medium">
          Manage
        </button>
      </div>

      <div className="space-y-2">
        {shifts.map((shift) => (
          <div
            key={shift.name}
            className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3"
          >
            <div>
              <div className="text-xs font-medium text-slate-700">
                {shift.name}
              </div>
              <div className="text-[11px] text-slate-500">{shift.time}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{shift.staff}</div>
              <div className="text-[11px] text-slate-500">Staff assigned</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingShifts;
