import { useNavigate } from "react-router";
import "./Empty.css";

export function Empty() {
  const navigate = useNavigate();

  return (
    <div className="empty-container">
      <div className="empty-card">
        <h1>No Transactions Yet</h1>
        <p>
          Start tracking your income and expenses by adding your first transaction.
        </p>

        <button
          className="empty-btn"
          onClick={() => navigate("/transactions")}
        >
          Add Transaction
        </button>
      </div>
    </div>
  );
}