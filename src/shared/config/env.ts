import { z } from 'zod';

const envSchema = z.object({
  VITE_SUPABASE_URL: z.string().optional(),
  VITE_SUPABASE_ANON_KEY: z.string().optional(),
  VITE_GEMINI_API_KEY: z.string().optional(),
  VITE_APP_URL: z.string().optional().default('http://localhost:3000'),
  VITE_ENABLE_ANALYTICS: z.string().optional().transform((val) => val === 'true').default('false'),
  MODE: z.enum(['development', 'production', 'test']).optional().default('development'),
});

type Env = z.infer<typeof envSchema>;

function getEnv(): Env {
  const parsed = envSchema.safeParse({
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || '',
    VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    VITE_GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY || '',
    VITE_APP_URL: import.meta.env.VITE_APP_URL || 'http://localhost:3000',
    VITE_ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS || 'false',
    MODE: import.meta.env.MODE || 'development',
  });

  if (!parsed.success) {
    console.warn('⚠️ Environment validation warnings:', parsed.error.flatten().fieldErrors);
    // Return defaults instead of throwing
    return {
      VITE_SUPABASE_URL: '',
      VITE_SUPABASE_ANON_KEY: '',
      VITE_GEMINI_API_KEY: '',
      VITE_APP_URL: 'http://localhost:3000',
      VITE_ENABLE_ANALYTICS: false,
      MODE: 'development',
    };
  }

  return parsed.data;
}

export const env = getEnv();

