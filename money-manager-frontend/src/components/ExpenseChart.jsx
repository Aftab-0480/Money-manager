import './ExpenseChart.css';
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const data = [
  { name: "Food", amount: 2500 },
  { name: "Travel", amount: 1500 },
  { name: "Shopping", amount: 3000 },
  { name: "Bills", amount: 2000 },
];

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];

export function ExpenseChart() {
  return (
    <div className="chart-container">
      <h2>Expense Breakdown</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="amount"
          nameKey="name"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
