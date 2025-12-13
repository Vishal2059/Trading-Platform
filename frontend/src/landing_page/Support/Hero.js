import React from "react";

function Hero() {
  return (
    <div>
      <div className="container-fluid support p-5">
        <div className="row container-fluid">
            <div className="col-10">
                <h1>
            Support Portal
         </h1>
            </div>
          <div className="col ps-5 ">
            <button id="ticket-btn">My tickets</button>
          </div>
          <div className="row p-4">
            <input 
            className="form-control fs-6 p-3 form-control-lg text-muted"
            type="text"
            placeholder="Eg: How do I Open my account, How do i active F&O..."
            // aria-label=".form-control-sm example"
          />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
