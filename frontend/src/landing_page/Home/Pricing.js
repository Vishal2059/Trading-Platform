import React from "react";

function Pricing() {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col-5 p-5 ">
          <h1 className="fs-2 mb-3">Unbeatable pricing</h1>
          <p className="mt-4">
            We pioneered the concept of discount broking and price
            <br /> transparency in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-7 mt-5 pe-5 ">
          <img src="media/images/pricing0.svg" style={{ width: "18%" }} />
          <p
            className="pe-3 fs-8"
            style={{ display: "inline-block", fontSize: "0.7rem" }}
          >
            {" "}
            Free account
            <br />
            opening
          </p>
          <img src="media/images/pricing0.svg" style={{ width: "18%" }} />
          <p
            className="pe-3 "
            style={{ display: "inline-block", fontSize: "0.7rem" }}
          >
            {" "}
            Free equity delivery
            <br />
            and direct mutual funds
          </p>
          <img src="media/images/intradayTrades.svg" style={{ width: "18%" }} />
          <p
            className="pe-3"
            style={{ display: "inline-block", fontSize: "0.7rem" }}
          >
            Intraday and <br /> F&O
          </p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
