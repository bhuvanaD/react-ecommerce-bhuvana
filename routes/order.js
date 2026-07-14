const express = require("express");
const router = express.Router();    
const {createOrder} = require("../controllers/orderController");

router.route("/order").post(createOrder);
// router.route("/orders/:id").get(getOrdersById);


module.exports = router;