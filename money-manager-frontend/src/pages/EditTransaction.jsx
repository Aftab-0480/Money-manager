import { Navbar } from "../components/Navbar";
import "./EditTransaction.css";

export function EditTransaction() {
  return (
    <>
      <Navbar />

      <div className="edit-transaction-page">
        <div className="edit-form-container">
          <h1>Edit Transaction</h1>

          <form className="edit-transaction-form">
            <label>Transaction Type</label>
            <select defaultValue="expense">
              <option value="income">income</option>
              <option value="expense">expense</option>
            </select>

            <label>Amount</label>
            <input
              type="number"
              defaultValue="1500"
            />

            <label>Category</label>
            <input
              type="text"
              defaultValue="Travel"
            />

            <label>Note</label>
            <textarea defaultValue="Train ticket booking"></textarea>

            <label>Date</label>
            <input
              type="date"
              defaultValue="2026-05-16"
            />

            <button type="submit">
              Update Transaction
            </button>
          </form>
        </div>
      </div>
    </>
  );
}