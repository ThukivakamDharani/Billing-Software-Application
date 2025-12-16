import { useState } from "react";

function Invoice() {
  const [customers] = useState(["Alice", "Bob", "Charlie"]);
  const [products] = useState([
    { name: "Product A", price: 100 },
    { name: "Product B", price: 200 },
    { name: "Service C", price: 150 },
  ]);

  const [customer, setCustomer] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [added, setAdded] = useState(false);

  const addItem = () => {
    if (!customer || !selectedProduct || quantity <= 0) {
      alert("Please select customer, product and valid quantity!");
      return;
    }
    const product = products.find((p) => p.name === selectedProduct);
    setInvoiceItems([...invoiceItems, { ...product, quantity }]);
    setSelectedProduct("");
    setQuantity(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const total = invoiceItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(120deg, #f0f9ff, #fef9ff)",
      fontFamily: "Segoe UI, sans-serif",
      padding: "40px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    heading: { fontSize: "32px", color: "#1e293b", marginBottom: "30px" },
    form: { display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" },
    input: {
      padding: "10px",
      borderRadius: "8px",
      border: "2px solid #ccc",
      outline: "none",
      fontSize: "14px",
    },
    button: {
      padding: "10px 20px",
      backgroundColor: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "0.3s",
    },
    addedText: {
      color: "#059669",
      fontSize: "13px",
      fontWeight: "500",
      animation: "fadeInOut 2s forwards",
      alignSelf: "center",
    },
    table: {
      width: "100%",
      maxWidth: "700px",
      borderCollapse: "collapse",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    },
    th: { padding: "12px", backgroundColor: "#3b82f6", color: "#fff", textAlign: "left" },
    td: { padding: "12px", borderBottom: "1px solid #eee" },
    tr: {
      backgroundColor: "#fff",
      transition: "0.3s",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Create Invoice</h2>

      <div style={styles.form}>
        <select value={customer} onChange={(e) => setCustomer(e.target.value)} style={styles.input}>
          <option value="">Select Customer</option>
          {customers.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} style={styles.input}>
          <option value="">Select Product</option>
          {products.map((p, i) => (
            <option key={i} value={p.name}>{p.name} (₹{p.price})</option>
          ))}
        </select>

        <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} style={styles.input} />
        <button onClick={addItem} style={styles.button}>Add Item</button>
      </div>

      {added && <span style={styles.addedText}>Item added!</span>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Product/Service</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Quantity</th>
            <th style={styles.th}>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {invoiceItems.map((item, i) => (
            <tr
              key={i}
              style={styles.tr}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f0f9ff")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
            >
              <td style={styles.td}>{item.name}</td>
              <td style={styles.td}>₹{item.price}</td>
              <td style={styles.td}>{item.quantity}</td>
              <td style={styles.td}>₹{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "20px", color: "#1e293b" }}>Total Amount: ₹{total}</h3>

      <style>{`
        @keyframes fadeInOut {
          0% {opacity: 0; transform: translateY(-5px);}
          10% {opacity: 1; transform: translateY(0);}
          90% {opacity: 1;}
          100% {opacity: 0; transform: translateY(-5px);}
        }
      `}</style>
    </div>
  );
}

export default Invoice;
