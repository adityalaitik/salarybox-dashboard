import { FC } from "react";

const activities = [
  {
    name: "Sarah Johnson",
    action: "clocked in",
    time: "Today at 9:03 AM",
    status: "On Time",
    statusColor: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Michael Chen",
    action: "clocked in",
    time: "Today at 9:15 AM",
    status: "Late",
    statusColor: "bg-amber-50 text-amber-600",
  },
  {
    name: "David Martinez",
    action: "requested advance",
    time: "Today at 8:45 AM",
    status: "Pending",
    statusColor: "bg-indigo-50 text-indigo-600",
  },
  {
    name: "Emily Wilson",
    action: "clocked out",
    time: "Yesterday at 6:05 PM",
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-600",
  },
];

const RecentActivity: FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold">Recent Activity</h2>
        <button className="text-xs text-indigo-600 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src={`https://i.pravatar.cc/40?img=${idx + 10}`}
                alt={item.name}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div className="ml-3">
                <div className="text-sm font-medium">
                  {item.name}{" "}
                  <span className="font-normal text-slate-600">
                    {item.action}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">{item.time}</div>
              </div>
            </div>
            <span
              className={`text-[10px] px-2 py-1 rounded-full font-medium ${item.statusColor}`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
