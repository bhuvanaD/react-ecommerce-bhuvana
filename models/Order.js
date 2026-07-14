const { DataTypes } = require('sequelize');
const sequelize = require('../config/connectDatabase');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  cartItems: {
    type: DataTypes.JSON,   // store array of items as JSON
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(10,2),  // store numeric amount
    allowNull: false
  },
  status: {
    type: DataTypes.STRING(50),     // e.g., "Pending", "Completed"
    allowNull: false
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW     // auto‑set when order is created
  }
}, {
  tableName: 'orders',
  timestamps: false   // disable Sequelize’s auto createdAt/updatedAt
});

module.exports = Order;
