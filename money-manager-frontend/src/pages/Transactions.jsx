import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import "./Transactions.css";

import {useState, useEffect} from "react";
import axios from "axios";
import {useAuth} from "../context/AuthContext";
import { useNavigate } from "react-router";

export function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const {token} = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTansactions = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/transaction",
          {
            headers: {
              Authorization: `Bearer ${token}` // we need to send the token in the header for authentication, so that backend can verify the user and allow them to get transactions
            }
          }
        )
        setTransactions(response.data);
      }catch(error){
        console.log(error);
      }
    }
    fetchTansactions();

  },[token]) // we need to add token in the dependency array, because if token changes then we need to fetch transactions again with new token for authentication

  const handleDelete = async (id) => {
    try{
      await axios.delete(
        `http://localhost:3000/transaction/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}` // we need to send the token in the header for authentication, so that backend can verify the user and allow them to delete the transaction
          }
        }
      )
      
      // filter() keeps items where condition is true and removes items where condition is false
      setTransactions(transactions.filter(transaction => transaction._id !== id)); // after deleting the transaction from backend, we need to update the transactions state in frontend by filtering out the deleted transaction
    }catch(error){
      console.log(error);
    }
  }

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
                <tr key={transaction._id}>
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
                    <button 
                      className="edit-btn"
                      onClick={() => navigate(`/edit-transaction/${transaction._id}`)}
                    >Edit</button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(transaction._id)}
                    >Delete</button>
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
