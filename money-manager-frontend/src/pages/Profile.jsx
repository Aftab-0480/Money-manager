import { Navbar } from "../components/Navbar";
import "./Profile.css";

export function Profile() {
  return (
    <>
      <Navbar />

      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-avatar">
            <h1>A</h1>
          </div>

          <h2 className="profile-name">Aftab Alam</h2>

          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">Username:</span>
              <span className="info-value">aftab0480</span>
            </div>

            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">aftab@example.com</span>
            </div>

            <div className="info-row">
              <span className="info-label">Member Since:</span>
              <span className="info-value">May 2026</span>
            </div>
          </div>

          <button className="profile-logout-btn">
            Logout
          </button>
        </div>
      </div>
    </>
  );
}