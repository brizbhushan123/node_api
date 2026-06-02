import { Request, Response, NextFunction } from 'express';
import * as profileService from '../services/profile.service';
import { successResponse } from '../utils/response';
import { Messages } from '../constants/messages';

export async function getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await profileService.getProfile(String(req.payload!.authId));
    successResponse(res, data, Messages.PROFILE_FETCHED);
  } catch (err) { next(err); }
}

export async function updateProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await profileService.updateProfile(String(req.payload!.authId), req.body);
    successResponse(res, {}, Messages.PROFILE_UPDATED);
  } catch (err) { next(err); }
}

export async function updateProfilePicture(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const filename = req.file?.filename;
    if (!filename) { res.status(400).json({ status: false, message: 'No file uploaded' }); return; }
    const profilePic = await profileService.updateProfilePicture(String(req.payload!.authId), filename);
    successResponse(res, { profilePic }, Messages.PROFILE_PICTURE_UPDATED);
  } catch (err) { next(err); }
}

export async function updateDeviceToken(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await profileService.updateDeviceToken(String(req.payload!.authId), req.body.deviceToken);
    successResponse(res, {}, 'Device token updated');
  } catch (err) { next(err); }
}

export async function logout(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await profileService.logout(String(req.payload!.authId));
    successResponse(res, {}, Messages.AUTH_SIGNOUT_SUCCESS);
  } catch (err) { next(err); }
}

export async function deleteAccount(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await profileService.deleteAccount(String(req.payload!.authId));
    successResponse(res, {}, Messages.PROFILE_DELETED);
  } catch (err) { next(err); }
}

export async function getSubscriptionInfo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await profileService.getSubscriptionInfo(req.payload!);
    successResponse(res, data);
  } catch (err) { next(err); }
}
