import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || supabaseUrl === 'https://your-project-id.supabase.co') {
  console.warn(
    'Supabase URL not configured. Copy .env.example to .env and set your project values.',
  );
}

if (!supabaseAnonKey || supabaseAnonKey === 'your-anon-key-here') {
  console.warn(
    'Supabase anon key not configured. Copy .env.example to .env and set your project values.',
  );
}

export const supabase = createClient(
  supabaseUrl || 'http://localhost:54321',
  supabaseAnonKey || 'placeholder-key',
);
