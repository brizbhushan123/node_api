import { Router } from 'express';
import * as ctrl from '../../controllers/dashboard.controller';
import { requireAuth, isAdmin } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getUserStats));
router.get('/admin-stats', isAdmin, asyncHandler(ctrl.getAdminStats));
router.get('/case-stats', asyncHandler(ctrl.getCaseStats));

export { router as dashboardRouter };
