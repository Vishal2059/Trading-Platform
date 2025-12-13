const mongoose = require("mongoose");
const { Schema } = mongoose;

const OrdersSchema = new Schema({
  username: { type: String, required: true },   // login user का नाम
  name: { type: String, required: true },       // stock symbol
  qty: { type: Number, required: true },        // quantity
  price: { type: Number, required: true },      // price per unit
  mode: { type: String, enum: ["BUY", "SELL"], required: true }, // BUY/SELL
}, { timestamps: true }); // createdAt, updatedAt auto add होंगे

// ✅ Capitalized model name
const OrdersModel = mongoose.model("Orders", OrdersSchema);

module.exports = { OrdersModel };