import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import * as ctrl from '../controllers/categoryController.js';

const router = express.Router();

router.get('/', ctrl.listCategories);
router.post('/', auth, role(['admin','superadmin']), ctrl.createCategory);

router.get('/sub', ctrl.listSubcategories);
router.post('/sub', auth, role(['admin','superadmin']), ctrl.createSubcategory);

export default router;
