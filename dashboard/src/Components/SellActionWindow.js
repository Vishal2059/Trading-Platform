import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState("");
  const [stockPrice, setStockPrice] = useState("");

  // ✅ Add refreshUser from context
  const { closeSellWindow, refreshHoldings, refreshOrders, refreshUser } = useContext(GeneralContext);

  const handleSellClick = async () => {
    try {
      await axios.post(
        "http://localhost:3002/orders/order",
        {
          name: uid,
          qty: stockQuantity,
          price: stockPrice,
          mode: "SELL",
        },
        { withCredentials: true }
      );

      // ✅ Refresh all states
      await refreshUser();      // cashBalance + equity
      await refreshHoldings();  // holdings
      await refreshOrders();    // orders

      closeSellWindow();
    } catch (err) {
      console.error("Sell order failed:", err);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div style={{ padding: "20px", background: "#fee", borderRadius: "12px" }}>
      <h3>Sell Stock</h3>
      <fieldset>
        <legend>Qty.</legend>
        <input
          type="number"
          value={stockQuantity}
          onChange={(e) => setStockQuantity(Number(e.target.value))}
        />
      </fieldset>
      <fieldset>
        <legend>Price</legend>
        <input
          type="number"
          value={stockPrice}
          onChange={(e) => setStockPrice(Number(e.target.value))}
        />
      </fieldset>
      <div>
        <button onClick={handleSellClick}>Sell</button>
        <button onClick={handleCancelClick}>Cancel</button>
      </div>
    </div>
  );
};

export default SellActionWindow;