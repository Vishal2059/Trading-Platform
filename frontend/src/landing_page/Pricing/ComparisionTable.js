import React from "react";

function ComparisionTable() {
  return (
    <div className="container">
      <div className="row">
        <h1 className="fs-2 fw-4 p-2 ms-5" style={{ wordSpacing: "20px" }}>
          <a href="#"> Equity currency commodity</a>
        </h1>
        <div className="col p-5 border-top">
          <table className="table border">
            <thead>
              <tr>
                <th scope="col"></th>
                <td scope="col">Equity delivery</td>
                <td scope="col">Equity intraday</td>
                <td scope="col">F&O - Futures</td>
                <td scope="col">F&O - Options</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td scope="row">Brokerage</td>
                <td>Zero Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>Flat Rs. 20 per executed order</td>
              </tr>
              <tr>
                <td scope="row">STT/CTT</td>
                <td>0.1% on buy & sell</td>
                <td>0.025% on the sell side</td>
                <td>0.02% on the sell side</td>
                <td>
                  <ul>
                    <li>
                      0.125% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.1% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td scope="row">Transaction charges</td>
                <td>
                  <p>NSE: 0.00297%</p>
                  <p>BSE: 0.00375%</p>
                </td>
                <td>
                  <p>BSE: 0.00375% NSE: 0.00297%</p>
                  <p>BSE: 0.00375%</p>
                </td>
                <td>
                  <p>NSE: 0.00173%</p>
                  <p>BSE: 0</p>
                </td>
                <td>
                  <p>SE: 0.03503% (on premium)</p>
                  <p>BSE: 0.0325% (on premium)</p>
                </td>
              </tr>
              <tr>
                <td scope="row">GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>
              <tr>
                <td scope="row">SEBI charges</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>
              <tr>
                <td scope="row">Stamp charges</td>
                <td>0.015% or ₹1500 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
                <td>0.002% or ₹200 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
          <p className="fs-4 text-center">
            <a href="#">Calculate your costs upfront </a>using our brokerage
            calculator
          </p>
        </div>
      </div>
    </div>
  );
}

export default ComparisionTable;
