import { Router } from 'express';
import { validateBody } from '../../middlewares/validate.middleware';
import { contactUsSchema } from '../../validators/common.validator';
import { sendContactEmail } from '../../services/email.service';
import { successResponse } from '../../utils/response';
import { asyncHandler } from '../../utils/async-handler';
import { strictRateLimit } from '../../middlewares/rate-limit.middleware';

const router = Router();

router.post(
  '/contact-us',
  strictRateLimit,
  validateBody(contactUsSchema.shape.body),
  asyncHandler(async (req, res) => {
    await sendContactEmail(req.body);
    successResponse(res, {}, 'Your message has been sent. We will get back to you shortly.');
  }),
);

export { router as commonRouter };
