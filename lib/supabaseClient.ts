import { createClient } from '@supabase/supabase-js';

// Use environment variables for production security.
// In Vite, these must start with VITE_
const env = import.meta.env || {} as any;
const supabaseUrl = env.VITE_SUPABASE_URL;
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY;

// Check if keys are actually set to non-default values
export const isSupabaseConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-project.supabase.co' &&
  !supabaseUrl.includes('your-project');

// Use placeholder if not configured to prevent crash during initialization, 
// but isSupabaseConfigured flag should be checked before making calls.
const clientUrl = isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co';
const clientKey = isSupabaseConfigured ? supabaseAnonKey : 'placeholder';

export const supabase = createClient(clientUrl, clientKey);