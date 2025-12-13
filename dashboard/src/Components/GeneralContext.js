import React, { useState, useEffect } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";
import axios from "axios";
import { BACKEND_URL } from "../config";   // ✅ use config

const GeneralContext = React.createContext({});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");

  const [holdings, setHoldings] = useState([]);
  const [orders, setOrders] = useState([]);

  const [username, setUsername] = useState("Guest");
  const [cashBalance, setCashBalance] = useState(0);
  const [marginsUsed, setMarginsUsed] = useState(0);
  const [equity, setEquity] = useState(0);

  const refreshUser = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/me`, {
        withCredentials: true,
      });
      if (data.success) {
        setUsername(data.username);
        setCashBalance(data.cashBalance);
        setMarginsUsed(data.marginsUsed);
        setEquity(data.equity);
      }
    } catch (err) {
      console.error("User fetch failed:", err);
    }
  };

  const refreshHoldings = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/holdings/myHoldings`, {
        withCredentials: true,
      });
      if (data.success) setHoldings(data.holdings);
    } catch (err) {
      console.error("Holdings fetch failed:", err);
    }
  };

  const refreshOrders = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/orders`, {
        withCredentials: true,
      });
      if (data.success) setOrders(data.orders);
    } catch (err) {
      console.error("Orders fetch failed:", err);
    }
  };

  useEffect(() => {
    refreshUser();
    refreshHoldings();
    refreshOrders();
  }, []);

  const handleOpenBuyWindow = (uid) => {
    setIsSellWindowOpen(false);
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  const handleOpenSellWindow = (uid) => {
    setIsBuyWindowOpen(false);
    setIsSellWindowOpen(true);
    setSelectedStockUID(uid);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        refreshHoldings,
        refreshOrders,
        refreshUser,
        holdings,
        orders,
        username,
        cashBalance,
        marginsUsed,
        equity,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
      {isSellWindowOpen && <SellActionWindow uid={selectedStockUID} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;