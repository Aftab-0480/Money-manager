import "./RecentTransactions.css";

const transactions = [
  { id: 1, category: "Food", amount: 500, type: "expense" },
  { id: 2, category: "Salary", amount: 20000, type: "income" },
  { id: 3, category: "Travel", amount: 1200, type: "expense" },
  { id: 4, category: "Shopping", amount: 800, type: "expense" }
];

export function RecentTransactions() {
  return (
    <div className="recent-container">
      <h2 className="recent-title">Recent Transactions</h2>

      {transactions.map((transaction) => (
        <div className="transaction-item" key={transaction.id}>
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

      <button className="view-all-btn">
        View All →
      </button>
    </div>
  );
}