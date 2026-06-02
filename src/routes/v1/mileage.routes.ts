import { Router } from 'express';
import * as ctrl from '../../controllers/mileage.controller';
import { requireAuth } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getMileages));
router.post('/', asyncHandler(ctrl.addMileage));
router.put('/', asyncHandler(ctrl.updateMileage));
router.post('/change-status', asyncHandler(ctrl.changeMileageStatus));
router.delete('/', asyncHandler(ctrl.deleteMileage));

export { router as mileageRouter };
