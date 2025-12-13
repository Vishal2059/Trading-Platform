const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { HoldingsModel } = require("../model/HoldingsModel");

router.get("/myHoldings", async (req, res) => {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ success: false, message: "No token" });

  jwt.verify(token, process.env.SESSION_SECRET, async (err, decoded) => {
    if (err) return res.status(403).json({ success: false, message: "Invalid token" });

    try {
      const holdings = await HoldingsModel.find({ username: decoded.username });

      // ✅ हर holding के लिए calculation
      const enrichedHoldings = holdings.map(h => {
        const currValue = h.price * h.qty;
        const investment = h.avg * h.qty;
        const pnl = currValue - investment;

        // Net change (% difference from avg)
        const netChange = h.avg > 0
          ? (((h.price - h.avg) / h.avg) * 100).toFixed(2) + "%"
          : "0.00%";

        // Day change (% difference from prevClose)
        const dayChange = h.prevClose
          ? (((h.price - h.prevClose) / h.prevClose) * 100).toFixed(2) + "%"
          : "N/A";

        return {
          ...h._doc,
          pnl: pnl.toFixed(2),
          net: netChange,
          day: dayChange
        };
      });

      res.json({ success: true, holdings: enrichedHoldings });
    } catch (error) {
      console.error("Error fetching holdings:", error);
      res.status(500).json({ success: false, message: "Error fetching holdings" });
    }
  });
});

module.exports = router;