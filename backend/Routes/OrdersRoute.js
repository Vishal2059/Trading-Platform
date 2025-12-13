const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { OrdersModel } = require("../model/OrdersModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const User = require("../model/UserModel");

// CREATE ORDER
router.post("/order", async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(401).json({ success: false, message: "No token provided" });

  jwt.verify(token, process.env.SESSION_SECRET, async (err, decoded) => {
    if (err)
      return res.status(403).json({ success: false, message: "Invalid token" });

    try {
      const { name, qty, price, mode } = req.body;

      const qtyNum = Number(qty);
      const priceNum = Number(price);

      // ❗ Input validation
      if (!qtyNum || qtyNum <= 0 || !priceNum || priceNum <= 0) {
        return res.status(400).json({
          success: false,
          message: "Quantity and price must be greater than 0",
        });
      }

      const user = await User.findById(decoded.id);
      if (!user)
        return res.status(404).json({ success: false, message: "User not found" });

      // Create order record
      const newOrder = new OrdersModel({
        username: decoded.username,
        name,
        qty: qtyNum,
        price: priceNum,
        mode,
      });
      await newOrder.save();

      let holding = await HoldingsModel.findOne({
        username: decoded.username,
        name,
      });

      // ===========================
      //           BUY
      // ===========================
      if (mode === "BUY") {
        const totalCost = qtyNum * priceNum;

        // ❗ Check balance
        if (user.cashBalance < totalCost) {
          return res.status(400).json({
            success: false,
            message: "Insufficient funds",
          });
        }

        // deduct money
        user.cashBalance -= totalCost;

        if (holding) {
          const totalQty = holding.qty + qtyNum;
          const totalInvestment =
            holding.avg * holding.qty + qtyNum * priceNum;

          holding.qty = totalQty;
          holding.avg = totalInvestment / totalQty;

          // ❗ FIX — BUY par price update Nahi karna
          // holding.price = priceNum;
        } else {
          holding = new HoldingsModel({
            username: decoded.username,
            name,
            qty: qtyNum,
            avg: priceNum,
            price: priceNum,       // initial price
            prevClose: priceNum,   // will update later
          });
        }

        await holding.save();
      }

      // ===========================
      //           SELL
      // ===========================
      else if (mode === "SELL") {
        if (!holding || qtyNum > holding.qty) {
          return res.status(400).json({
            success: false,
            message: `You cannot sell more than ${holding?.qty || 0} stocks`,
          });
        }

        user.cashBalance += qtyNum * priceNum;

        holding.qty -= qtyNum;

        if (holding.qty <= 0) {
          await HoldingsModel.deleteOne({ _id: holding._id });
          holding = null;
        } else {
          // SELL par price update allowed
          holding.price = priceNum;
          await holding.save();
        }
      }

      await user.save();

      return res.json({
        success: true,
        message: `Order ${mode} executed successfully`,
        order: newOrder,
        holding,
        cashBalance: user.cashBalance,
      });
    } catch (error) {
      console.error("Error saving order:", error);
      return res.status(500).json({
        success: false,
        message: "Error saving order",
      });
    }
  });
});

// GET ORDERS
router.get("/orders", async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(401).json({ success: false, message: "No token provided" });

  jwt.verify(token, process.env.SESSION_SECRET, async (err, decoded) => {
    if (err)
      return res.status(403).json({ success: false, message: "Invalid token" });

    try {
      const orders = await OrdersModel.find({ username: decoded.username });
      return res.json({ success: true, orders });
    } catch (error) {
      console.error("Error fetching orders:", error);
      return res.status(500).json({
        success: false,
        message: "Error fetching orders",
      });
    }
  });
});

module.exports = router;
