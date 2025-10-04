/*
Seed script for development.
Run with: npm run seed
*/
import 'dotenv/config';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

async function seed(){
  await connectDB();
  await User.deleteMany({});
  const superadmin = new User({ name: 'Super Admin', email: process.env.ADMIN_EMAIL || 'superadmin@example.com', password: 'Admin#123', role: 'superadmin' });
  const admin = new User({ name: 'Admin', email: 'admin@example.com', password: 'Admin#123', role: 'admin' });
  const student = new User({ name: 'Student', email: 'student@example.com', password: 'student123', role: 'student' });
  await superadmin.save(); await admin.save(); await student.save();
  await Category.deleteMany({});
  const c1 = new Category({ name: 'Indoor Plants', description: 'Plants for indoors' });
  const c2 = new Category({ name: 'Outdoor Plants', description: 'Plants for outdoors' });
  await c1.save(); await c2.save();
  await Product.deleteMany({});
  await new Product({ title: 'Aloe Vera', price: 199, category: c1._id, stock: 20 }).save();
  await new Product({ title: 'Rose Plant', price: 299, category: c2._id, stock: 15 }).save();
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
