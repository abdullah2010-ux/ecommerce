import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'YOUR_SUPABASE_URL' && 
  supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY'
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function getUserProfile(userId: string, email?: string) {
  if (!supabase) return null;
  try {
    if (userId) {
      // 1. Check profiles where id = userId
      const { data: byId } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();
      if (byId) return byId;

      // 2. Check profiles where user_id = userId
      const { data: byUserId } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      if (byUserId) return byUserId;
    }

    // 3. Check profiles where email = email
    if (email) {
      const { data: byEmail } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .maybeSingle();
      if (byEmail) return byEmail;
    }
  } catch (err) {
    console.warn('Error querying profiles table:', err);
  }
  return null;
}

export async function checkIsAdmin(userId?: string): Promise<boolean> {
  if (!supabase) return false;
  let targetId = userId;
  if (!targetId) {
    const { data: { session } } = await supabase.auth.getSession();
    targetId = session?.user?.id;
  }
  if (!targetId) return false;

  const profile = await getUserProfile(targetId);
  return profile?.role === 'admin';
}
