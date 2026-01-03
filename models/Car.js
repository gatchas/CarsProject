const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },

  // نضيفها هنا
  isSold: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Car", carSchema);
