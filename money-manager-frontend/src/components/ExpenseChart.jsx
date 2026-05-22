import axios from "axios";
import { useState, useEffect } from "react";
import "./ExpenseChart.css";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useAuth } from "../context/AuthContext";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];

export function ExpenseChart() {
  const { token } = useAuth();

  const [expenseData, setExpenseData] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get("http://localhost:3000/transaction", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // console.log(response.data);

        const groupedExpenses = response.data.reduce((acc, transaction) => {
          const existing = acc.find(
            (item) => item.name === transaction.category,
          );

          if (existing) {
            existing.amount += Number(transaction.amount);
          } else {
            acc.push({
              name: transaction.category,
              amount: Number(transaction.amount),
            });
          }

          return acc;
        }, []);
        setExpenseData(groupedExpenses);
      } catch (error) {
        console.log(error);
      }
    };
    if (token) {
      fetchTransactions();
    }
  }, [token]);

  return (
    <div className="chart-container">
      <h2>Expense Breakdown</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={expenseData}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="amount"
          nameKey="name"
        >
          {expenseData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
