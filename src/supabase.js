import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://bxxeckvhkqqjoonsnugs.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4eGVja3Zoa3Fxam9vbnNudWdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyOTc0MTMsImV4cCI6MjA4OTg3MzQxM30.KVKGv0Rx7mSmeENZpAJb5hERS66YSf6U8vv-6eY4l3w';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);