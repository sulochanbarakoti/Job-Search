const User = require("../modules/user");
const { verifyToken } = require("../service/auth");

const Auth = async (req, res) => {
  const decoded = verifyToken(req.cookies?.token);
  if (!decoded?.userID) {
    return res.status(401).json({ msg: "Unauthorized." });
  }

  try {
    const user = await User.findById(decoded.userID).select(
      "username email admin"
    );
    if (!user) return res.status(401).json({ msg: "Unauthorized." });

    return res.status(200).json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        admin: user.admin,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Unable to restore your session." });
  }
};

const logout = (req, res) => {
  const isProduction = process.env.NODE_ENV === "production";
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
  });
  return res.status(200).json({ msg: "Signed out." });
};

module.exports = { Auth, logout };
