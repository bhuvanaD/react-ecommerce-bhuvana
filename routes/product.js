const express = require("express");
const {getProducts, getProductsById, postProducts} = require("../controllers/productController");
const router = express.Router();    // 


router.route("/product").get(getProducts);
router.route("/product/:id").get(getProductsById);
router.route("/product").post(postProducts);


module.exports = router;
