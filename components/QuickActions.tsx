import { FC } from "react";
import { UserPlus, DollarSign, CalendarRange } from "lucide-react";

const QuickActions: FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm h-full flex flex-col">
      <h2 className="text-sm font-semibold mb-3">Quick Actions</h2>
      <div className="space-y-3 text-sm font-medium">
        <button className="w-full rounded-xl py-2.5 px-3 bg-indigo-600 text-white flex items-center justify-center">
          <UserPlus className="h-4 w-4 mr-2" />
          Add Staff
        </button>
        <button className="w-full rounded-xl py-2.5 px-3 bg-emerald-500 text-white flex items-center justify-center">
          <DollarSign className="h-4 w-4 mr-2" />
          Run Payroll
        </button>
        <button className="w-full rounded-xl py-2.5 px-3 bg-amber-400 text-white flex items-center justify-center">
          <CalendarRange className="h-4 w-4 mr-2" />
          Mark Holiday
        </button>
      </div>
    </div>
  );
};

export default QuickActions;
