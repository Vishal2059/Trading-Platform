import React from "react";

function Hero() {
  return (
    <div>
      <div className="container p-5 mb-5">
        <div className="row text-center ">
          <img
            src="media/images/landing.svg"
            className="hero"
            style={{
              borderRadius: "12px", // Rounded corners
              border: "1px solid #005f73", // Subtle border
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)", // Soft shadow
              objectFit: "cover",
              maxWidth: "100%",
              display: "block",
              cursor: "pointer",
            }}
          />
          <h1 className="mt-5 fs-3">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <button
            className="p-2 btn btn-primary fs-5 fw-semibold mb-5"
            style={{ width: "20%", margin: "0 auto" }}
            onClick={() => (window.location.href = "https://frontend-1-d8r4.onrender.com/account")}
          >
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
