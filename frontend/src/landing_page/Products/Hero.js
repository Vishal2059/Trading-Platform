import React from "react";

function Hero() {
  return (
    <div className="container border-bottom ">
      <div className="row text-center mt-3 p-3 mb-5">
        <h1 className="fs-3 p-3 mt-5">Easy Trade</h1>
        <h2 className="fs-4" style={{ fontWeight: "450" }}>
          Sleek, modern, and intuitive trading platforms
        </h2>
        <p className="p-3">
          Check out our{" "}
          <a href="#">
            investment offerings <i class="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
