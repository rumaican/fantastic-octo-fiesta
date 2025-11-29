import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Database } from '../../shared/types';
import { env } from '../../shared/config/env';

// Initialize Supabase client only if credentials are provided
let supabase: SupabaseClient<Database> | null = null;

if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
  try {
    supabase = createClient<Database>(
      env.VITE_SUPABASE_URL,
      env.VITE_SUPABASE_ANON_KEY,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      }
    );
  } catch (error) {
    console.warn('Failed to initialize Supabase client:', error);
  }
} else {
  console.warn('Supabase credentials not configured. Cloud features will be disabled.');
}

// Export a getter function to ensure we always return a client (even if null)
export { supabase };

