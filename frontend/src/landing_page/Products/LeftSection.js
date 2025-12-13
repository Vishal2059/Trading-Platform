import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  demoUrl,
  learMore,
  icon1,
  icon2,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container  p-5">
      <div className="row p-5">
        <div className="col p-4">
          <img src={imageUrl} />
        </div>
        <div className="col-1 p-1"></div>
        <div className="col p-4 mt-5">
          <h1 className="fs-2  mb-4">{productName}</h1>
          <p className="lh-base " style={{ fontSize: "17px" }}>
            {productDescription}
          </p>
          <div className="mb-4">
            <a href="#">
              {demoUrl} {icon1}
            </a>
            <a href="#" style={{ marginLeft: "50px" }}>
              {learMore} {icon2}
            </a>
          </div>

          <div>
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
