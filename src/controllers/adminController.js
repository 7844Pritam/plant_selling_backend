import User from '../models/User.js';

export const listUsers = async (req, res) => {
  const users = await User.find().limit(500).select('-password');
  res.json(users);
};

export const updateRole = async (req, res) => {
  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({ message: 'Not found' });
  user.role = req.body.role || user.role;
  await user.save();
  res.json(user);
};
