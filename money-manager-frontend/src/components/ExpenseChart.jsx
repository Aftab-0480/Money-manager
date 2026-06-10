import axios from "../../api";
import { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useAuth } from "../context/AuthContext";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b", "#8b5cf6", "#14b8a6"];

export function ExpenseChart() {
  const { token } = useAuth();
  const [expenseData, setExpenseData] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get("/transaction", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const grouped = response.data.reduce((acc, t) => {
          const existing = acc.find((item) => item.name === t.category);
          if (existing) {
            existing.amount += Number(t.amount);
          } else {
            acc.push({ name: t.category, amount: Number(t.amount) });
          }
          return acc;
        }, []);
        setExpenseData(grouped);
      } catch (error) {
        console.log(error);
      }
    };
    if (token) fetchTransactions();
  }, [token]);

  return (
    <div className="card p-6 w-full max-w-md min-h-[360px] flex flex-col items-center">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 self-start">
        Expense Breakdown
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={expenseData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="amount"
            nameKey="name"
          >
            {expenseData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--tooltip-bg, #fff)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
