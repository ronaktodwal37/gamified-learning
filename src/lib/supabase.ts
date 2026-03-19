import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserProfile = {
  id: string;
  username: string;
  total_xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  last_activity: string;
  avatar_url?: string;
  created_at: string;
};

export type LearningPath = {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: string;
  estimated_hours: number;
  color: string;
  order_index: number;
  created_at: string;
};

export type Challenge = {
  id: string;
  path_id: string;
  title: string;
  description: string;
  difficulty: string;
  xp_reward: number;
  level_required: number;
  order_index: number;
  content: Record<string, unknown>;
  created_at: string;
};

export type UserProgress = {
  id: string;
  user_id: string;
  challenge_id: string;
  path_id: string;
  status: string;
  score: number;
  completed_at?: string;
  created_at: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  xp_requirement: number;
  badge_color: string;
  created_at: string;
};
