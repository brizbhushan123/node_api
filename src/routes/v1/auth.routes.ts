import { Router } from 'express';
import * as ctrl from '../../controllers/auth.controller';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validateBody } from '../../middlewares/validate.middleware';
import { authRateLimit } from '../../middlewares/rate-limit.middleware';
import {
  signUpSchema, signInSchema, forgotPasswordSchema,
  changePasswordSchema, setupNewPasswordSchema, verifyOtpSchema, resendOtpSchema,
} from '../../validators/auth.validator';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.post('/sign-up', authRateLimit, validateBody(signUpSchema.shape.body), asyncHandler(ctrl.signUp));
router.post('/sign-in', authRateLimit, validateBody(signInSchema.shape.body), asyncHandler(ctrl.signIn));
router.post('/forgot-password', authRateLimit, validateBody(forgotPasswordSchema.shape.body), asyncHandler(ctrl.forgotPassword));
router.post('/setup-new-password', validateBody(setupNewPasswordSchema.shape.body), asyncHandler(ctrl.setupNewPassword));
router.post('/verify-otp', validateBody(verifyOtpSchema.shape.body), asyncHandler(ctrl.verifyOtp));
router.post('/resend-otp', validateBody(resendOtpSchema.shape.body), asyncHandler(ctrl.resendOtp));
router.post('/send-email-otp', asyncHandler(ctrl.sendEmailOtp));
router.get('/verify-email/:token', asyncHandler(ctrl.verifyEmail));
router.post('/change-password', requireAuth, validateBody(changePasswordSchema.shape.body), asyncHandler(ctrl.changePassword));

export { router as authRouter };
