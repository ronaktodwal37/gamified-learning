/*
  # Pathbound - Gamified Learning Platform Schema

  ## New Tables
  
  ### `user_profiles`
  - `id` (uuid, references auth.users)
  - `username` (text, unique)
  - `total_xp` (integer, default 0)
  - `level` (integer, default 1)
  - `current_streak` (integer, default 0)
  - `longest_streak` (integer, default 0)
  - `last_activity` (timestamptz)
  - `avatar_url` (text)
  - `created_at` (timestamptz)
  
  ### `learning_paths`
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `icon` (text)
  - `difficulty` (text)
  - `estimated_hours` (integer)
  - `color` (text)
  - `order_index` (integer)
  - `created_at` (timestamptz)
  
  ### `challenges`
  - `id` (uuid, primary key)
  - `path_id` (uuid, references learning_paths)
  - `title` (text)
  - `description` (text)
  - `difficulty` (text)
  - `xp_reward` (integer)
  - `level_required` (integer)
  - `order_index` (integer)
  - `content` (jsonb)
  - `created_at` (timestamptz)
  
  ### `user_progress`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references user_profiles)
  - `challenge_id` (uuid, references challenges)
  - `path_id` (uuid, references learning_paths)
  - `status` (text)
  - `score` (integer)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)
  
  ### `achievements`
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `icon` (text)
  - `xp_requirement` (integer)
  - `badge_color` (text)
  - `created_at` (timestamptz)
  
  ### `user_achievements`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references user_profiles)
  - `achievement_id` (uuid, references achievements)
  - `earned_at` (timestamptz)
  
  ## Security
  - Enable RLS on all tables
  - Users can read their own profile and progress
  - Users can read all learning paths, challenges, and achievements
  - Users can insert/update their own progress
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  total_xp integer DEFAULT 0,
  level integer DEFAULT 1,
  current_streak integer DEFAULT 0,
  longest_streak integer DEFAULT 0,
  last_activity timestamptz DEFAULT now(),
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create learning_paths table
CREATE TABLE IF NOT EXISTS learning_paths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  difficulty text NOT NULL,
  estimated_hours integer DEFAULT 0,
  color text DEFAULT '#00ff00',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view learning paths"
  ON learning_paths FOR SELECT
  TO authenticated
  USING (true);

-- Create challenges table
CREATE TABLE IF NOT EXISTS challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path_id uuid REFERENCES learning_paths ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  difficulty text NOT NULL,
  xp_reward integer DEFAULT 0,
  level_required integer DEFAULT 1,
  order_index integer DEFAULT 0,
  content jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view challenges"
  ON challenges FOR SELECT
  TO authenticated
  USING (true);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles ON DELETE CASCADE,
  challenge_id uuid REFERENCES challenges ON DELETE CASCADE,
  path_id uuid REFERENCES learning_paths ON DELETE CASCADE,
  status text DEFAULT 'in_progress',
  score integer DEFAULT 0,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  xp_requirement integer DEFAULT 0,
  badge_color text DEFAULT '#ffd700',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (true);

-- Create user_achievements table
CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles ON DELETE CASCADE,
  achievement_id uuid REFERENCES achievements ON DELETE CASCADE,
  earned_at timestamptz DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own achievements"
  ON user_achievements FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements"
  ON user_achievements FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);