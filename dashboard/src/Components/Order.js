import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/orders/orders", { withCredentials: true })
      .then(res => {
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      });
  }, []);

  const containerStyle = {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #f0f4f8, #d9e4ec)",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    margin: "20px auto"
  };

  const headingStyle = {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "20px"
  };

  const orderCardStyle = {
    background: "#fff",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const modeStyle = (mode) => ({
    fontWeight: "bold",
    color: mode === "BUY" ? "#27ae60" : "#e74c3c"
  });

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>My Orders</h2>
      {orders.length === 0 ? (
        <p style={{ textAlign: "center", color: "#7f8c8d" }}>
          You haven't placed any orders yet.
        </p>
      ) : (
        orders.map(order => (
          <div key={order._id} style={orderCardStyle}>
            <div>
              <strong>{order.name}</strong> <br />
              Qty: {order.qty} @ ₹{order.price}
            </div>
            <div style={modeStyle(order.mode)}>{order.mode}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;