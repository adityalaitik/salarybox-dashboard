import { FC } from "react";
import { Users, UserCheck, UserX, Clock3 } from "lucide-react";

const stats = [
  {
    label: "Total Staff",
    value: "124",
    change: "+5%",
    icon: Users,
    badgeColor: "bg-emerald-100 text-emerald-600",
  },
  {
    label: "Present Today",
    value: "118",
    change: "98%",
    icon: UserCheck,
    badgeColor: "bg-emerald-100 text-emerald-600",
  },
  {
    label: "Absent Today",
    value: "3",
    change: "2%",
    icon: UserX,
    badgeColor: "bg-rose-100 text-rose-600",
  },
  {
    label: "Late Today",
    value: "3",
    change: "3%",
    icon: Clock3,
    badgeColor: "bg-amber-100 text-amber-600",
  },
];

const StatCards: FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="bg-white rounded-2xl border border-slate-200 px-4 py-4 flex items-center justify-between shadow-sm"
          >
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Icon className="h-4 w-4 text-slate-500" />
                <span className="text-xs text-slate-500">{item.label}</span>
              </div>
              <div className="text-2xl font-semibold">{item.value}</div>
            </div>
            <div
              className={`text-xs font-medium px-2 py-1 rounded-full ${item.badgeColor}`}
            >
              {item.change}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
