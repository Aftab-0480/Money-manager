import "./QuickButtons.css";
import { useNavigate } from "react-router";

export function QuickButtons() {
  const navigate = useNavigate();

  const handleAddIncome = () => {
    navigate("/add-transaction", {
      state: { type: "income" },
    });
  };

  const handleAddExpense = () => {
    navigate("/add-transaction", {
      state: { type: "expense" },
    });
  };

  const handleViewReports = () => {
    navigate("/view-reports");
  };

  return (
    <div className="quick-buttons">
      <button className="quick-btn" onClick={handleAddIncome}>
        Add Income
      </button>
      <button className="quick-btn" onClick={handleAddExpense}>
        Add Expense
      </button>
      <button className="quick-btn" onClick={handleViewReports}>
        View Reports
      </button>
    </div>
  );
}
