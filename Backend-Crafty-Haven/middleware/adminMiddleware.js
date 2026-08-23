const { UserModel } = require("../model/userModel");

const adminMiddleware = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        msg: "Please login as admin.",
      });
    }

    const user = await UserModel.findById(req.user.id).select("role email name");
    if (!user || user.role !== "admin") {
      return res.status(403).json({
        success: false,
        msg: "Access denied. Admin only.",
      });
    }

    req.admin = { id: user._id, email: user.email, name: user.name, role: user.role };
    return next();
  } catch (error) {
    console.error("Admin middleware error:", error);
    return res.status(500).json({
      success: false,
      msg: "Failed to verify admin access.",
    });
  }
};

module.exports = { adminMiddleware };
