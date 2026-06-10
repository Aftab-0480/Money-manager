export function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col justify-center items-center gap-4 transition-colors duration-300">
      <div className="w-14 h-14 border-4 border-gray-200 dark:border-gray-700 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-base font-semibold text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  );
}
