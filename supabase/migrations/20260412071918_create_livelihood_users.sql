
/*
  # Create Livelihood Recommendation System Tables

  ## New Tables
  - `livelihood_users`
    - `id` (uuid, primary key)
    - `name` (text) - Full name of the user
    - `age` (integer) - Age of the user
    - `education` (text) - Education level
    - `skill` (text) - Primary skill selected from dropdown
    - `resources` (text) - Available resources described by user
    - `recommendations` (jsonb) - Array of recommended livelihood options
    - `created_at` (timestamptz) - Registration timestamp

  ## Security
  - Enable RLS on `livelihood_users` table
  - Add policy for public insert (registration without auth)
  - Add policy for public select (dashboard view without auth)
*/

CREATE TABLE IF NOT EXISTS livelihood_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer NOT NULL CHECK (age >= 10 AND age <= 100),
  education text NOT NULL,
  skill text NOT NULL,
  resources text NOT NULL DEFAULT '',
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE livelihood_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register"
  ON livelihood_users
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view users for dashboard"
  ON livelihood_users
  FOR SELECT
  TO anon
  USING (true);
