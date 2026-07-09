import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h2>🛒 Product Dashboard</h2>
      </div>

      <div className="header-right">
        <button className="notification">
          🔔
        </button>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
          />
          
        </div>
      </div>
    </header>
  );
}

export default Header;