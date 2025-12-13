import React from "react";

function Universe() {
  return (
    <div className="container mt-5 p-5">
      <div className="row text-center">
        <h1 className="fs-2 mb-4">The Easy Trade Universe</h1>
        <p style={{ fontSize: "17px" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col p-5 mt-4 " style={{ fontSize: "13px" }}>
          <img
            src="media/images/zerodhaFundhouse.png"
            style={{ height: "55px" }}
          />
          <p className="p-4" style={{ fontSize: "13px" }}>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
          <img src="media/images/streakLogo.png" style={{ height: "55px" }} />
          <p className="p-3" style={{ fontSize: "13px" }}>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col mt-5 p-4 fs-6 ">
          <img
            src="media/images/sensibullLogo.svg"
            style={{ height: "45px" }}
          />
          <p className="p-4" style={{ fontSize: "13px" }}>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
          <img
            src="media/images/smallcaseLogo.png"
            style={{ height: "55px" }}
          />
          <p className="p-4" style={{ fontSize: "13px" }}>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs
          </p>
        </div>
        <div
          className="col mt-4 p-5 fs-6"
          style={{ fontSize: "13px" }}
        >
          <img src="media/images/tijori.svg" style={{ height: "55px" }} />
          <p className="p-4" style={{ fontSize: "13px" }}>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
          <img src="media/images/dittoLogo.png" style={{ height: "55px" }} />
          <p className="p-3" style={{ fontSize: "13px" }}>
            Personalized advice on life and health insurance. No spam and no
            mis-selling. Sign up for free
          </p>
        </div>
      </div>
      <div className="text-center">
        <button
        className="p-2 btn btn-primary fs-5 fw-semibold "
        style={{ width: "20%", margin: "0 auto" }}
        onClick={() => (window.location.href = "https://frontend-1-d8r4.onrender.com/account")}
      >
        Sign up for free
      </button>
      </div>
    </div>
  );
}

export default Universe;
