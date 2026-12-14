const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
} = require("../controllers/orders");

// Only the designated admin can manage orders.
const requireAdmin = (req, res, next) => {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = req.user?.email?.trim().toLowerCase();

  if (!req.user) {
    return res.status(401).json({
      message: "Please log in.",
    });
  }

  if (!adminEmail || userEmail !== adminEmail) {
    return res.status(403).json({
      message: "You are not authorized to manage orders.",
    });
  }

  next();
};

// Customer checkout
router.post("/", createOrder);

// Admin order management
router.get("/", requireAdmin, getOrders);
router.patch("/:id/status", requireAdmin, updateOrderStatus);

module.exports = router;
