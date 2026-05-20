import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import {useAuth} from "../context/AuthContext";


import { Navbar } from "../components/Navbar";
import "./AddTransaction.css";

export function AddTransaction() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();
  const {token} = useAuth();

  const handleAddTransaction = async (e) => {
    e.preventDefault();

    try{
      const transactionData = await axios.post(
        "http://localhost:3000/transaction",
        {
          type,
          amount, 
          category,
          note,
          date
        },
        {
          headers: {
            Authorization: `Bearer ${token}` // we need to send the token in the header for authentication, so that backend can verify the user and allow them to add transaction
          }
        }
      )
      console.log("Transaction Data:", transactionData.data);

      navigate("/transactions"); // Navigate to dashboard after adding transaction

    }catch(error){
      console.log(error);
    }
  }

  return (
    <>
      <Navbar />

      <div className="add-transaction-page">
        <div className="form-container">
          <h1>Add Transaction</h1>

          <form 
            className="transaction-form"
            onSubmit={handleAddTransaction}
          >
            <label>Transaction Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>income</option>
              <option>expense</option>
            </select>

            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label>Category</label>
            <input
              type="text"
              placeholder="Food / Salary / Travel"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <label>Note</label>
            <textarea
              placeholder="Optional note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>

            <label>Date</label>
            <input type="date"
             value={date}
             onChange={(e) => setDate(e.target.value)}
            />

            <button type="submit">
              Add Transaction
            </button>
          </form>
        </div>
      </div>
    </>
  );
}