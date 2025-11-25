const express = require("express");
const Order = require("./order.model");
const { createOrder } = require("./order.controller");
const { getOrderByEmail } = require("./order.controller");

const router = express.Router();

//create order end point
router.post("/create-order", createOrder);

//get orders by user email
router.get("/email/:email", getOrderByEmail);

module.exports = router;
