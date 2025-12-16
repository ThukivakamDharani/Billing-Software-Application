import React from "react";
import { FaUsers, FaBox, FaFileInvoiceDollar, FaRupeeSign } from "react-icons/fa";

function Dashboard() {
  const cardsData = [
    { title: "Total Customers", value: 12, icon: <FaUsers />, color: "#2563eb", bg: "#eef6ff" },
    { title: "Total Products", value: 8, icon: <FaBox />, color: "#059669", bg: "#ecfdf5" },
    { title: "Total Invoices", value: 5, icon: <FaFileInvoiceDollar />, color: "#d97706", bg: "#fff7ed" },
    { title: "Total Revenue", value: "₹25,000", icon: <FaRupeeSign />, color: "#dc2626", bg: "#fef2f2" },
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#e0f2fe", padding: "50px 20px", fontFamily: "Segoe UI, sans-serif" }}>
      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "32px", color: "#1e293b", margin: 0 }}>Dashboard</h2>
        <p style={{ color: "#64748b", marginTop: "8px" }}>Overview of billing and business statistics</p>
      </div>

      {/* Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px" }}>
        {cardsData.map((card, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: card.bg,
              borderRadius: "20px",
              padding: "30px 20px",
              textAlign: "center",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.05)";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                margin: "0 auto 15px",
                borderRadius: "50%",
                backgroundColor: card.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              {card.icon}
            </div>
            <h4 style={{ color: "#334155", marginBottom: "8px" }}>{card.title}</h4>
            <h2 style={{ color: "#0f172a", margin: 0 }}>{card.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
