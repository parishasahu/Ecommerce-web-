const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'User',
    required: true
  },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     String,
    price:    Number,
    quantity: Number,
    image:    String
  }],
  shippingAddress: {
    street:  String,
    city:    String,
    state:   String,
    pincode: String,
    country: { type: String, default: 'India' }
  },
  totalAmount: { type: Number, required: true },
  status: {
    type:    String,
    enum:    ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: {
    type:    String,
    enum:    ['credit_card', 'debit_card', 'upi', 'wallet'],
    required: true
  },
  paymentStatus: {
    type:    String,
    enum:    ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  transactionId: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);