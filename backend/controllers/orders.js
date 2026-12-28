const Order = require("../models/orders");
const products = require("../data/products");
const crypto = require("crypto");
const sendOrderNotification = require("../utils/sendOrderNotification");

const createOrder = async (req, res) => {
  try {
    const { customer, shippingAddress, items } = req.body;

    // Validate customer information
    if (
      !customer?.name?.trim() ||
      !customer?.email?.trim() ||
      !shippingAddress?.address?.trim() ||
      !shippingAddress?.city?.trim() ||
      !shippingAddress?.country?.trim()
    ) {
      return res.status(400).json({
        message: "Please complete all customer and shipping information.",
      });
    }

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    // Verify products and calculate prices on the server
    const orderItems = [];

    for (const item of items) {
      const product = products.find((product) => product.id === item.productId);

      if (!product) {
        return res.status(400).json({
          message: "One or more products could not be found.",
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
        return res.status(400).json({
          message: "Invalid product quantity.",
        });
      }

      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
      });
    }

    const subtotal = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // Associate the order with a DAWG account when logged in
    const userId =
      req.user?._id ||
      req.user?.id ||
      (typeof req.user === "string" ? req.user : null);

    const orderNumber = `DAWG-${Date.now()}-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const order = await Order.create({
      orderNumber,
      user: userId || null,
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
      },
      shippingAddress: {
        address: shippingAddress.address.trim(),
        city: shippingAddress.city.trim(),
        country: shippingAddress.country.trim(),
      },
      items: orderItems,
      subtotal,
      status: "pending",
    });

    sendOrderNotification(order).catch((emailError) => {
      console.error("Order notification email failed:", emailError);
    });

    return res.status(201).json({
      message: "Order created successfully.",
      order: {
        id: order._id,
        orderNumber: order.orderNumber,
        items: order.items,
        subtotal: order.subtotal,
        status: order.status,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);

    return res.status(500).json({
      message: "Unable to create your order.",
    });
  }
};

const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    return res.status(200).json({ order });
  } catch (error) {
    console.error("Order retrieval error:", error);

    return res.status(500).json({
      message: "Unable to retrieve your order.",
    });
  }
};


const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({ orders });
  } catch (error) {
    console.error("Get orders error:", error);

    return res.status(500).json({
      message: "Unable to retrieve orders.",
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "pending",
      "paid",
      "shipped",
      "delivered",
      "cancelled",
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      message: "Order status updated.",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      message: "Unable to update order status.",
    });
  }
};


module.exports = {
  createOrder,
  getOrder,
  getOrders,
  updateOrderStatus,
};

