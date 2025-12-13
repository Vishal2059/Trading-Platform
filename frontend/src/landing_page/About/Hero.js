import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-3 mb-4">
        <h1 className="fs-3 fw-300 text-center p-5 mb-4">
          We pioneered the discount broking model in India.
          <br /> Now, we are breaking ground with our technology.
        </h1>
      </div>
      <div
        className="row p-5 mt-4 border-top"
        style={{ lineHeight: "1.7", fontSize: "1.1rem" }}
      >
        <div className="col-6 mt-5" style={{ paddingLeft: "150px" }}>
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </p>

          <p>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>

          <p>
            Over 1.6+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>
        <div className="col-6 mt-5" style={{ paddingRight: "200px" }}>
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>

          <p>
            <a href="#">Rainmatter</a>, our fintech fund and incubator, has
            invested in several fintech startups with the goal of growing the
            Indian capital markets.
          </p>

          <p>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our <a href="#">blog</a> or see what the media
            is <a href="#">saying about</a>
            us or learn more about our business and product{" "}
            <a href="#">philosophies</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
