import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { User, Mail, AtSign, Calendar, LogOut } from "lucide-react";

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5 bg-gray-50 dark:bg-gray-800 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm">
          <Icon size={14} className="text-blue-600" />
        </div>
        <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">{label}</span>
      </div>
      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{value || "—"}</span>
    </div>
  );
}

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      <div className="flex justify-center items-start px-4 py-12">
        <div className="card p-7 w-full max-w-md">
          {/* Avatar */}
          <div className="flex flex-col items-center mb-7">
            <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center mb-4">
              <span className="text-white text-3xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
            <span className="text-sm text-gray-400 dark:text-gray-500 mt-1">@{user?.username}</span>
          </div>

          {/* Info */}
          <div className="space-y-2.5 mb-6">
            <InfoRow icon={User} label="Full Name" value={user?.name} />
            <InfoRow icon={AtSign} label="Username" value={user?.username} />
            <InfoRow icon={Mail} label="Email" value={user?.email} />
            <InfoRow
              icon={Calendar}
              label="Member Since"
              value={
                user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })
                  : "—"
              }
            />
          </div>

          {/* Logout */}
          <button
            className="btn-danger w-full flex items-center justify-center gap-2"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
