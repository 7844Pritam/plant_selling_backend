import Product from '../models/Product.js';

export const createProduct = async (req, res) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.json(p);
  } catch(err){ res.status(400).json({ message: err.message }); }
};

export const listProducts = async (req, res) => {
  const q = {};
  if(req.query.category) q.category = req.query.category;
  const products = await Product.find(q).populate('category subcategory').limit(100);
  res.json(products);
};

export const getProduct = async (req, res) => {
  const p = await Product.findById(req.params.id).populate('category subcategory');
  if(!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
};
