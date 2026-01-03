const express = require("express");
const Car = require("../models/Car");

const router = express.Router();

// إضافة سيارة جديدة
router.post("/add", async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.json({ message: "Car added successfully", car });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// جلب كل السيارات
router.get("/all", async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// تعديل سيارة
router.put("/update/:id", async (req, res) => {
  try {
    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updatedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.json({ message: "Car updated successfully", updatedCar });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// حذف سيارة
router.delete("/delete/:id", async (req, res) => {
  try {
    const deletedCar = await Car.findByIdAndDelete(req.params.id);

    if (!deletedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.json({ message: "Car deleted successfully", deletedCar });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
const Sale = require("../models/sale");
// بيع سيارة
router.post("/sell/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    if (car.isSold) {
      return res.status(400).json({ message: "Car already sold" });
    }

    // إنشاء عملية بيع
    const sale = await Sale.create({
      carId: car._id,
      customerName: req.body.customerName,
      salePrice: req.body.salePrice
    });

    // تحديث حالة السيارة
    car.isSold = true;
    await car.save();

    res.json({
      message: "Car sold successfully",
      sale
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
const Booking = require("../models/bookingModel");
// إنشاء حجز جديد
router.post("/book/:carId", async (req, res) => {
  try {
    const car = await Car.findById(req.params.carId);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    if (car.isSold) {
      return res.status(400).json({ message: "Car is sold and cannot be rented" });
    }

    const booking = await Booking.create({
      carId: car._id,
      customerName: req.body.customerName,
      startDate: req.body.startDate,
      endDate: req.body.endDate
    });

    res.json({
      message: "Car booked successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// عرض جميع الحجوزات مع تفاصيل السيارة
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("carId");

    res.json({
      message: "All bookings fetched successfully",
      bookings
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// عرض حجز واحد فقط مع تفاصيل السيارة
router.get("/booking/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("carId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({
      message: "Booking fetched successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// حذف حجز
router.delete("/booking/:id", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({
      message: "Booking deleted successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});




module.exports = router;
