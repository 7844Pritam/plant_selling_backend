import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import * as ctrl from '../controllers/adminController.js';

const router = express.Router();

router.get('/users', auth, role(['admin','superadmin']), ctrl.listUsers);
router.patch('/users/:id/role', auth, role(['superadmin']), ctrl.updateRole);

export default router;
