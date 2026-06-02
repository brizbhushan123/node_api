import { z } from 'zod';

export const paginationSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.string().optional(),
    order: z.enum(['asc', 'desc']).default('desc'),
  }),
});

export const mongoIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid ID format'),
  }),
});

export const contactUsSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name required'),
    email: z.string().email('Invalid email'),
    organizationName: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
  }),
});

export const categorySchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name required'),
    remark: z.string().optional(),
    status: z.number().int().default(1),
  }),
});

export const expenseSchema = z.object({
  body: z.object({
    amount: z.coerce.number().min(0, 'Amount must be positive'),
    description: z.string().optional(),
    caseId: z.string().optional(),
  }),
});

export const mileageSchema = z.object({
  body: z.object({
    tripDate: z.string().optional(),
    fromAddress: z.string().optional(),
    toAddress: z.string().optional(),
    milesDrivenMiles: z.coerce.number().min(0).optional(),
    standardMileageRate: z.coerce.number().min(0).optional(),
    parkingCharge: z.coerce.number().min(0).optional(),
    tollCharge: z.coerce.number().min(0).optional(),
    caseId: z.string().optional(),
    mileageType: z.string().optional(),
  }),
});

export const todoSchema = z.object({
  body: z.object({
    description: z.string().min(1, 'Description required'),
    dateOfTodo: z.string().optional(),
    caseId: z.string().optional(),
  }),
});
