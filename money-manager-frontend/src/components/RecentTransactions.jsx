import "./RecentTransactions.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

export function RecentTransactions() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await axios.get(
          "http://localhost:3000/transaction",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // latest 5 transactions
        setTransactions(response.data.slice(0, 5));

      } catch (error) {
        console.log(error);
      }
    }

    if (token) {
      fetchTransactions();
    }
  }, [token]);

  return (
    <div className="recent-container">
      <h2 className="recent-title">Recent Transactions</h2>

      {transactions.map((transaction) => (
        <div
          className="transaction-item"
          key={transaction._id}
        >
          <span className="transaction-category">
            {transaction.category}
          </span>

          <span
            className={
              transaction.type === "income"
                ? "transaction-income"
                : "transaction-expense"
            }
          >
            {transaction.type === "income" ? "+" : "-"} ₹
            {transaction.amount}
          </span>
        </div>
      ))}

      <button 
        className="view-all-btn"
        onClick={() => navigate("/transactions")}
      >
        View All →
      </button>
    </div>
  );
}