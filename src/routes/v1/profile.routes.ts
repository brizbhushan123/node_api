import { Router } from 'express';
import * as ctrl from '../../controllers/profile.controller';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validateBody } from '../../middlewares/validate.middleware';
import { updateProfileSchema, deviceTokenSchema } from '../../validators/profile.validator';
import { profileUpload } from '../../config/multer';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getProfile));
router.put('/', validateBody(updateProfileSchema.shape.body), asyncHandler(ctrl.updateProfile));
router.put('/device-token', validateBody(deviceTokenSchema.shape.body), asyncHandler(ctrl.updateDeviceToken));
router.put('/picture', profileUpload.single('profileImage'), asyncHandler(ctrl.updateProfilePicture));
router.get('/logout', asyncHandler(ctrl.logout));
router.get('/subscription-info', asyncHandler(ctrl.getSubscriptionInfo));
router.delete('/', asyncHandler(ctrl.deleteAccount));

export { router as profileRouter };
