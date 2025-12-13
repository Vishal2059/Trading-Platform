import React from "react";
import { useNavigate } from "react-router-dom";

function Universe() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5 p-5">
      <div className="row text-center">
        <h1 className="fs-2 mb-4">The Easy Trade Universe</h1>
        <p style={{ fontSize: "17px" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {/* ... tumhare partner platforms ke divs ... */}

        <div className="text-center">
          <button
            className="p-2 btn btn-primary fs-5 fw-semibold"
            style={{ width: "20%", margin: "0 auto" }}
            onClick={() => navigate("/account")}
          >
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;