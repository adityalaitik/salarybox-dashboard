import AttendanceOverview from "@/components/AttendanceOverview";

export default function AttendancePage() {
  return (
    <main className="px-4 py-4 lg:px-8 lg:py-6">
      <h1 className="text-xl font-semibold mb-4">Attendance</h1>
      <AttendanceOverview />
    </main>
  );
}
