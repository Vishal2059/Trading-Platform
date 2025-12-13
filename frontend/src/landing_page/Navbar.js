// import React from "react";
// import { Link } from "react-router-dom";


// function Navbar() {
//   return (
//     <nav
//       class="navbar navbar-expand-lg border-bottom"
//       style={{  background: "linear-gradient(135deg, #0b2f3a, #005f73, #0a9396)", color : "pink"}}
//     >
//       <div class="container p-2">
//         <Link class="nav-link active" aria-current="page" to="/">
//           <img
//             src="media/images/logo.svg"
//             style={{ width: "25%" }}
//             alt="logo"
//             className="ms-5 pb-2"
//           />
//         </Link>
//         <button
//           class="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span class="navbar-toggler-icon"></span>
//         </button>
//         <div class="collapse navbar-collapse" id="navbarSupportedContent">
//           <form class="d-flex" role="search">
//             <ul class="navbar-nav  mb-lg-0">
//               <li class="nav-item">
//                 <Link class="nav-link active" aria-current="page" to="/account">
//                   Singup
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" aria-current="page" to="/About">
//                   About
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link
//                   class="nav-link active"
//                   aria-current="page"
//                   to="/Product"
//                 >
//                   Products
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" aria-current="page" to="/Pricing">
//                   Pricing
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" aria-current="page" to="/Support">
//                   Support
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <a class="nav-link active" href="#">
//                   <i class="fa-solid fa-bars"></i>
//                 </a>
//               </li>
//             </ul>
//           </form>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{
        background: "linear-gradient(135deg, #0b2f3a, #005f73, #0a9396)",
      }}
    >
      <div className="container p-2">
        <Link className="nav-link active" aria-current="page" to="/">
          {/* <img
            src="media/images/logo.svg"
            style={{ width: "25%" }}
            alt="logo"
            className="ms-5 pb-2"
          /> */}
          <h1 className="ms-3 pb-2" >Easy Trade</h1>
        </Link>

        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link nav-text" to="/account">
                Signup
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-text" to="/About">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-text" to="/Product">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-text" to="/Pricing">
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-text" to="/Support">
                Support
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link nav-text" href="#">
                <i className="fa-solid fa-bars"></i>
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
