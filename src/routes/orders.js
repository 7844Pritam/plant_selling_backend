import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import * as ctrl from '../controllers/orderController.js';

const router = express.Router();

router.post('/', auth, ctrl.createOrder);
router.get('/', auth, ctrl.listOrders);
router.get('/:id', auth, ctrl.getOrder);
router.patch('/:id/status', auth, role(['admin','superadmin']), ctrl.updateStatus);

export default router;
