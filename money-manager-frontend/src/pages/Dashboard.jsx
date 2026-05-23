import axios from "../../api";
import { useEffect, useState } from "react";
import { ExpenseChart } from "../components/ExpenseChart";
import { Navbar } from "../components/Navbar";
import { QuickButtons } from "../components/QuickButtons";
import { RecentTransactions } from "../components/RecentTransactions";
import { SummaryCard } from "../components/SummaryCard";
import { Empty } from "../components/Empty";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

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
        const response = await axios.get(
          "/transaction/summary",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTotalIncome(response.data.totalIncome);
        setTotalExpense(response.data.totalExpense);
        setBalance(response.data.balance);

        //check if user has any transactions
        if (
          response.data.totalIncome === 0 &&
          response.data.totalExpense === 0
        ) {
          setHasTransactions(false);
        } else {
          setHasTransactions(true);
        }

      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchSummary();
    }
  }, [token]);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <h2>Securing your financial dashboard...</h2>
          <p>Waking up the server. This may take up to a minute on the first load.</p>
        </div>
      </>
    );
  }

  //show empty page for new users
  if (!hasTransactions) {
    return (
      <>
        <Navbar />

        <div className="dashboard-greeting">
          <h1>Dashboard</h1>
          <p>Hey, {user?.name} 👋</p>
        </div>

        <Empty />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="dashboard-greeting">
        <h1>Dashboard</h1>
        <p>Hey, {user?.name} 👋</p>
      </div>

      <div className="summary-container">
        <SummaryCard
          title="Current Balance"
          amount={balance}
          icon="💰"
          color="#2563eb"
        />

        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          icon="📈"
          color="#16a34a"
        />

        <SummaryCard
          title="Total Expense"
          amount={totalExpense}
          icon="📉"
          color="#dc2626"
        />
      </div>

      <div className="Chart-RecentTransaction">
        <ExpenseChart />
        <RecentTransactions />
      </div>

      <QuickButtons />
    </>
  );
}