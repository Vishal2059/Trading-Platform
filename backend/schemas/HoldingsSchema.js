const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  username: { type: String, required: true }, // user reference
  name: { type: String, required: true },     // stock symbol
  qty: { type: Number, required: true },
  avg: { type: Number, required: true },
  price: { type: Number, default: 0 },
  net: { type: String, default: "0" },
  day: { type: String, default: "N/A" }
});

module.exports = HoldingsSchema;