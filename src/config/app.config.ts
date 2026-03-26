import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  // z.coerce.number() handles string-to-number conversion cleanly in both zod v3 and v4
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
});

export type AppConfig = z.infer<typeof configSchema>;

export const validate = (config: Record<string, unknown>): AppConfig => {
  const result = configSchema.safeParse(config);
  if (!result.success) {
    // Use .issues (canonical in zod v4; .errors is a deprecated alias)
    const errors = result.error.issues
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join(', ');
    throw new Error(`Config validation error: ${errors}`);
  }
  return result.data;
};
