import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Persist the session in localStorage and refresh the access token
    // automatically, so a user stays logged in across refreshes/restarts.
    persistSession: true,
    autoRefreshToken: true,
  },
});

export async function fetchChapterMedia() {
  const { data, error } = await supabase
    .from('chapter_media')
    .select('*')
    .order('chapter_number', { ascending: true });

  if (error) {
    console.error('Failed to fetch chapter media:', error.message);
    return {};
  }

  // Convert array to map keyed by chapter_number
  const map = {};
  data.forEach((row) => {
    map[row.chapter_number] = {
      videoId: row.video_id,
      titleEn: row.title_en,
    };
  });
  return map;
}
