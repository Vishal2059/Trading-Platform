const express = require("express");
const router = express.Router();
// 1. Import class
const YahooFinance = require("yahoo-finance2").default;

// 2. Create instance  
const yahooFinance = new YahooFinance(); // direct object

const defaultSymbols = [
  "RELIANCE.NS",
  "INFY.NS",
  "TCS.NS",
  "HDFCBANK.NS",
  "SBIN.NS",
  "WIPRO.NS",
  "ITC.NS",
  "BHARTIARTL.NS",
  "KOTAKBANK.NS",
  "ONGC.NS"
];

// Demo data fallback
const demoData = {
  "RELIANCE.NS": { price: "2500.00", changePercent: "0.85%", prevClose: "2480.00" },
  "INFY.NS": { price: "1450.00", changePercent: "-0.25%", prevClose: "1453.60" },
  "TCS.NS": { price: "3600.00", changePercent: "1.10%", prevClose: "3560.00" },
  "HDFCBANK.NS": { price: "1600.00", changePercent: "0.40%", prevClose: "1593.60" },
  "SBIN.NS": { price: "600.00", changePercent: "-0.15%", prevClose: "601.00" },
  "WIPRO.NS": { price: "420.00", changePercent: "0.75%", prevClose: "417.00" },
  "ITC.NS": { price: "350.00", changePercent: "0.20%", prevClose: "349.30" },
  "BHARTIARTL.NS": { price: "950.00", changePercent: "1.50%", prevClose: "936.00" },
  "KOTAKBANK.NS": { price: "1800.00", changePercent: "-0.10%", prevClose: "1802.00" },
  "ONGC.NS": { price: "200.00", changePercent: "0.60%", prevClose: "198.80" }
};

router.get("/niftyStocks", async (req, res) => {
  try {
    const symbolsParam = req.query.symbols;
    const symbols = symbolsParam
      ? symbolsParam.split(",").map((s) => s.trim())
      : defaultSymbols;

    const results = [];

    for (const symbol of symbols) {
      try {
        const quote = await yahooFinance.quote(symbol); // ✅ direct call

        if (quote && quote.regularMarketPrice) {
          results.push({
            name: quote.symbol,
            price: quote.regularMarketPrice,
            changePercent: quote.regularMarketChangePercent
              ? `${quote.regularMarketChangePercent.toFixed(2)}%`
              : "N/A",
            prevClose: quote.regularMarketPreviousClose || "N/A",
            latestTradingDay: quote.regularMarketTime
              ? new Date(quote.regularMarketTime).toLocaleDateString()
              : "N/A",
            demo: false
          });
        } else {
          const demo = demoData[symbol] || { price: "1000.00", changePercent: "0.00%", prevClose: "1000.00" };
          results.push({
            name: symbol,
            price: demo.price,
            changePercent: demo.changePercent,
            prevClose: demo.prevClose,
            latestTradingDay: new Date().toLocaleDateString(),
            demo: true
          });
        }
      } catch (err) {
        console.error(`Error fetching ${symbol}:`, err.message);
        const demo = demoData[symbol] || { price: "1000.00", changePercent: "0.00%", prevClose: "1000.00" };
        results.push({
          name: symbol,
          price: demo.price,
          changePercent: demo.changePercent,
          prevClose: demo.prevClose,
          latestTradingDay: new Date().toLocaleDateString(),
          demo: true
        });
      }
    }

    res.json(results);
  } catch (err) {
    console.error("Error fetching stocks:", err.message);
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

module.exports = router;