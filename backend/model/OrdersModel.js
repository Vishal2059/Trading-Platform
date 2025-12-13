const mongoose = require("mongoose");
const { OrdersSchema } = require("../schemas/OrdersSchema");

// ✅ सही तरीका
const OrdersModel = mongoose.model("Orders", OrdersSchema);

module.exports = { OrdersModel };