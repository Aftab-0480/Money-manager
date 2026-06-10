import axios from "../../api";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";

export function RecentTransactions() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await axios.get("/transaction", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(response.data.slice(0, 5));
      } catch (error) {
        console.log(error);
      }
    }
    if (token) fetchTransactions();
  }, [token]);

  return (
    <div className="card p-6 w-full max-w-sm min-h-[360px] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-5">
        Recent Transactions
      </h2>

      <div className="flex-1 space-y-0">
        {transactions.length === 0 ? (
          <p className="text-gray-400 dark:text-gray-500 text-sm text-center py-8">No transactions yet.</p>
        ) : (
          transactions.map((t) => (
            <div
              key={t._id}
              className="flex justify-between items-center py-3.5 border-b border-gray-100 dark:border-gray-800 last:border-0"
            >
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {t.category}
              </span>
              <span className={`text-sm font-semibold ${
                t.type === "income"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}>
                {t.type === "income" ? "+" : "-"}₹{t.amount}
              </span>
            </div>
          ))
        )}
      </div>

      <button
        className="btn-primary flex items-center justify-center gap-2 mt-4"
        onClick={() => navigate("/transactions")}
      >
        View All
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
