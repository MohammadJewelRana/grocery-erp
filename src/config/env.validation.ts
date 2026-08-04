import { z } from 'zod';

const envSchema = z.object({
  APP_NAME: z.string().min(1),

  NODE_ENV: z.enum(['development', 'production', 'test']),

  PORT: z.coerce.number().default(5000),

  DATABASE_URL: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(1),
  JWT_REFRESH_SECRET: z.string().min(1),

  JWT_ACCESS_EXPIRES_IN: z.string().min(1),
  JWT_REFRESH_EXPIRES_IN: z.string().min(1),

  SWAGGER_USERNAME: z.string().min(1),
  SWAGGER_PASSWORD: z.string().min(1),

  CLOUDINARY_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),
});

export type Env = z.infer<typeof envSchema>;

export function validate(config: Record<string, unknown>) {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    console.error('\n❌ Environment Validation Failed\n');

    result.error.issues.forEach((issue) => {
      console.error(`• ${issue.path.join('.')}: ${issue.message}`);
    });

    throw new Error('Invalid environment variables.');
  }

  return result.data;
}