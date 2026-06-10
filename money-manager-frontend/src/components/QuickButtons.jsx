import { useNavigate } from "react-router";
import { TrendingUp, TrendingDown } from "lucide-react";

export function QuickButtons() {
  const navigate = useNavigate();

  return (
    <div className="flex gap-3 justify-center flex-wrap px-4 py-6">
      <button
        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer"
        onClick={() => navigate("/add-transaction", { state: { type: "income" } })}
      >
        <TrendingUp size={16} />
        Add Income
      </button>
      <button
        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer"
        onClick={() => navigate("/add-transaction", { state: { type: "expense" } })}
      >
        <TrendingDown size={16} />
        Add Expense
      </button>
    </div>
  );
}
