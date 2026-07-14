// comment added!
const express = require("express");  //
const router = express.Router();    
const {createOrder} = require("../controllers/orderController");

// bhuvana
router.route("/order").post(createOrder);
// router.route("/orders/:id").get(getOrdersById);


module.exports = router;
// comment end