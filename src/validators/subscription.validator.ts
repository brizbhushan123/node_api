import { z } from 'zod';

export const createPlanSchema = z.object({
  body: z.object({
    planName: z.string().min(1, 'Plan name required'),
    monthlyAmount: z.number().min(0),
    yearlyAmount: z.number().min(0).optional(),
    perUserAmount: z.number().min(0).optional(),
    numberOfCompanyUsers: z.number().int().min(0).default(0),
    numberOfEmployeeUsers: z.number().int().min(0).default(0),
    isAccessCaseModule: z.boolean().default(true),
    isAccessThreatModule: z.boolean().default(false),
    isOrganizationPlan: z.boolean().default(false),
    isTrail: z.boolean().default(false),
    trailDays: z.number().int().min(0).optional(),
  }),
});

export const buySubscriptionSchema = z.object({
  body: z.object({
    planId: z.string().min(1, 'Plan ID required'),
    tokenId: z.string().optional(),
    paymentMethod: z.enum(['Stripe', 'PayPal']).default('Stripe'),
    trialDays: z.number().int().min(0).optional(),
  }),
});

export type CreatePlanDto = z.infer<typeof createPlanSchema>['body'];
export type BuySubscriptionDto = z.infer<typeof buySubscriptionSchema>['body'];
