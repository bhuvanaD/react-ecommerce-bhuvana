
const sequelize  = require('../config/connectDatabase');
const Product = require('../models/Product');

sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('Error syncing database:', err));

exports.getProducts = async (req, res, next) => {
    const products = await Product.findAll();
    res.json(products);

}

exports.getProductsById = async (req, res, next) => {  
    const product = await Product.findByPk(req.params.id);
    product ? res.json(product) : res.status(404).json({ message: 'Not found' });
}

exports.postProducts = async (req, res) => {

    await Product.create({
    name: "WRISTIO HD, Bluetooth Calling Smart Watch",
    price: 150.32,
    description: "Minix watches are exclusively designed to fulfill the advanced tech needs of today’s generation.",
    ratings: 3.5,
    images: [{ image: "/images/products/2.jpg" }],
    category: "Accessories",
    seller: "Flipkart",
    stock: 9
    });

}