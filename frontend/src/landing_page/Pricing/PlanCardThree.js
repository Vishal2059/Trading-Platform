import React from "react";

function PlanCardThree() {
  return (
    <div className="container">
      <div className="col p-5">
        <h1 className="fs-3 mb-4">Charges for optional value added services</h1>
        <table className="table border">
          <thead>
            <tr>
              <td scope="col">Service</td>
              <td scope="col">Billing Frquency</td>
              <td scope="col">Charges</td>
              <td scope="col"></td>
              <td scope="col"></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td scope="row">Tickertape</td>
              <td>Monthly / Annual</td>
              <td>Free: 0 | Pro: 249/2399</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td scope="row">Smallcase</td>
              <td>Per transaction</td>
              <td> Buy & Invest More: 100 | SIP: 10</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td scope="row">Kite Connect</td>
              <td>Monthly</td>
              <td>Connect: 500 | Personal: Free</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PlanCardThree;
