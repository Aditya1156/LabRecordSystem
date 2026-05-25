import { z } from 'zod';

export const studentSchema = z.object({
  usn: z
    .string()
    .min(1, 'USN is required')
    .min(3, 'USN must be at least 3 characters')
    .max(20, 'USN must not exceed 20 characters')
    .regex(/^[A-Z0-9]+$/, 'USN must contain only uppercase letters and numbers'),
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must not exceed 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces'),
});

export const experimentSchema = z.object({
  name: z
    .string()
    .min(1, 'Experiment name is required')
    .min(3, 'Experiment name must be at least 3 characters')
    .max(100, 'Experiment name must not exceed 100 characters'),
  description: z
    .string()
    .max(500, 'Description must not exceed 500 characters')
    .optional(),
});

export const marksSchema = z.object({
  writeUp: z
    .number()
    .min(0, 'Write-up marks must be at least 0')
    .max(100, 'Write-up marks must not exceed 100'),
  execution: z
    .number()
    .min(0, 'Execution marks must be at least 0')
    .max(100, 'Execution marks must not exceed 100'),
  viva: z
    .number()
    .min(0, 'Viva marks must be at least 0')
    .max(100, 'Viva marks must not exceed 100'),
}).refine((data) => {
  const total = data.writeUp + data.execution + data.viva;
  return total <= 100;
}, {
  message: 'Total marks must not exceed 100',
  path: ['total'],
});

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(4, 'Password must be at least 4 characters'),
});

export type StudentFormData = z.infer<typeof studentSchema>;
export type ExperimentFormData = z.infer<typeof experimentSchema>;
export type MarksFormData = z.infer<typeof marksSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
