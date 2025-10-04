import mongoose from 'mongoose';

const OrderItem = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  qty: { type: Number, default: 1 },
  price: Number
}, { _id: false });

const TrackingSchema = new mongoose.Schema({
  status: String,
  note: String,
  at: { type: Date, default: Date.now }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [OrderItem],
  total: { type: Number, default: 0 },
  status: { type: String, enum: ['pending','confirmed','shipped','delivered','cancelled'], default: 'pending' },
  tracking: [TrackingSchema]
}, { timestamps: true });

export default mongoose.model('Order', OrderSchema);
