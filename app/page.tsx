import RecentActivity from "@/components/RecentActivity";
import UpcomingShifts from "@/components/UpcomingShifts";
import PayrollSummary from "@/components/PayrollSummary";
import StatCards from "@/components/StatCards";
import AttendanceOverview from "@/components/AttendanceOverview";
import QuickActions from "@/components/QuickActions";

export default function Home() {
  return (
    <>
      <RecentActivity />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="xl:col-span-2">
          <UpcomingShifts />
        </div>
        <div>
          <PayrollSummary />
        </div>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <AttendanceOverview />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </>
  );
}
