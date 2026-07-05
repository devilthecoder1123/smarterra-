import { z } from 'zod';
import { FIELD_CONDITION } from '@/shared/constants/fieldCondition';

export const assignTaskSchema = z.object({
  assignedOperatorId: z.string().min(1, 'Select an operator.'),
  instruction: z
    .string()
    .trim()
    .min(5, 'Describe what should be checked (at least 5 characters).')
    .max(500, 'Keep the instruction under 500 characters.'),
});

export const fieldSubmissionSchema = z.object({
  observedValue: z
    .string()
    .trim()
    .min(1, 'Record the measured or observed value.')
    .max(120, 'Keep the value under 120 characters.'),
  condition: z.nativeEnum(FIELD_CONDITION, {
    errorMap: () => ({ message: 'Select the observed condition.' }),
  }),
  notes: z.string().trim().max(1000, 'Keep notes under 1000 characters.').optional().default(''),
  comment: z.string().trim().max(500).optional().default(''),
  photoName: z.string().nullable().optional().default(null),
});
