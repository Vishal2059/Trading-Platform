import React from "react";

function PlanCardOne() {
  return (
    <div className="container">
      <div className="col p-5">
        <h1 className="fs-3 mb-4">Charges for account opening</h1>
        <table className="table border">
          <thead>
            <tr>
              <td scope="col">Type of account</td>
              <td scope="col"></td>
              <td scope="col"></td>
              <td scope="col"></td>
              <td scope="col">Charges</td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td scope="row">Online account</td>
              <td></td>
              <td></td>
              <td></td>
              <td>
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
            </tr>
            <tr>
              <td scope="row">Offline account</td>
              <td></td>
              <td></td>
              <td></td>
              <td>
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
            </tr>
            <tr>
              <td scope="row">NRI account (offline only)</td>
              <td></td>
              <td></td>
              <td></td>
              <td>&#8377; 500</td>
            </tr>
            <tr>
              <td scope="row">
                Partnership, LLP, HUF, or Corporate accounts (offline only)
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td>&#8377; 500</td>
            </tr>
          </tbody>
        </table>
      </div> 
    </div>
  );
}

export default PlanCardOne;
