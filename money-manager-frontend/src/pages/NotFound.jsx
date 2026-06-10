import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex justify-center items-center px-4 transition-colors duration-300">
      <div className="card p-10 w-full max-w-md text-center">
        <h1 className="text-8xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          The page you are looking for does not exist.
        </p>
        <Link to="/dashboard">
          <button className="btn-primary mx-auto">Go to Dashboard</button>
        </Link>
      </div>
    </div>
  );
}
