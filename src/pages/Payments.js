function Payments() {
  const invoices = [
    { customer: "Alice", items: [{ name: "Product A", price: 100, quantity: 2 }], total: 200 },
    { customer: "Bob", items: [{ name: "Product B", price: 200, quantity: 1 }], total: 200 },
    { customer: "Charlie", items: [{ name: "Service C", price: 150, quantity: 3 }], total: 450 },
  ];

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "Segoe UI, sans-serif",
      background: "linear-gradient(135deg, #d7f2d2ff, #fef9ff)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    heading: { fontSize: "32px", color: "#1e293b", marginBottom: "30px", textAlign: "center" },
    invoiceCard: {
      width: "100%",
      maxWidth: "700px",
      marginBottom: "20px",
      padding: "20px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "0.3s",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "10px",
    },
    th: { padding: "10px", backgroundColor: "#3b82f6", color: "#fff", textAlign: "left", borderRadius: "6px 6px 0 0" },
    td: { padding: "10px", borderBottom: "1px solid #eee" },
    totalText: { textAlign: "right", fontWeight: "600", color: "#1e293b", marginTop: "10px" },
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Payment Summary</h2>

      {invoices.map((inv, i) => (
        <div key={i} style={styles.invoiceCard}>
          <h3 style={{ color: "#1e293b", marginBottom: "10px" }}>Customer: {inv.customer}</h3>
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
              {inv.items.map((item, index) => (
                <tr key={index} style={{ transition: "0.3s", cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f9ff"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fff"}>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>₹{item.price}</td>
                  <td style={styles.td}>{item.quantity}</td>
                  <td style={styles.td}>₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={styles.totalText}>Total: ₹{inv.total}</p>
        </div>
      ))}

      <h3 style={{ ...styles.totalText, fontSize: "20px" }}>Overall Revenue: ₹{totalRevenue}</h3>
    </div>
  );
}

export default Payments;
