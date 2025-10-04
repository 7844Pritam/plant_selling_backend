import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { sign } from '../utils/jwt.js';

export const register = async (req, res) => {
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ message: 'Email already registered' });
    user = new User({ name, email, password });
    await user.save();
    const token = sign(user);
    res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
  } catch(err){
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = sign(user);
    res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
  } catch(err){
    res.status(500).json({ message: err.message });
  }
};

export const me = async (req, res) => {
  res.json({ user: req.user });
};
