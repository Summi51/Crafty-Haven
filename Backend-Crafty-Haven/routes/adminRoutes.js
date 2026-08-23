const express = require("express");
const { ProductModel } = require("../model/productModel");
const { OrderModel } = require("../model/orderModel");
const { UserModel } = require("../model/userModel");
const { authMiddleware } = require("../middleware/authMiddleware");
const { adminMiddleware } = require("../middleware/adminMiddleware");

const AdminRouter = express.Router();
AdminRouter.use(authMiddleware, adminMiddleware);

const CATEGORIES = ["art", "craft"];
const ORDER_STATUSES = [
  "placed",
  "confirmed",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const nextProductId = async () => {
  const last = await ProductModel.findOne().sort({ id: -1 }).select("id").lean();
  return (last?.id || 0) + 1;
};

const cleanProduct = (body) => {
  const desc = String(body.desc || "").trim();
  const img = String(body.img || "").trim();
  const category = String(body.category || "").trim().toLowerCase();
  const price = Number(body.price);
  const rating = Number(body.rating);
  if (!desc) return { error: "Product name is required" };
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid price" };
  if (!CATEGORIES.includes(category)) return { error: "Category must be art or craft" };
  return {
    desc,
    img,
    category,
    price,
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(0, rating)) : 0,
  };
};

AdminRouter.get("/stats", async (_req, res) => {
  try {
    const [products, orders, users, artCount, craftCount] = await Promise.all([
      ProductModel.countDocuments(),
      OrderModel.find().lean(),
      UserModel.countDocuments({ role: { $ne: "admin" } }),
      ProductModel.countDocuments({ category: "art" }),
      ProductModel.countDocuments({ category: "craft" }),
    ]);

    const statusCounts = {};
    ORDER_STATUSES.forEach((status) => { statusCounts[status] = 0; });
    let revenue = 0;
    let paidOrders = 0;
    orders.forEach((order) => {
      statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
      if (order.paymentStatus === "paid" || order.status === "delivered") {
        revenue += Number(order.total) || 0;
        paidOrders += 1;
      }
    });

    return res.status(200).json({
      success: true,
      stats: {
        products,
        artCount,
        craftCount,
        users,
        orders: orders.length,
        revenue,
        paidOrders,
        statusCounts,
      },
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return res.status(500).json({ success: false, msg: "Failed to load dashboard." });
  }
});

AdminRouter.get("/products", async (_req, res) => {
  try {
    const products = await ProductModel.find().sort({ id: -1 }).lean();
    return res.status(200).json({ success: true, products });
  } catch (error) {
    console.error("Admin products error:", error);
    return res.status(500).json({ success: false, msg: "Failed to fetch products." });
  }
});

AdminRouter.post("/products", async (req, res) => {
  try {
    const data = cleanProduct(req.body);
    if (data.error) return res.status(400).json({ success: false, msg: data.error });
    const product = await ProductModel.create({ id: await nextProductId(), ...data });
    return res.status(201).json({ success: true, msg: "Product added", product });
  } catch (error) {
    console.error("Admin add product error:", error);
    return res.status(500).json({ success: false, msg: "Failed to add product." });
  }
});

AdminRouter.put("/products/:id", async (req, res) => {
  try {
    const data = cleanProduct(req.body);
    if (data.error) return res.status(400).json({ success: false, msg: data.error });
    const product = await ProductModel.findOneAndUpdate(
      { id: Number(req.params.id) },
      data,
      { new: true }
    );
    if (!product) return res.status(404).json({ success: false, msg: "Product not found" });
    return res.status(200).json({ success: true, msg: "Product updated", product });
  } catch (error) {
    console.error("Admin update product error:", error);
    return res.status(500).json({ success: false, msg: "Failed to update product." });
  }
});

AdminRouter.delete("/products/:id", async (req, res) => {
  try {
    const product = await ProductModel.findOneAndDelete({ id: Number(req.params.id) });
    if (!product) return res.status(404).json({ success: false, msg: "Product not found" });
    return res.status(200).json({ success: true, msg: "Product deleted" });
  } catch (error) {
    console.error("Admin delete product error:", error);
    return res.status(500).json({ success: false, msg: "Failed to delete product." });
  }
});

AdminRouter.get("/orders", async (_req, res) => {
  try {
    const orders = await OrderModel.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Admin orders error:", error);
    return res.status(500).json({ success: false, msg: "Failed to fetch orders." });
  }
});

AdminRouter.patch("/orders/:orderId", async (req, res) => {
  try {
    const order = await OrderModel.findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ success: false, msg: "Order not found" });

    const { status, paymentStatus, note } = req.body;
    if (status) {
      if (!ORDER_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, msg: "Invalid order status" });
      }
      order.status = status;
      order.timeline.push({
        status,
        note: note || `Status updated to ${status} by admin.`,
      });
      if (status === "cancelled" && !order.cancelReason) {
        order.cancelReason = note || "Cancelled by admin";
      }
    }
    if (paymentStatus) {
      const allowed = ["pending", "paid", "refund_requested", "refunded"];
      if (!allowed.includes(paymentStatus)) {
        return res.status(400).json({ success: false, msg: "Invalid payment status" });
      }
      order.paymentStatus = paymentStatus;
      order.timeline.push({
        status: paymentStatus,
        note: note || `Payment marked ${paymentStatus} by admin.`,
      });
    }

    await order.save();
    return res.status(200).json({ success: true, msg: "Order updated", order });
  } catch (error) {
    console.error("Admin update order error:", error);
    return res.status(500).json({ success: false, msg: "Failed to update order." });
  }
});

module.exports = { AdminRouter };
