import React from "react";

function RightSection({ productName, productDescription, urlLink, imageUrl }) {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col">
          <h1 className="mt-5 fs-2 pt-5">{productName}</h1>
          <p className="lh-base ">{productDescription}</p>
          <a href="#">{urlLink}<i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div className="col-1"></div>
        <div className="col">
          <img src={imageUrl}  style={{ fontSize: "17px" }}/>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
