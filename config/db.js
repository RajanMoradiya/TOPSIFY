import { createClient } from '@supabase/supabase-js';

const db = createClient(
  'https://cytuquironecokuctcrq.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN5dHVxdWlyb25lY29rdWN0Y3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NDczMTksImV4cCI6MjA3MjAyMzMxOX0.ABGMSwgxvY0Nc-01EEJ5S1ZBdw1KaSrQ5dDS7lbD3K0'
);
export default db;
