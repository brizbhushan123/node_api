import mongoose, { Document, Schema, Model, Types } from 'mongoose';

export interface INotification {
  authId: Types.ObjectId;
  organizationAuthId: Types.ObjectId;
  notificationType: string;
  message: string;
  caseId?: Types.ObjectId;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface INotificationDocument extends INotification, Document {}

const notificationSchema = new Schema<INotificationDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    organizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth' },
    notificationType: { type: String, required: true },
    message: { type: String, required: true },
    caseId: { type: Schema.Types.ObjectId, ref: 'register_case' },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true, collection: 'notification' },
);

notificationSchema.index({ authId: 1, isRead: 1 });

export const NotificationModel: Model<INotificationDocument> = mongoose.model<INotificationDocument>(
  'notification',
  notificationSchema,
);
