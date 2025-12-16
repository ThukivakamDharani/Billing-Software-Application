import { useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [added, setAdded] = useState(false); // confirmation message

  const addProduct = () => {
    if (!name.trim() || !price.trim()) return;
    setProducts([...products, { name, price }]);
    setName("");
    setPrice("");
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "50px 20px",
        fontFamily: "Segoe UI, sans-serif",
        background: "linear-gradient(135deg, #fef9ff, #f0f4f8)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ marginBottom: "30px", color: "#1e293b", fontSize: "32px", textAlign: "center" }}>
        Product & Services
      </h2>

      {/* Add Product Form */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "30px", width: "100%", maxWidth: "500px" }}>
        <input
          type="text"
          placeholder="Product/Service Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addProduct()}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "2px solid #ccc",
            outline: "none",
            fontSize: "14px",
            transition: "0.3s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addProduct()}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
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
          onClick={addProduct}
          style={{
            padding: "12px 20px",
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
          Add Product
        </button>

        {added && (
          <span
            style={{
              marginTop: "10px",
              color: "#059669",
              fontSize: "13px",
              fontWeight: "500",
              animation: "fadeInOut 2s forwards",
            }}
          >
            Product added!
          </span>
        )}
      </div>

      {/* Product List */}
      <table style={{ width: "100%", maxWidth: "600px", borderCollapse: "collapse", borderRadius: "10px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}>
        <thead style={{ backgroundColor: "#3b82f6", color: "#fff" }}>
          <tr>
            <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Price (₹)</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr
              key={index}
              style={{
                backgroundColor: "#fff",
                transition: "0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f0f9ff")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
            >
              <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{p.name}</td>
              <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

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

export default Products;
