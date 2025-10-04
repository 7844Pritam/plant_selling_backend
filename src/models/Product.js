import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: {type: String, required: true, trim: true},
  slug: { type: String, index: true },
  description: {type: String, default: ''},
  price: {type: Number, required: true, default: 0},
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  subcategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Subcategory' },
  stock: {type: Number, default: 0},
  metadata: { type: Object, default: {} }
}, { timestamps: true });

export default mongoose.model('Product', ProductSchema);
