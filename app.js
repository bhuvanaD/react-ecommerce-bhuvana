const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');   
const fs = require('fs');
const mysql = require('mysql2');

const db = require('./config/connectDatabase');
const Product = require('./models/Product');

const products = JSON.parse(fs.readFileSync('./data/products.json', 'utf8'));

// // Create connection
// const dbs = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'root',
//   database: 'shop'
// });

// dbs.query(
//   'INSERT INTO products (name, price) VALUES (?, ?)',
//   ['Laptop', 50000],   // values replace the ? placeholders
//   (err, result) => {
//     if (err) {
//       console.error('Error inserting:', err);
//     } else {
//       console.log('Inserted product with ID:', result.insertId);
//     }
//   }
// ); 

dotenv.config({ path: path.join(__dirname, 'config/config.env') });

const product = require('./routes/product');
const order = require('./routes/order');

app.use(express.json()); 
app.use('/api/v1', product);  
app.use('/api/v1', order);  





app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
}); 