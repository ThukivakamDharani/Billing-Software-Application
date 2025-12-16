import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const links = ["Dashboard", "Customers", "Products", "Invoice", "Payments"];

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "linear-gradient(to right, #dcaaaaff, #f0f9ff)",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        borderRadius: "0 0 10px 10px",
      }}
    >
      {/* Logo and Title */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/2910/2910761.png"
          alt="Billing Logo"
          style={{ width: "50px", height: "50px", marginRight: "12px" }}
        />
        <h1 style={{ fontSize: "24px", color: "#1e293b", margin: 0 }}>
          Billing App
        </h1>
      </div>

      {/* Navigation Links */}
      <div>
        {links.map((item, index) => (
          <Link
            key={index}
            to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}
            style={{
              marginRight: index !== links.length - 1 ? "20px" : "0",
              textDecoration: "none",
              color: "#1e293b",
              fontWeight: "500",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#3b82f6")}
            onMouseLeave={(e) => (e.target.style.color = "#1e293b")}
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
