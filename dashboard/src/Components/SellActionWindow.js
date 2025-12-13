import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import { BACKEND_URL } from "../config";   // ✅ use config

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState("");
  const [stockPrice, setStockPrice] = useState("");

  // ✅ Add refreshUser from context
  const { closeSellWindow, refreshHoldings, refreshOrders, refreshUser } =
    useContext(GeneralContext);

  const handleSellClick = async () => {
    try {
      // ✅ Validation: empty string OR <=0
      if (
        stockQuantity === "" ||
        stockPrice === "" ||
        Number(stockQuantity) <= 0 ||
        Number(stockPrice) <= 0
      ) {
        console.error("Invalid quantity or price");
        return;
      }

      const { data } = await axios.post(
        `${BACKEND_URL}/orders/order`,   // ✅ Render backend
        {
          name: uid,
          qty: Number(stockQuantity),
          price: Number(stockPrice),
          mode: "SELL",
        },
        { withCredentials: true }
      );

      if (!data.success) {
        console.error(data.message || "Sell order failed");
        return;
      }

      // ✅ Refresh all states
      await refreshUser();      // cashBalance + equity
      await refreshHoldings();  // holdings
      await refreshOrders();    // orders

      // ✅ Reset inputs
      setStockQuantity("");
      setStockPrice("");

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
          onChange={(e) => setStockQuantity(e.target.value)}
        />
      </fieldset>
      <fieldset>
        <legend>Price</legend>
        <input
          type="number"
          value={stockPrice}
          onChange={(e) => setStockPrice(e.target.value)}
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