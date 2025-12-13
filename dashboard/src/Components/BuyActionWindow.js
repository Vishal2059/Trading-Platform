import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import { BACKEND_URL } from "../config";   // ✅ use config

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState("");
  const [stockPrice, setStockPrice] = useState("");
  const [error, setError] = useState(null);

  const { closeBuyWindow, refreshUser, refreshHoldings, refreshOrders } =
    useContext(GeneralContext);

  const handleBuyClick = async () => {
    try {
      // ✅ Validation: empty string OR <=0
      if (
        stockQuantity === "" ||
        stockPrice === "" ||
        Number(stockQuantity) <= 0 ||
        Number(stockPrice) <= 0
      ) {
        setError("Please enter valid quantity and price");
        return;
      }

      const { data } = await axios.post(
        `${BACKEND_URL}/orders/order`,   // ✅ Render backend
        {
          name: uid,
          qty: Number(stockQuantity),
          price: Number(stockPrice),
          mode: "BUY",
        },
        { withCredentials: true }
      );

      if (!data.success) {
        setError(data.message || "Buy order failed");
        return;
      }

      // ✅ Refresh all states
      await refreshUser();
      await refreshHoldings();
      await refreshOrders();

      // ✅ Reset inputs
      setStockQuantity("");
      setStockPrice("");
      setError(null);

      closeBuyWindow();
    } catch (err) {
      console.error("Buy order failed:", err);
      setError("Buy order failed. Please try again.");
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div style={{ padding: "20px", background: "#eef", borderRadius: "12px" }}>
      <h3>Buy Stock</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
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
        <button onClick={handleBuyClick}>Buy</button>
        <button onClick={handleCancelClick}>Cancel</button>
      </div>
    </div>
  );
};

export default BuyActionWindow;