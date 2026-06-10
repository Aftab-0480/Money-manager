import axios from "../../api";
import { useEffect, useState } from "react";
import { ExpenseChart } from "../components/ExpenseChart";
import { Navbar } from "../components/Navbar";
import { QuickButtons } from "../components/QuickButtons";
import { RecentTransactions } from "../components/RecentTransactions";
import { SummaryCard } from "../components/SummaryCard";
import { Empty } from "../components/Empty";
import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const { user, token } = useAuth();
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [hasTransactions, setHasTransactions] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get("/transaction/summary", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTotalIncome(response.data.totalIncome);
        setTotalExpense(response.data.totalExpense);
        setBalance(response.data.balance);
        setHasTransactions(
          !(response.data.totalIncome === 0 && response.data.totalExpense === 0)
        );
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    if (token) fetchSummary();
  }, [token]);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex flex-col justify-center items-center h-[70vh] gap-5 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
          <div className="w-12 h-12 border-4 border-gray-200 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin" />
          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Securing your financial dashboard...</h2>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Waking up the server. This may take up to a minute on first load.</p>
          </div>
        </div>
      </>
    );
  }

  if (!hasTransactions) {
    return (
      <>
        <Navbar />
        <div className="px-6 pt-8 pb-2 bg-gray-50 dark:bg-gray-950 min-h-[calc(100vh-4rem)] transition-colors duration-300">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Hey, {user?.name} 👋</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-950">
          <Empty />
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Hey, {user?.name} 👋</p>
        </div>

        {/* Summary cards */}
        <div className="flex flex-wrap gap-5 mb-8">
          <SummaryCard title="Current Balance" amount={balance} icon="💰" color="#2563eb" />
          <SummaryCard title="Total Income" amount={totalIncome} icon="📈" color="#16a34a" />
          <SummaryCard title="Total Expense" amount={totalExpense} icon="📉" color="#dc2626" />
        </div>

        {/* Chart + Recent */}
        <div className="flex flex-wrap gap-5 mb-4">
          <ExpenseChart />
          <RecentTransactions />
        </div>

        <QuickButtons />
      </div>
    </div>
  );
}
