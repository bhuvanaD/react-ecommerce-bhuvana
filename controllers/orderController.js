const Order = require('../models/Order');

exports.createOrder = async (req, res, next) => {   
  await Order.create({
    cartItems: [
        { productId: 1, name: "Laptop", qty: 1, price: 50000 },
        { productId: 2, name: "Mouse", qty: 2, price: 800 }
    ],
    amount: 51600.00,
    status: "Pending"
    });
}
