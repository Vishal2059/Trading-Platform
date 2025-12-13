import React, { useEffect, useState } from "react";
import axios from "axios";

const Summary = () => {
  const [username, setUsername] = useState("Guest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [holdingsSummary, setHoldingsSummary] = useState(null);
  const [cashBalance, setCashBalance] = useState(0);
  const [marginsUsed, setMarginsUsed] = useState(0);
  const [equity, setEquity] = useState(0);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get("http://localhost:3002/me", {
          withCredentials: true,
        });

        if (data.success && data.username) {
          setUsername(data.username);
          if (data.cashBalance !== undefined) setCashBalance(data.cashBalance);
          if (data.marginsUsed !== undefined) setMarginsUsed(data.marginsUsed);
          if (data.equity !== undefined) setEquity(data.equity); // ✅ backend से equity set
        } else {
          setUsername("Guest");
        }
      } catch (err) {
        console.log("User fetch failed:", err);
        setUsername("Guest");
        setError("Auth check failed");
      } finally {
        setLoading(false);
      }
    };

    const fetchHoldings = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3002/holdings/myHoldings",
          { withCredentials: true }
        );

        if (data.success) {
          const holdings = data.holdings;

          const investment = holdings.reduce((sum, h) => sum + h.avg * h.qty, 0);
          const currentValue = holdings.reduce((sum, h) => sum + h.price * h.qty, 0);
          const pnl = currentValue - investment;
          const pnlPercent = investment > 0 ? (pnl / investment) * 100 : 0;

          setHoldingsSummary({
            count: holdings.length,
            investment,
            currentValue,
            pnl,
            pnlPercent,
          });

          // ❌ Equity को यहाँ override नहीं करेंगे
        }
      } catch (err) {
        console.error("Holdings fetch failed:", err);
      }
    };

    fetchUser();
    fetchHoldings();
  }, []);

  return (
    <>
      {/* Username Section */}
      <div className="username">
        <h6>Hi, {loading ? "Loading..." : username}!</h6>
        <hr className="divider" />
      </div>

      {/* Equity Section */}
      <div className="section border-bottom">
        <span>
          <p>Equity</p>
        </span>
        <div className="data">
          <div className="first">
            <h3>{equity.toFixed(2)}</h3>
            <p>Total Equity</p>
          </div>
          <hr />
          <div className="second">
            <p>
              Margins used <span>{marginsUsed.toFixed(2)}</span>
            </p>
            <p>
              Cash Balance <span>{cashBalance.toFixed(2)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      {/* Holdings Section */}
      <div className="section">
        <span>
          <p>Holdings ({holdingsSummary ? holdingsSummary.count : 0})</p>
        </span>
        <div className="data">
          <div className="first">
            <h3
              className={
                holdingsSummary && holdingsSummary.pnl >= 0 ? "profit" : "loss"
              }
            >
              {holdingsSummary ? holdingsSummary.pnl.toFixed(2) : "0"}{" "}
              <small>
                {holdingsSummary
                  ? `${holdingsSummary.pnlPercent.toFixed(2)}%`
                  : "0%"}
              </small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />
          <div className="second">
            <p>
              Current Value{" "}
              <span>
                {holdingsSummary
                  ? holdingsSummary.currentValue.toFixed(2)
                  : "0"}
              </span>
            </p>
            <p>
              Investment{" "}
              <span>
                {holdingsSummary ? holdingsSummary.investment.toFixed(2) : "0"}
              </span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;