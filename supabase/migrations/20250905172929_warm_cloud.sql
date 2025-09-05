/*
# Notes App Database Schema

1. New Tables
  - `notes`
    - `id` (uuid, primary key)
    - `title` (text, not null)
    - `content` (text, not null) 
    - `owner_id` (uuid, foreign key to auth.users)
    - `public_id` (uuid, unique, for sharing)
    - `is_public` (boolean, default false)
    - `created_at` (timestamptz)
    - `updated_at` (timestamptz)

2. Security
  - Enable RLS on `notes` table
  - Policy for authenticated users to manage their own notes
  - Policy for public access to shared notes via public_id

3. Indexes
  - Index on owner_id for fast user note queries
  - Index on public_id for fast public note access
*/

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  owner_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  public_id uuid UNIQUE DEFAULT gen_random_uuid(),
  is_public boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Policy: Users can manage their own notes
CREATE POLICY "Users can manage own notes"
  ON notes
  FOR ALL
  TO authenticated
  USING (auth.uid() = owner_id);

-- Policy: Public access to shared notes
CREATE POLICY "Public access to shared notes"
  ON notes
  FOR SELECT
  TO anon, authenticated
  USING (is_public = true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS notes_owner_id_idx ON notes(owner_id);
CREATE INDEX IF NOT EXISTS notes_public_id_idx ON notes(public_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_notes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_notes_updated_at ON notes;
CREATE TRIGGER update_notes_updated_at
  BEFORE UPDATE ON notes
  FOR EACH ROW
  EXECUTE FUNCTION update_notes_updated_at();