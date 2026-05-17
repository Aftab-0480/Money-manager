import "./SummaryCard.css";

export function SummaryCard({ title, amount, icon, color }) {
  return (
    <div className="summary-card" style={{ borderTop: `5px solid ${color}` }}>
      <div className="summary-header">
        <span className="summary-icon">{icon}</span>
        <h3 className="summary-title">{title}</h3>
      </div>

      <h2 className="summary-amount">{amount}</h2>
    </div>
  );
}