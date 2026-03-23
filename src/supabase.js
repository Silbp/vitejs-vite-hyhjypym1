import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://bxxeckvhkqqjoonsnugs.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ewdCb7KfyTvyoqL8hEvdBg_f2A9giXR';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
