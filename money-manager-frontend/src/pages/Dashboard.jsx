import { ExpenseChart } from "../components/ExpenseChart";
import { Navbar } from "../components/Navbar";
import { QuickButtons } from "../components/QuickButtons";
import { RecentTransactions } from "../components/RecentTransactions";
import { SummaryCard } from "../components/SummaryCard";
import './Dashboard.css';
export function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="summary-container">
        <SummaryCard
          title="Current Balance"
          amount="{summary.balance}"
          icon="💰"
          color="#2563eb"
        />

        <SummaryCard
          title="Total Income"
          amount="{summary.totalIncome}"
          icon="📈"
          color="#16a34a"
        />

        <SummaryCard
          title="Total Expense"
          amount="{summary.totalExpense}"
          icon="📉"
          color="#dc2626"
        />
      </div>

      <div className="Chart-RecentTransaction">
        <ExpenseChart />
        <RecentTransactions />
      </div>
      <QuickButtons />
      <h1>Dashboard</h1>
    </>
  );
}
