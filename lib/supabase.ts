import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

// This client initialization is now safer and won't crash the UI if env vars are missing.
// However, real authentication will require valid credentials in .env.local.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
