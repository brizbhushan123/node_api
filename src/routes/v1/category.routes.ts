import { Router } from 'express';
import * as ctrl from '../../controllers/category.controller';
import { requireAuth, isAdmin } from '../../middlewares/auth.middleware';
import { categoryUpload } from '../../config/multer';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

// Categories
router.get('/categories', asyncHandler(ctrl.getCategories));
router.post('/categories', requireAuth, isAdmin, categoryUpload.single('image'), asyncHandler(ctrl.createCategory));
router.put('/categories', requireAuth, asyncHandler(ctrl.updateCategory));
router.delete('/categories/:categoryId', requireAuth, isAdmin, asyncHandler(ctrl.deleteCategory));

// Threat Types
router.get('/threat-types', asyncHandler(ctrl.getThreatTypes));
router.post('/threat-types', requireAuth, isAdmin, asyncHandler(ctrl.createThreatType));
router.put('/threat-types', requireAuth, asyncHandler(ctrl.updateThreatType));
router.delete('/threat-types/:threatId', requireAuth, isAdmin, asyncHandler(ctrl.deleteThreatType));

export { router as categoryRouter };
