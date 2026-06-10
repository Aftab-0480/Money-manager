export function SummaryCard({ title, amount, icon, color }) {
  const borderColor = {
    '#2563eb': 'border-t-blue-600',
    '#16a34a': 'border-t-green-600',
    '#dc2626': 'border-t-red-600',
  }[color] || 'border-t-blue-600';

  return (
    <div className={`card p-5 border-t-4 ${borderColor} hover:-translate-y-1 transition-transform duration-300 flex-1 min-w-[200px]`}>
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="text-3xl">{icon}</span>
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">
        ₹{amount}
      </h2>
    </div>
  );
}
