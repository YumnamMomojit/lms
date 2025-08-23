-- Create the companions table
CREATE TABLE companions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  style TEXT NOT NULL,
  voice TEXT NOT NULL,
  duration INTEGER NOT NULL
);

-- Create the session_history table
CREATE TABLE session_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  user_id UUID NOT NULL,
  companion_id UUID NOT NULL REFERENCES companions(id) ON DELETE CASCADE
);

-- Enable Row Level Security (RLS) for the tables
ALTER TABLE companions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_history ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for the companions table
CREATE POLICY "Allow read access to all users" ON companions FOR SELECT USING (true);
CREATE POLICY "Allow insert access for authenticated users" ON companions FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow update access for owner" ON companions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Allow delete access for owner" ON companions FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for the session_history table
CREATE POLICY "Allow read access for owner" ON session_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow insert access for authenticated users" ON session_history FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow delete access for owner" ON session_history FOR DELETE USING (auth.uid() = user_id);
