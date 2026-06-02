import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).optional(),
    lastName: z.string().optional(),
    phoneNumber: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    postalCode: z.string().optional(),
    gender: z.string().optional(),
    dob: z.string().optional(),
    organizationName: z.string().optional(),
    organizationRole: z.string().optional(),
    latitude: z.string().optional(),
    longitude: z.string().optional(),
    prefix_code: z.string().optional(),
  }),
});

export const deviceTokenSchema = z.object({
  body: z.object({
    deviceToken: z.string().min(1, 'Device token required'),
  }),
});

export type UpdateProfileDto = z.infer<typeof updateProfileSchema>['body'];
