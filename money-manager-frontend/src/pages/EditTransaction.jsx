import { useState, useEffect } from "react";
import axios from "../../api";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/Navbar";
import { Pencil } from "lucide-react";

export function EditTransaction() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await axios.get(`/transaction/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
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
    setIsLoading(true);
    try {
      await axios.put(
        `/transaction/${id}`,
        { type, amount, category, note, date },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/transactions");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      <div className="flex justify-center items-start px-4 py-12">
        <div className="card p-7 w-full max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center">
              <Pencil size={17} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Transaction</h1>
          </div>

          <form onSubmit={handleEditTransaction} className="space-y-4">
            <div>
              <label className="label">Transaction Type</label>
              <select className="input-field" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div>
              <label className="label">Amount</label>
              <input className="input-field" type="number" value={amount}
                onChange={(e) => setAmount(e.target.value)} required />
            </div>

            <div>
              <label className="label">Category</label>
              <input className="input-field" type="text" value={category}
                onChange={(e) => setCategory(e.target.value)} required />
            </div>

            <div>
              <label className="label">Note <span className="text-gray-400 font-normal">(optional)</span></label>
              <textarea className="input-field resize-none min-h-[90px]" value={note}
                onChange={(e) => setNote(e.target.value)} />
            </div>

            <div>
              <label className="label">Date</label>
              <input className="input-field" type="date" value={date}
                onChange={(e) => setDate(e.target.value)} required />
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => navigate("/transactions")}
                className="flex-1 px-5 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                Cancel
              </button>
              <button type="submit"
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-50"
                disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving…
                  </span>
                ) : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
