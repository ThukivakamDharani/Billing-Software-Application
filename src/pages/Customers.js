import { useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [added, setAdded] = useState(false); // confirmation message

  const addCustomer = () => {
    if (!name.trim()) return;
    setCustomers([...customers, name.trim()]);
    setName("");
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
        padding: "50px 20px",
        fontFamily: "Segoe UI, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2
        style={{
          color: "#1e293b",
          marginBottom: "30px",
          textAlign: "center",
          fontSize: "32px",
        }}
      >
        Customer Management
      </h2>

      {/* Add Customer Form */}
      <div style={{ display: "flex", marginBottom: "20px", position: "relative", width: "100%", maxWidth: "500px" }}>
        <input
          type="text"
          placeholder="Enter Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addCustomer()}
          style={{
            flex: 1,
            padding: "12px 15px",
            borderRadius: "8px",
            border: "2px solid #ccc",
            outline: "none",
            fontSize: "14px",
            transition: "0.3s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <button
          onClick={addCustomer}
          style={{
            padding: "12px 18px",
            marginLeft: "10px",
            backgroundColor: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#2563eb")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#3b82f6")}
        >
          Add
        </button>

        {/* Confirmation Message */}
        {added && (
          <span
            style={{
              position: "absolute",
              top: "50px",
              left: "10px",
              color: "#059669",
              fontSize: "13px",
              fontWeight: "500",
              animation: "fadeInOut 2s forwards",
            }}
          >
            Customer added!
          </span>
        )}
      </div>

      {/* Customer List */}
      <ul style={{ padding: 0, listStyle: "none", width: "100%", maxWidth: "500px" }}>
        {customers.map((c, idx) => (
          <li
            key={idx}
            style={{
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "10px",
              backgroundColor: "#f0f9ff",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              transition: "0.2s",
            }}
          >
            {c}
          </li>
        ))}
      </ul>

      {/* Animation Keyframes */}
      <style>
        {`
          @keyframes fadeInOut {
            0% {opacity: 0; transform: translateY(-5px);}
            10% {opacity: 1; transform: translateY(0);}
            90% {opacity: 1;}
            100% {opacity: 0; transform: translateY(-5px);}
          }
        `}
      </style>
    </div>
  );
}

export default Customers;
