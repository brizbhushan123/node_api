import { Router } from 'express';
import * as ctrl from '../../controllers/subscription.controller';
import { requireAuth, isAdmin } from '../../middlewares/auth.middleware';
import { validateBody } from '../../middlewares/validate.middleware';
import { createPlanSchema, buySubscriptionSchema } from '../../validators/subscription.validator';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.get('/', asyncHandler(ctrl.getPlans));
router.post('/', requireAuth, isAdmin, validateBody(createPlanSchema.shape.body), asyncHandler(ctrl.createPlan));
router.put('/:planId', requireAuth, isAdmin, asyncHandler(ctrl.updatePlan));
router.put('/update-status/:planId', requireAuth, isAdmin, asyncHandler(ctrl.updatePlanStatus));
router.get('/subscriber', requireAuth, isAdmin, asyncHandler(ctrl.getSubscribers));
router.post('/buy', requireAuth, validateBody(buySubscriptionSchema.shape.body), asyncHandler(ctrl.buySubscription));
router.post('/cancel', requireAuth, asyncHandler(ctrl.cancelSubscription));

export { router as subscriptionRouter };
