/*
  # Seed Sample Data for Pathbound

  ## Sample Data Inserted
  
  ### Learning Paths
  1. Web Development - Full-stack web development path
  2. AI & Machine Learning - ML and AI fundamentals
  3. UI/UX Design - Design principles and tools
  4. Business & Marketing - Digital marketing and business
  
  ### Challenges
  - Multiple challenges for each path with varying difficulties
  - XP rewards ranging from 50 to 500 points
  
  ### Achievements
  - Various achievements for reaching milestones
  - XP-based and activity-based achievements
*/

INSERT INTO learning_paths (title, description, icon, difficulty, estimated_hours, color, order_index)
VALUES
  ('Web Development', 'Master full-stack web development from HTML/CSS to advanced frameworks and backend systems.', '💻', 'Beginner to Advanced', 120, '#22d3ee', 1),
  ('AI & Machine Learning', 'Learn machine learning fundamentals, neural networks, and build AI-powered applications.', '🤖', 'Intermediate to Advanced', 150, '#4ade80', 2),
  ('UI/UX Design', 'Create beautiful, user-friendly interfaces with modern design principles and tools.', '🎨', 'Beginner to Intermediate', 80, '#f97316', 3),
  ('Business & Marketing', 'Master digital marketing strategies, analytics, and business growth techniques.', '📊', 'Beginner to Intermediate', 60, '#facc15', 4)
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Build Your First HTML Page',
  'Create a basic HTML webpage with proper structure, headings, paragraphs, and links.',
  'Beginner',
  100,
  1,
  1
FROM learning_paths lp WHERE lp.title = 'Web Development'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Style with CSS',
  'Apply modern CSS styling to create a responsive and visually appealing webpage.',
  'Beginner',
  150,
  1,
  2
FROM learning_paths lp WHERE lp.title = 'Web Development'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'JavaScript Fundamentals',
  'Write JavaScript code to add interactivity: event handlers, DOM manipulation, and basic logic.',
  'Beginner',
  200,
  2,
  3
FROM learning_paths lp WHERE lp.title = 'Web Development'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Build a React Component',
  'Create a functional React component with props, state, and event handling.',
  'Intermediate',
  300,
  3,
  4
FROM learning_paths lp WHERE lp.title = 'Web Development'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'REST API Development',
  'Build a RESTful API with proper endpoints, authentication, and error handling.',
  'Advanced',
  500,
  5,
  5
FROM learning_paths lp WHERE lp.title = 'Web Development'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Python Basics for ML',
  'Learn Python fundamentals: variables, functions, loops, and data structures for machine learning.',
  'Beginner',
  150,
  1,
  1
FROM learning_paths lp WHERE lp.title = 'AI & Machine Learning'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Data Preprocessing',
  'Clean and prepare datasets using pandas and numpy for machine learning models.',
  'Intermediate',
  250,
  3,
  2
FROM learning_paths lp WHERE lp.title = 'AI & Machine Learning'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Build a Neural Network',
  'Create and train a neural network using TensorFlow or PyTorch.',
  'Advanced',
  500,
  5,
  3
FROM learning_paths lp WHERE lp.title = 'AI & Machine Learning'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Design Principles Fundamentals',
  'Learn core design principles: contrast, alignment, repetition, and proximity.',
  'Beginner',
  100,
  1,
  1
FROM learning_paths lp WHERE lp.title = 'UI/UX Design'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Create a User Persona',
  'Research and create detailed user personas for a target audience.',
  'Beginner',
  150,
  1,
  2
FROM learning_paths lp WHERE lp.title = 'UI/UX Design'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Wireframe a Mobile App',
  'Design low and high-fidelity wireframes for a mobile application.',
  'Intermediate',
  300,
  3,
  3
FROM learning_paths lp WHERE lp.title = 'UI/UX Design'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Digital Marketing Basics',
  'Understand SEO, SEM, social media marketing, and content marketing fundamentals.',
  'Beginner',
  100,
  1,
  1
FROM learning_paths lp WHERE lp.title = 'Business & Marketing'
ON CONFLICT DO NOTHING;

INSERT INTO challenges (path_id, title, description, difficulty, xp_reward, level_required, order_index)
SELECT 
  lp.id,
  'Analytics and Metrics',
  'Learn to track, analyze, and report on key marketing metrics using analytics tools.',
  'Intermediate',
  250,
  2,
  2
FROM learning_paths lp WHERE lp.title = 'Business & Marketing'
ON CONFLICT DO NOTHING;

INSERT INTO achievements (title, description, icon, xp_requirement, badge_color)
VALUES
  ('First Steps', 'Complete your first challenge', '🎯', 0, '#22d3ee'),
  ('Rising Star', 'Earn 1,000 XP', '⭐', 1000, '#fbbf24'),
  ('Dedicated Learner', 'Maintain a 7-day streak', '🔥', 0, '#f97316'),
  ('Level 5', 'Reach level 5', '🏆', 5000, '#a855f7'),
  ('Challenge Master', 'Complete 10 challenges', '💪', 0, '#10b981'),
  ('Path Explorer', 'Start 3 different learning paths', '🧭', 0, '#06b6d4'),
  ('Elite Learner', 'Earn 10,000 XP', '👑', 10000, '#fbbf24'),
  ('Century Club', 'Complete 100 challenges', '💯', 0, '#ef4444')
ON CONFLICT DO NOTHING;