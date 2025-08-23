import { createClient } from '@supabase/supabase-js';
import { auth } from '@clerk/nextjs/server';

// This function creates a new Supabase client with the user's access token.
export const getSupabaseClient = async () => {
  const { getToken } = auth();

  const supabaseAccessToken = await getToken({ template: 'supabase' });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: {
      headers: {
        Authorization: `Bearer ${supabaseAccessToken}`,
      },
    },
  });

  return supabase;
};
