import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="container p-5 mb-5">
        <div className="row text-center ">
          <img
            src="media/images/landing.svg"
            className="hero"
            style={{
              borderRadius: "12px",
              border: "1px solid #005f73",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              objectFit: "cover",
              maxWidth: "100%",
              display: "block",
              cursor: "pointer",
            }}
            alt="Landing"
          />
          <h1 className="mt-5 fs-3">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <button
            className="p-2 btn btn-primary fs-5 fw-semibold mb-5"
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

export default Hero;