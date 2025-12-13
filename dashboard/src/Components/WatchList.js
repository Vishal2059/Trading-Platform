import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";   // ✅ only Render backend

import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./Doughnut";
import "./WatchList.css";

const WatchList = () => {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // ✅ Always use Render backend
  const API_URL = BACKEND_URL;

  // Fetch stocks
  const fetchStocks = (query = "") => {
    const url = query
      ? `${API_URL}/niftyStocks?symbols=${query}`
      : `${API_URL}/niftyStocks`;

    axios
      .get(url, { withCredentials: true }) // ✅ cookie/session support
      .then((res) => {
        setStocks(res.data);
        setLastUpdated(new Date().toLocaleTimeString("en-IN"));
      })
      .catch((err) => console.error("API Error:", err));
  };

  useEffect(() => {
    fetchStocks();

    const interval = setInterval(() => {
      fetchStocks(search);
    }, 120000);

    return () => clearInterval(interval);
  }, [search]);

  const labels = stocks.map((s) => s.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: stocks.map((s) => (s.price ? parseFloat(s.price) : 0)),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search eg: RELIANCE.NS, INFY.NS"
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") fetchStocks(search);
          }}
        />
        {lastUpdated && (
          <span className="last-updated">Last updated: {lastUpdated}</span>
        )}
      </div>

      <ul className="list">
        {stocks.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

/* -------------------- WatchListItem -------------------- */
const WatchListItem = ({ stock }) => {
  const [showActions, setShowActions] = useState(false);

  const changePercent = stock.changePercent || "N/A";
  const price = stock.price ? parseFloat(stock.price).toFixed(2) : "N/A";
  const isDown = changePercent.startsWith("-");

  return (
    <li
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="item">
        <p className={isDown ? "down" : "up"}>
          {stock.name}
          {stock.demo ? (
            <span className="badge demo">Demo</span>
          ) : (
            <span className="badge live">Live</span>
          )}
        </p>

        <div className="itemInfo">
          <span className="percent">{changePercent}</span>

          {changePercent !== "N/A" &&
            (isDown ? (
              <KeyboardArrowDown className="down" />
            ) : (
              <KeyboardArrowUp className="up" />
            ))}

          <span className="price">{price}</span>
        </div>
      </div>

      {showActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

/* -------------------- WatchListActions -------------------- */
const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" arrow TransitionComponent={Grow}>
          <button
            className="buy"
            onClick={() => generalContext.openBuyWindow(uid)}
          >
            Buy
          </button>
        </Tooltip>

        <Tooltip title="Sell (S)" arrow TransitionComponent={Grow}>
          <button
            className="sell"
            onClick={() => generalContext.openSellWindow(uid)}
          >
            Sell
          </button>
        </Tooltip>

        <Tooltip title="Analytics (A)" arrow TransitionComponent={Grow}>
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>

        <Tooltip title="More" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};