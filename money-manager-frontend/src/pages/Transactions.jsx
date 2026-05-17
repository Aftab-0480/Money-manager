import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import "./Transactions.css";

const transactions = [
  {
    id: 1,
    category: "Food",
    type: "expense",
    amount: 500,
    date: "2026-05-16",
  },
  {
    id: 2,
    category: "Salary",
    type: "income",
    amount: 25000,
    date: "2026-05-15",
  },
  {
    id: 3,
    category: "Travel",
    type: "expense",
    amount: 1200,
    date: "2026-05-14",
  },
  {
    id: 4,
    category: "Shopping",
    type: "expense",
    amount: 1800,
    date: "2026-05-13",
  },
];

export function Transactions() {
  return (
    <>
      <Navbar />

      <div className="transactions-page">
        <div className="transactions-header">
          <h1>Transactions</h1>
          <Link to="/add-transaction" className="add-transaction-btn">
            <button className="add-btn">+ Add Transaction</button>
          </Link>
        </div>

        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.category}</td>

                  <td
                    className={
                      transaction.type === "income"
                        ? "income-text"
                        : "expense-text"
                    }
                  >
                    {transaction.type}
                  </td>

                  <td>₹{transaction.amount}</td>

                  <td>{transaction.date}</td>

                  <td>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
