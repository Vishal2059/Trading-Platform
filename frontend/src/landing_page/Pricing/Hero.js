import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row text-center mt-5 p-5 mb-5">
        <h1 className="fs-3">Charges</h1>
        <p className="fs-4 p-2">List of all charges and taxes</p>
      </div>
      <div className="row">
        <div className="col text-center p-5 mt-5 ">
          <img src="media/images/pricing0.svg" style={{ width: "250px" }} />
          <h1 className="fs-3 p-3 ">Free equity delivery</h1>
          <p className="lh-lg">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col text-center p-5 mt-5">
          <img
            src="media/images/intradayTrades.svg"
            style={{ width: "250px" }}
          />
          <h1 className="fs-3 p-3">Intraday and F&O trades</h1>
          <p className="lh-lg">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col text-center p-5 mt-5">
          <img src="media/images/pricing0.svg" style={{ width: "250px" }} />
          <h1 className="fs-3 p-3">Free equity delivery</h1>
          <p className="lh-lg">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
