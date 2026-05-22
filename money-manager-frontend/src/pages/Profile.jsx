import { Navbar } from "../components/Navbar";
import "./Profile.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

export function Profile() {
  const { user, logout } = useAuth();

  console.log(user);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <>
      <Navbar />

      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-avatar">
            <h1>{user?.name?.charAt(0).toUpperCase()}</h1>
          </div>

          <h2 className="profile-name">{user?.name}</h2>

          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">Username:</span>
              <span className="info-value">{user?.username}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Member Since:</span>
              <span className="info-value">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })
                  : "Loading..."}
              </span>
            </div>
          </div>

          <button className="profile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
