import React from "react";

function PlanCardTwo() {
  return (
    <div className="container">
      <div className="col p-5">
        <h1 className="fs-3 mb-4">Demat AMC (Annual Maintenance Charge)</h1>
        <table className="table border">
          <thead>
            <tr>
              <td scope="col">value of holding</td>
              <td scope="col"></td>
              <td scope="col">AMC</td>
              <td scope="col"></td>
              <td scope="col"></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td scope="row">Up to ₹4 lakh </td>
              <td></td>
              <td>
                {" "}
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "500",
                    color: "#fff",
                    backgroundColor: "#4caf50",
                    padding: "4px 10px",
                    BorderRadius: "2px",
                  }}
                >
                  FREE
                </span>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td scope="row">Offline account</td>
              <td></td>
              <td>₹4 lakh - ₹10 lakh</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td scope="row">Above ₹10 lakh</td>
              <td></td>
              <td>₹ 300 per year, charged quarterly</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p style={{fontSize:"0.87rem"}}>
          * Lower AMC is applicable only if the account qualifies as a Basic
          Services Demat Account (BSDA). BSDA account holders cannot hold more
          than one demat account. To learn more about BSDA,{" "}
          <a href="#">click here.</a>
        </p>
      </div>
    </div>
  );
}

export default PlanCardTwo;
