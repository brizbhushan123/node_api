import { z } from 'zod';

const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');
const emailSchema = z.string().email('Invalid email address').toLowerCase();

export const signUpSchema = z.object({
  body: z.object({
    firstName: z.string().min(1, 'First name required').trim(),
    lastName: z.string().optional().default(''),
    email: emailSchema,
    password: passwordSchema,
    role: z.enum(['employee', 'company_user', 'organization']).default('employee'),
    organizationCode: z.string().min(1, 'Organisation code required'),
    organizationName: z.string().optional(),
    phoneNumber: z.string().optional(),
    latitude: z.string().optional(),
    longitude: z.string().optional(),
  }),
});

export const signInSchema = z.object({
  body: z.object({
    email: emailSchema,
    password: z.string().min(1, 'Password required'),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: emailSchema,
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    oldPassword: z.string().min(1, 'Old password required'),
    newPassword: passwordSchema,
  }),
});

export const setupNewPasswordSchema = z.object({
  body: z.object({
    token: z.string().min(1, 'Token required'),
    newPassword: passwordSchema,
  }),
});

export const verifyOtpSchema = z.object({
  body: z.object({
    email: emailSchema,
    otp: z.string().length(6, 'OTP must be 6 digits'),
  }),
});

export const resendOtpSchema = z.object({
  body: z.object({
    email: emailSchema,
  }),
});

export type SignUpDto = z.infer<typeof signUpSchema>['body'];
export type SignInDto = z.infer<typeof signInSchema>['body'];
export type ForgotPasswordDto = z.infer<typeof forgotPasswordSchema>['body'];
export type ChangePasswordDto = z.infer<typeof changePasswordSchema>['body'];
export type SetupNewPasswordDto = z.infer<typeof setupNewPasswordSchema>['body'];
export type VerifyOtpDto = z.infer<typeof verifyOtpSchema>['body'];
