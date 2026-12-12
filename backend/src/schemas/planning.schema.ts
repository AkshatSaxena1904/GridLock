import { z } from 'zod';

export const createProjectBodySchema = z.object({
  code: z.string().min(3).max(48).optional(),
  name: z.string().min(3).max(240),
  description: z.string().max(2000).default(''),
  interventionSummary: z.string().max(280).default(''),
  cityId: z.string().uuid('cityId must be a valid UUID'),
  locality: z.string().min(2).max(180),
  authority: z.string().min(2).max(220),
  tags: z.array(z.string().min(1).max(48)).max(12).default([]),
});

export const createScenarioBodySchema = z.object({
  projectId: z.string().uuid(),
  name: z.string().min(2).max(200),
  description: z.string().max(1500).default(''),
  isBaseline: z.boolean().default(false),
});

export const createInterventionBodySchema = z
  .object({
    scenarioId: z.string().uuid(),
    targetType: z.enum(['road', 'intersection']),
    roadId: z.string().uuid().nullable().optional(),
    intersectionId: z.string().uuid().nullable().optional(),
    targetName: z.string().min(2).max(240),
    type: z.enum([
      'bus_lane',
      'bus_signal_priority',
      'road_closure',
      'signal_timing',
      'speed_limit',
      'footpath_improvement',
      'junction_redesign',
      'road_widening',
      'one_way_conversion',
      'parking_restriction',
      'two_wheeler_auto_bay',
    ]),
    label: z.string().min(2).max(180),
    summary: z.string().max(500).default(''),
    enabled: z.boolean().default(true),
    estimatedCostInrLakhs: z.number().min(0).default(0),
    config: z.record(z.string(), z.unknown()),
  })
  .refine(
    (data) =>
      (data.targetType === 'road' && Boolean(data.roadId)) ||
      (data.targetType === 'intersection' && Boolean(data.intersectionId)),
    {
      message: 'roadId is required when targetType is road, intersectionId when intersection',
      path: ['targetType'],
    }
  );

export const triggerSimulationBodySchema = z.object({
  projectId: z.string().uuid(),
  scenarioId: z.string().uuid(),
  timeOfDayMinutes: z.number().int().min(0).max(1439).default(570),
  options: z
    .object({
      maxIterations: z.number().int().min(10).max(5000).optional(),
      convergenceTolerance: z.number().positive().max(0.5).optional(),
      includeHourlySweep: z.boolean().optional(),
    })
    .optional(),
});

export const createReportBodySchema = z.object({
  projectId: z.string().uuid(),
  assessmentId: z.string().uuid().optional(),
  title: z.string().min(3).max(240),
  format: z.enum(['json', 'pdf', 'geojson', 'csv']).default('json'),
});

export type CreateProjectDto = z.infer<typeof createProjectBodySchema>;
export type CreateScenarioDto = z.infer<typeof createScenarioBodySchema>;
export type CreateInterventionDto = z.infer<typeof createInterventionBodySchema>;
export type TriggerSimulationDto = z.infer<typeof triggerSimulationBodySchema>;
export type CreateReportDto = z.infer<typeof createReportBodySchema>;
