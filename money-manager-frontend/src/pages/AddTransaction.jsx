import { Navbar } from "../components/Navbar";
import "./AddTransaction.css";

export function AddTransaction() {
  return (
    <>
      <Navbar />

      <div className="add-transaction-page">
        <div className="form-container">
          <h1>Add Transaction</h1>

          <form className="transaction-form">
            <label>Transaction Type</label>
            <select>
              <option>income</option>
              <option>expense</option>
            </select>

            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
            />

            <label>Category</label>
            <input
              type="text"
              placeholder="Food / Salary / Travel"
            />

            <label>Note</label>
            <textarea
              placeholder="Optional note"
            ></textarea>

            <label>Date</label>
            <input type="date" />

            <button type="submit">
              Add Transaction
            </button>
          </form>
        </div>
      </div>
    </>
  );
}