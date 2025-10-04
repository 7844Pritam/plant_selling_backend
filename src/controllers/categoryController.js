import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';

export const createCategory = async (req, res) => {
  try {
    const cat = new Category(req.body);
    await cat.save();
    res.json(cat);
  } catch(err){ res.status(400).json({ message: err.message }); }
};

export const listCategories = async (req, res) => {
  const cats = await Category.find().sort('name');
  res.json(cats);
};

export const createSubcategory = async (req, res) => {
  try {
    const sub = new Subcategory(req.body);
    await sub.save();
    res.json(sub);
  } catch(err){ res.status(400).json({ message: err.message }); }
};

export const listSubcategories = async (req, res) => {
  const subs = await Subcategory.find().populate('category').sort('name');
  res.json(subs);
};
