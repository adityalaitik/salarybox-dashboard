import PayrollSummary from "@/components/PayrollSummary";

export default function PayrollPage() {
  return (
    <main className="px-4 py-4 lg:px-8 lg:py-6">
      <h1 className="text-xl font-semibold mb-4">Payroll</h1>
      <PayrollSummary />
    </main>
  );
}
