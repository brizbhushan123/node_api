import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.middleware';
import { NotificationModel } from '../../models/notification.model';
import { successResponse } from '../../utils/response';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const notifications = await NotificationModel.find({ authId: req.payload!.authId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    successResponse(res, notifications);
  }),
);

router.put(
  '/mark-read',
  asyncHandler(async (req, res) => {
    await NotificationModel.updateMany({ authId: req.payload!.authId }, { isRead: true });
    successResponse(res, {}, 'Notifications marked as read');
  }),
);

export { router as notificationRouter };
