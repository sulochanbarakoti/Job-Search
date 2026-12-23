const jwt = require("jsonwebtoken");
const User = require("../modules/user");

const verifyToken = (token) => {
  if (!token || !process.env.MY_SECRET) return null;
  try {
    return jwt.verify(token, process.env.MY_SECRET);
  } catch {
    return null;
  }
};

const requireAdmin = async (req, res, next) => {
  const decoded = verifyToken(req.cookies?.token);
  if (!decoded?.userID) {
    return res.status(401).json({ msg: "Please sign in to continue." });
  }

  try {
    const user = await User.findById(decoded.userID).select("admin");
    if (!user) return res.status(401).json({ msg: "Please sign in to continue." });
    if (!user.admin) return res.status(403).json({ msg: "Admin access required." });
    return next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Unable to verify admin access." });
  }
};

module.exports = { verifyToken, requireAdmin };
