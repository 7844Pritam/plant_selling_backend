import express from 'express';
import { check } from 'express-validator';
import auth from '../middleware/auth.js';
import * as ctrl from '../controllers/authController.js';

const router = express.Router();

router.post('/register', [
  check('name').notEmpty(),
  check('email').isEmail(),
  check('password').isLength({ min: 6 })
], ctrl.register);

router.post('/login', ctrl.login);
router.get('/me', auth, ctrl.me);

export default router;
