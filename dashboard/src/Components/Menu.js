import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../Navbar.css";
import { BACKEND_URL, FRONTEND_URL } from "../config";  // ✅ import config

const Menu = () => {
  const [selectedMenu, setSelectMenu] = useState(0);
  const [isProfileDropDown, setIsProfileDropDown] = useState(false);
  const [username, setUsername] = useState("");

  // ✅ Username fetch from backend using cookies
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/me`, {
          withCredentials: true, // cookie send hogi
        });
        setUsername(res.data.username);
      } catch (err) {
        console.error("User fetch failed", err);
      }
    };
    fetchUser();
  }, []);

  const handSelectClick = (index) => {
    setSelectMenu(index);
  };

  const handProfileClick = () => {
    setIsProfileDropDown(!isProfileDropDown);
  };

  const handleLogout = async () => {
    try {
      console.log("Logout button clicked");

      // Backend logout API call (cookie clear)
      const res = await axios.get(`${BACKEND_URL}/logout`, {
        withCredentials: true,
      });
      console.log("Backend response:", res.data);

      // Redirect to Home page
      window.location.href = FRONTEND_URL;
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  let menuClass = "menu";
  let activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="logo" />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/"}
              onClick={() => handSelectClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/orders"}
              onClick={() => handSelectClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Order
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/holdings"}
              onClick={() => handSelectClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/positions"}
              onClick={() => handSelectClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/funds"}
              onClick={() => handSelectClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to={"/apps"}
              onClick={() => handSelectClick(5)}
            >
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                App
              </p>
            </Link>
          </li>
        </ul>
        <hr />

        {/* Profile Section */}
        <div className="profile" onClick={handProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">
            {username ? `Hi, ${username}` : "Guest"}
          </p>

          {/* 🔹 Profile Dropdown with Logout */}
          {isProfileDropDown && (
            <div className="profile-dropdown p-3">
              <button
                onClick={handleLogout}
                className="btn btn-outline-light w-100 logout-btn d-flex align-items-center justify-content-center"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;