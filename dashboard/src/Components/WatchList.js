import React, { useState, useEffect, useContext } from "react";
import axios from "axios";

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

  // ✅ Toggle between local and Render backend
  const isLocal = false; // local testing ke liye true karo
  const API_URL = isLocal
    ?  "https://backend-3-r19f.onrender.com"
    : "http://localhost:3002" ;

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



// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import GeneralContext from "./GeneralContext";

// import { Tooltip, Grow } from "@mui/material";
// import {
//   BarChartOutlined,
//   KeyboardArrowDown,
//   KeyboardArrowUp,
//   MoreHoriz,
// } from "@mui/icons-material";

// import { DoughnutChart } from "./Doughnut";

// const WatchList = () => {
//   const [stocks, setStocks] = useState([]);
//   const [search, setSearch] = useState("");
//   const [lastUpdated, setLastUpdated] = useState(null);

//   // Function to fetch data
//   const fetchStocks = (query = "") => {
//     const url = query
//       ? `http://localhost:3002/niftyStocks?symbols=${query}`
//       : `http://localhost:3002/niftyStocks`;

//     axios
//       .get(url)
//       .then((res) => {
//         setStocks(res.data);
//         setLastUpdated(new Date().toLocaleTimeString("en-IN"));
//       })
//       .catch((err) => console.error("API Error:", err));
//   };

//   useEffect(() => {
//     // Initial fetch
//     fetchStocks();

//     // Auto refresh every 10 seconds
//     const interval = setInterval(() => {
//       fetchStocks(search);
//     }, 120000); // ✅ 10,000 ms = 10 sec

//     return () => clearInterval(interval);
//   }, [search]);

//   // Chart data
//   const labels = stocks.map((s) => s.name);
//   const data = {
//     labels,
//     datasets: [
//       {
//         label: "Price",
//         data: stocks.map((s) => (s.price ? parseFloat(s.price) : 0)),
//         backgroundColor: [
//           "rgba(255, 99, 132, 0.5)",
//           "rgba(54, 162, 235, 0.5)",
//           "rgba(255, 206, 86, 0.5)",
//           "rgba(75, 192, 192, 0.5)",
//           "rgba(153, 102, 255, 0.5)",
//           "rgba(255, 159, 64, 0.5)",
//         ],
//         borderColor: [
//           "rgba(255, 99, 132, 1)",
//           "rgba(54, 162, 235, 1)",
//           "rgba(255, 206, 86, 1)",
//           "rgba(75, 192, 192, 1)",
//           "rgba(153, 102, 255, 1)",
//           "rgba(255, 159, 64, 1)",
//         ],
//         borderWidth: 1,
//       },
//     ],
//   };

//   return (
//     <div className="watchlist-container">
//       <div className="search-container">
//         <input
//           type="text"
//           name="search"
//           id="search"
//           placeholder="Search eg: RELIANCE.NS, INFY.NS"
//           className="search"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") {
//               fetchStocks(search);
//             }
//           }}
//         />
//         {lastUpdated && (
//           <span className="last-updated">Last updated: {lastUpdated}</span>
//         )}
//       </div>

//       <ul className="list">
//         {stocks.map((stock, index) => (
//           <WatchListItem stock={stock} key={index} />
//         ))}
//       </ul>

//       <DoughnutChart data={data} />
//     </div>
//   );
// };

// export default WatchList;

// // ---------------- WatchListItem ----------------
// const WatchListItem = ({ stock }) => {
//   const [showWatchlistActions, setShowWatchlistActions] = useState(false);

//   const changePercent = stock.changePercent || "N/A";
//   const price = stock.price ? parseFloat(stock.price).toFixed(2) : "N/A";
//   const isDown = stock.changePercent
//     ? stock.changePercent.startsWith("-")
//     : false;

//   return (
//     <li
//       onMouseEnter={() => setShowWatchlistActions(true)}
//       onMouseLeave={() => setShowWatchlistActions(false)}
//     >
//       <div className="item">
//         <p className={isDown ? "down" : "up"}>
//           {stock.name}
//           {stock.demo ? (
//             <span className="badge demo">Demo</span>
//           ) : (
//             <span className="badge live">Live</span>
//           )}
//         </p>
//         <div className="itemInfo">
//           <span className="percent">{changePercent}</span>
//           {changePercent !== "N/A" ? (
//             isDown ? (
//               <KeyboardArrowDown className="down" />
//             ) : (
//               <KeyboardArrowUp className="up" />
//             )
//           ) : null}
//           <span className="price">{price}</span>
//         </div>
//       </div>

//       {showWatchlistActions && <WatchListActions uid={stock.name} />}
//     </li>
//   );
// };

// // ---------------- WatchListActions ----------------
// const WatchListActions = ({ uid }) => {
//   const generalContext = useContext(GeneralContext);

//   const handleBuyClick = () => {
//     generalContext.openBuyWindow(uid);
//   };

//   return (
//     <span className="actions">
//       <span>
//         <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
//           <button className="buy" onClick={handleBuyClick}>
//             Buy
//           </button>
//         </Tooltip>
//         <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
//           <button className="sell">Sell</button>
//         </Tooltip>
//         <Tooltip
//           title="Analytics (A)"
//           placement="top"
//           arrow
//           TransitionComponent={Grow}
//         >
//           <button className="action">
//             <BarChartOutlined className="icon" />
//           </button>
//         </Tooltip>
//         <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
//           <button className="action">
//             <MoreHoriz className="icon" />
//           </button>
//         </Tooltip>
//       </span>
//     </span>
//   );
// };