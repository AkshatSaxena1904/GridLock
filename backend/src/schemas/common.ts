import { z } from 'zod';
import { ValidationError } from '../utils/errors.js';

export const uuidParamSchema = z.object({
  id: z.string().uuid('Must be a valid UUID'),
});

export const paginationQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(25),
  offset: z.coerce.number().int().min(0).default(0),
});

export const cityFilterQuerySchema = paginationQuerySchema.extend({
  cityId: z.string().uuid().optional(),
  locality: z.string().min(1).max(160).optional(),
  bbox: z
    .string()
    .regex(
      /^-?\d+(\.\d+)?,-?\d+(\.\d+)?,-?\d+(\.\d+)?,-?\d+(\.\d+)?$/,
      'bbox must be minLng,minLat,maxLng,maxLat'
    )
    .optional(),
});

/**
 * Validates any request payload (body, query, params) using a Zod schema
 * and throws a structured ValidationError on failure.
 */
export function parseOrThrow<S extends z.ZodTypeAny>(
  schema: S,
  input: unknown
): z.output<S> {
  const result = schema.safeParse(input);
  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.') || undefined,
      message: issue.message,
    }));
    throw new ValidationError('Request validation failed', details);
  }
  return result.data;
}
