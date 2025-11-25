const express = require("express");
const User = require("./user.model");
const JsonWebTokenError = require("jsonwebtoken");
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET_KEY;

router.post("/admin", async (req, res) => {
  const { username, password } = req.body;
  try {
    const admin = await User.findOne({ username });
    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }
    if (admin.password !== password) {
      return res.status(401).send({ message: "Invalid password" });
    }
    const token = JsonWebTokenError.sign(
      {
        id: admin._id,
        username: admin.username,
        role: admin.role,
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    return res.status(200).json({
      message: "Authentication Successfull",
      token: token,
      user: {
        username: admin.username,
        role: admin.role,
      },
    });
  } catch (error) {
    console.log("Failed to login as admin", error);
    res.status(401).json({ message: "Failed to login as admin" });
  }
});

module.exports = router;
