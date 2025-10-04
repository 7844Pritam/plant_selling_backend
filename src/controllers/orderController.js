import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    if(!items || !items.length) return res.status(400).json({ message: 'No items' });
    let total = 0;
    for(const it of items){
      const prod = await Product.findById(it.product);
      if(!prod) return res.status(400).json({ message: 'Invalid product ' + it.product });
      total += (prod.price * (it.qty || 1));
    }
    const order = new Order({ user: req.user._id, items, total });
    await order.save();
    res.json(order);
  } catch(err){ res.status(400).json({ message: err.message }); }
};

export const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.product user');
  if(!order) return res.status(404).json({ message: 'Not found' });
  if(order.user._id.toString() !== req.user._id.toString() && !['admin','superadmin'].includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json(order);
};

export const listOrders = async (req, res) => {
  const q = {};
  if(req.user.role === 'student') q.user = req.user._id;
  const orders = await Order.find(q).populate('user items.product').limit(200);
  res.json(orders);
};

export const updateStatus = async (req, res) => {
  const { status, note } = req.body;
  const order = await Order.findById(req.params.id);
  if(!order) return res.status(404).json({ message: 'Not found' });
  order.status = status || order.status;
  if(note) order.tracking.push({ status: order.status, note });
  await order.save();
  res.json(order);
};
