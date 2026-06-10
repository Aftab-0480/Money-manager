import { useNavigate } from "react-router";
import { PlusCircle, Inbox } from "lucide-react";

export function Empty() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-[60vh] px-4">
      <div className="card p-10 text-center max-w-md w-full">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-5">
          <Inbox size={30} className="text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          No Transactions Yet
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
          Start tracking your income and expenses by adding your first transaction.
        </p>
        <button
          className="btn-primary flex items-center gap-2 mx-auto"
          onClick={() => navigate("/add-transaction")}
        >
          <PlusCircle size={16} />
          Add Transaction
        </button>
      </div>
    </div>
  );
}
