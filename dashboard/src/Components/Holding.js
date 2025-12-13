import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import GeneralContext from "./GeneralContext";
import { BACKEND_URL } from "../config";   // ✅ use config

const Holdings = () => {
  const { refreshUser } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);
  const [orderQty, setOrderQty] = useState({});
  const [orderPrice, setOrderPrice] = useState({});

  const fetchHoldings = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/holdings/myHoldings`, {
        withCredentials: true,
      });

      const validHoldings = res.data.holdings.filter((stock) => stock.qty > 0);
      setAllHoldings(validHoldings);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  useEffect(() => {
    fetchHoldings();
  }, []);

  // =========================================
  //         BUY / SELL Handler (FIXED)
  // =========================================
  const handleOrder = async (stock, mode) => {
    const qty = Number(orderQty[stock.name]) || 0;
    const price = Number(orderPrice[stock.name]) || stock.price;

    // ❗Same validation as backend
    if (qty <= 0 || price <= 0) {
      alert("Quantity and price must be greater than 0");
      return;
    }

    if (mode === "SELL" && qty > stock.qty) {
      alert(`You cannot sell more than ${stock.qty} shares`);
      return;
    }

    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/orders/order`,   // ✅ Render backend
        { name: stock.name, qty, price, mode },
        { withCredentials: true }
      );

      // ❗Backend returned error
      if (!data.success) {
        alert(data.message || `${mode} order failed`);
        return;
      }

      // Refresh holdings + user balance
      await fetchHoldings();
      await refreshUser();

      // Reset inputs
      setOrderQty((prev) => ({ ...prev, [stock.name]: "" }));
      setOrderPrice((prev) => ({ ...prev, [stock.name]: "" }));
    } catch (err) {
      console.error(`${mode} order failed:`, err);

      const backendMsg = err?.response?.data?.message;

      if (backendMsg) {
        alert(backendMsg);
      } else {
        alert(`${mode} order failed. Please try again.`);
      }
    }
  };

  // =========================================
  //           Chart and Metrics
  // =========================================
  const labels = allHoldings.map((stock) => stock.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0
  );

  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0
  );

  const pnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock, index) => {
              const currValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const pnlValue = currValue - investment;

              const netChange =
                stock.avg > 0
                  ? (((stock.price - stock.avg) / stock.avg) * 100).toFixed(2) + "%"
                  : "0.00%";

              const dayChange =
                stock.prevClose
                  ? (((stock.price - stock.prevClose) / stock.prevClose) * 100).toFixed(2) + "%"
                  : "N/A";

              const isProfit = pnlValue >= 0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = dayChange.startsWith("-") ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currValue.toFixed(2)}</td>
                  <td className={profClass}>{pnlValue.toFixed(2)}</td>
                  <td className={profClass}>{netChange}</td>
                  <td className={dayClass}>{dayChange}</td>

                  <td>
                    <input
                      type="number"
                      placeholder="Qty"
                      min="1"
                      value={orderQty[stock.name] || ""}
                      onChange={(e) =>
                        setOrderQty((prev) => ({
                          ...prev,
                          [stock.name]: Number(e.target.value),
                        }))
                      }
                      style={{
                        width: "70px",
                        padding: "6px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginRight: "8px",
                        textAlign: "center",
                      }}
                    />

                    <input
                      type="number"
                      placeholder="Price"
                      step="0.05"
                      value={orderPrice[stock.name] || ""}
                      onChange={(e) =>
                        setOrderPrice((prev) => ({
                          ...prev,
                          [stock.name]: Number(e.target.value),
                        }))
                      }
                      style={{
                        width: "90px",
                        padding: "6px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginRight: "8px",
                        textAlign: "center",
                      }}
                    />

                    <button
                      onClick={() => handleOrder(stock, "BUY")}
                      style={{
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        marginRight: "6px",
                        fontWeight: "bold",
                        transition: "0.3s",
                      }}
                    >
                      Buy
                    </button>

                    <button
                      onClick={() => handleOrder(stock, "SELL")}
                      style={{
                        backgroundColor: "#f44336",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        transition: "0.3s",
                      }}
                    >
                      Sell
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5>
            {pnl.toFixed(2)} ({pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;