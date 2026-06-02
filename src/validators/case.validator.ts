import { z } from 'zod';

export const createCaseSchema = z.object({
  body: z.object({
    caseTitle: z.string().min(1, 'Case title required').trim(),
    caseType: z.string().optional(),
    caseId: z.string().optional(),
    secondaryReportThreat: z.string().optional(),
    threatType: z.array(z.string()).optional().default([]),
    currentStep: z.number().int().min(1).optional().default(1),
    organizationAuthId: z.string().optional(),
    authId: z.string().optional(),
  }),
});

export const caseThreatenInfoSchema = z.object({
  body: z.object({
    caseId: z.string().min(1, 'Case ID required'),
    howThreaten: z.string().optional(),
    modeOfThreat: z.array(z.string()).optional().default([]),
    descriptionOfIncident: z.string().optional(),
    dateOfIncident: z.array(z.object({
      date: z.string().optional(),
      description: z.string().optional(),
    })).optional().default([]),
    currentStep: z.number().optional(),
  }),
});

export const caseInstigatorSchema = z.object({
  body: z.object({
    caseId: z.string().min(1, 'Case ID required'),
    instigatorName: z.string().optional(),
    instigatorContact: z.string().optional(),
    instigatorDOB: z.string().optional(),
    instigatoraddress: z.string().optional(),
    instigatorSocialInformation: z.string().optional(),
    currentStep: z.number().optional(),
  }),
});

export const caseVictimSchema = z.object({
  body: z.object({
    caseId: z.string().min(1, 'Case ID required'),
    victimName: z.string().optional(),
    victimContact: z.string().optional(),
    victimDOB: z.string().optional(),
    victimaddress: z.string().optional(),
    victimSocialInformation: z.string().optional(),
    currentStep: z.number().optional(),
  }),
});

export const caseNotesSchema = z.object({
  body: z.object({
    caseId: z.string().min(1, 'Case ID required'),
    notes: z.string().min(1, 'Notes required'),
    dateOfIncident: z.string().optional(),
  }),
});

export const withdrawCaseSchema = z.object({
  body: z.object({
    caseId: z.string().min(1, 'Case ID required'),
    withdrawRemark: z.string().optional(),
  }),
});

export type CreateCaseDto = z.infer<typeof createCaseSchema>['body'];
