const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  material: { type: String }, 
  price: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  image: { type: String, required: true },
  description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
