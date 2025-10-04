import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import * as ctrl from '../controllers/productController.js';

const router = express.Router();

router.get('/', ctrl.listProducts);
router.get('/:id', ctrl.getProduct);
router.post('/', auth, role(['admin','superadmin']), ctrl.createProduct);

export default router;
