import { NotificationModel } from '../models/notification.model';
import { logger } from '../config/logger';
import { Types } from 'mongoose';

let firebaseAdmin: typeof import('firebase-admin') | null = null;

async function getFirebaseAdmin() {
  if (!firebaseAdmin) {
    const { env } = await import('../config/env');
    if (!env.FIREBASE_PROJECT_ID) return null;
    const admin = await import('firebase-admin');
    if (!admin.default.apps.length) {
      admin.default.initializeApp({
        credential: admin.default.credential.cert({
          projectId: env.FIREBASE_PROJECT_ID,
          clientEmail: env.FIREBASE_CLIENT_EMAIL,
          privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
      });
    }
    firebaseAdmin = admin.default as unknown as typeof import('firebase-admin');
  }
  return firebaseAdmin;
}

export async function sendPushNotification(
  deviceToken: string,
  title: string,
  body: string,
  data?: Record<string, string>,
): Promise<void> {
  try {
    const admin = await getFirebaseAdmin();
    if (!admin) return;
    await (admin as { messaging(): { send(msg: unknown): Promise<unknown> } }).messaging().send({
      token: deviceToken,
      notification: { title, body },
      data,
    });
  } catch (err) {
    logger.error('Push notification failed', { err });
  }
}

export async function createNotification(
  authId: string | Types.ObjectId,
  organizationAuthId: string | Types.ObjectId,
  notificationType: string,
  message: string,
  caseId?: string | Types.ObjectId,
): Promise<void> {
  try {
    await NotificationModel.create({
      authId,
      organizationAuthId,
      notificationType,
      message,
      caseId,
    });
  } catch (err) {
    logger.error('Failed to create notification', { err });
  }
}
