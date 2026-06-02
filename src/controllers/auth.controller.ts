import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { successResponse, createdResponse } from '../utils/response';
import { Messages } from '../constants/messages';

export async function signUp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await authService.signUp(req.body, req.hostname);
    createdResponse(res, data, Messages.AUTH_SIGNUP_SUCCESS);
  } catch (err) { next(err); }
}

export async function signIn(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await authService.signIn(req.body);
    successResponse(res, data, Messages.AUTH_SIGNIN_SUCCESS);
  } catch (err) { next(err); }
}

export async function verifyEmail(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await authService.verifyEmail(req.params.token);
    successResponse(res, {}, Messages.AUTH_EMAIL_VERIFIED);
  } catch (err) { next(err); }
}

export async function verifyOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await authService.verifyOtp(req.body.email, req.body.otp);
    successResponse(res, data, Messages.AUTH_OTP_VERIFIED);
  } catch (err) { next(err); }
}

export async function resendOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await authService.resendOtp(req.body.email, req.hostname);
    successResponse(res, {}, Messages.AUTH_OTP_SENT);
  } catch (err) { next(err); }
}

export async function sendEmailOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const otp = await authService.sendEmailOtp(req.body.email, req.hostname);
    successResponse(res, { otp }, Messages.AUTH_OTP_SENT);
  } catch (err) { next(err); }
}

export async function changePassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await authService.changePassword(String(req.payload!.authId), req.body.oldPassword, req.body.newPassword);
    successResponse(res, {}, Messages.AUTH_PASSWORD_CHANGED);
  } catch (err) { next(err); }
}

export async function forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await authService.forgotPassword(req.body.email, req.hostname);
    successResponse(res, {}, Messages.AUTH_PASSWORD_RESET_SENT);
  } catch (err) { next(err); }
}

export async function setupNewPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await authService.setupNewPassword(req.body.token, req.body.newPassword);
    successResponse(res, {}, Messages.AUTH_PASSWORD_RESET);
  } catch (err) { next(err); }
}
