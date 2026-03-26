import { z } from 'zod';

const configSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .default('3000'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
});

export type AppConfig = z.infer<typeof configSchema>;

export const validate = (config: Record<string, unknown>): AppConfig => {
  const result = configSchema.safeParse(config);
  if (!result.success) {
    const errors = result.error.errors
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join(', ');
    throw new Error(`Config validation error: ${errors}`);
  }
  return result.data;
};
