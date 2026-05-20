import { useState, useEffect } from "react"; // CHANGED
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom"; // CHANGED
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/Navbar";
import "./EditTransaction.css";

export function EditTransaction() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");

  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  //fetch existing transaction data when component loads
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/transaction/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // fill form with old transaction data
        setType(response.data.type);
        setAmount(response.data.amount);
        setCategory(response.data.category);
        setNote(response.data.note);
        setDate(response.data.date);

      } catch (error) {
        console.log(error);
      }
    };

    fetchTransaction();
  }, [id, token]);

  const handleEditTransaction = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:3000/transaction/${id}`,
        {
          type,
          amount,
          category,
          note,
          date
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      navigate("/transactions");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="edit-transaction-page">
        <div className="edit-form-container">
          <h1>Edit Transaction</h1>

          <form
            className="edit-transaction-form"
            onSubmit={handleEditTransaction}
          >
            <label>Transaction Type</label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="income">income</option>
              <option value="expense">expense</option>
            </select>

            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label>Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <label>Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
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