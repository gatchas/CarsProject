const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  saleDate: {
    type: Date,
    default: Date.now
  },
  salePrice: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Sale", saleSchema);
