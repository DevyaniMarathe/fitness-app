-- Create workout plans table
CREATE TABLE IF NOT EXISTS workout_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create nutrition plans table
CREATE TABLE IF NOT EXISTS nutrition_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create exercise database table
CREATE TABLE IF NOT EXISTS exercises (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  body_parts TEXT[] DEFAULT '{}',
  equipment TEXT[] DEFAULT '{}',
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  instructions TEXT[] DEFAULT '{}',
  tips TEXT[] DEFAULT '{}',
  video_url TEXT,
  thumbnail_url TEXT,
  duration INTEGER, -- in seconds
  reps INTEGER,
  sets INTEGER,
  rest_time INTEGER, -- in seconds
  calories_per_minute DECIMAL(4,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create meals database table
CREATE TABLE IF NOT EXISTS meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  calories INTEGER NOT NULL,
  protein DECIMAL(5,2) NOT NULL,
  carbs DECIMAL(5,2) NOT NULL,
  fat DECIMAL(5,2) NOT NULL,
  fiber DECIMAL(5,2) DEFAULT 0,
  sugar DECIMAL(5,2) DEFAULT 0,
  sodium INTEGER DEFAULT 0,
  prep_time INTEGER DEFAULT 0, -- in minutes
  cook_time INTEGER DEFAULT 0, -- in minutes
  servings INTEGER DEFAULT 1,
  difficulty TEXT DEFAULT 'easy',
  ingredients JSONB DEFAULT '[]',
  instructions TEXT[] DEFAULT '{}',
  tips TEXT[] DEFAULT '{}',
  nutrition_score INTEGER DEFAULT 5,
  cost_estimate DECIMAL(6,2) DEFAULT 0,
  image_url TEXT,
  video_url TEXT,
  tags TEXT[] DEFAULT '{}',
  allergens TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for workout plans
CREATE POLICY "Users can view own workout plans" ON workout_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout plans" ON workout_plans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workout plans" ON workout_plans
  FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for nutrition plans
CREATE POLICY "Users can view own nutrition plans" ON nutrition_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own nutrition plans" ON nutrition_plans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own nutrition plans" ON nutrition_plans
  FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for exercises (public read access)
CREATE POLICY "Anyone can view exercises" ON exercises
  FOR SELECT USING (true);

-- Create RLS policies for meals (public read access)
CREATE POLICY "Anyone can view meals" ON meals
  FOR SELECT USING (true);

-- Create indexes for better performance
CREATE INDEX idx_workout_plans_user_id ON workout_plans(user_id);
CREATE INDEX idx_nutrition_plans_user_id ON nutrition_plans(user_id);
CREATE INDEX idx_exercises_category ON exercises(category);
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty);
CREATE INDEX idx_exercises_body_parts ON exercises USING GIN(body_parts);
CREATE INDEX idx_meals_tags ON meals USING GIN(tags);
CREATE INDEX idx_meals_allergens ON meals USING GIN(allergens);

-- Create triggers for updated_at
CREATE TRIGGER update_workout_plans_updated_at 
  BEFORE UPDATE ON workout_plans 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_nutrition_plans_updated_at 
  BEFORE UPDATE ON nutrition_plans 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample exercises
INSERT INTO exercises (name, category, body_parts, equipment, difficulty, instructions, tips, video_url, thumbnail_url, duration, reps, sets, rest_time, calories_per_minute) VALUES
('Push-ups', 'strength', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['bodyweight'], 'beginner', 
 ARRAY['Start in a plank position with hands slightly wider than shoulders', 'Lower your body until chest nearly touches the floor', 'Push back up to starting position', 'Keep your core tight throughout the movement'],
 ARRAY['Keep your body in a straight line', 'Don''t let your hips sag or pike up', 'Control the movement - don''t rush'],
 '/placeholder-video.mp4', '/placeholder.svg?height=200&width=300&text=Push-ups', NULL, 12, 3, 60, 8.0),

('Bodyweight Squats', 'strength', ARRAY['legs', 'glutes'], ARRAY['bodyweight'], 'beginner',
 ARRAY['Stand with feet shoulder-width apart', 'Lower your body as if sitting back into a chair', 'Keep your chest up and knees behind toes', 'Return to starting position'],
 ARRAY['Keep your weight on your heels', 'Don''t let knees cave inward', 'Go as low as comfortable while maintaining form'],
 '/placeholder-video.mp4', '/placeholder.svg?height=200&width=300&text=Squats', NULL, 15, 3, 60, 6.0),

('Plank Hold', 'core', ARRAY['core', 'shoulders'], ARRAY['bodyweight'], 'beginner',
 ARRAY['Start in a push-up position', 'Lower to forearms, keeping elbows under shoulders', 'Hold position with straight body line', 'Breathe normally throughout'],
 ARRAY['Don''t hold your breath', 'Keep hips level - don''t sag or pike', 'Engage your core muscles'],
 '/placeholder-video.mp4', '/placeholder.svg?height=200&width=300&text=Plank', 30, NULL, 3, 30, 4.0),

('Jumping Jacks', 'cardio', ARRAY['full-body'], ARRAY['bodyweight'], 'beginner',
 ARRAY['Start standing with feet together, arms at sides', 'Jump feet apart while raising arms overhead', 'Jump back to starting position', 'Maintain steady rhythm'],
 ARRAY['Land softly on balls of feet', 'Keep core engaged', 'Maintain good posture throughout'],
 '/placeholder-video.mp4', '/placeholder.svg?height=200&width=300&text=Jumping+Jacks', 60, NULL, 3, 30, 10.0);

-- Insert sample meals
INSERT INTO meals (name, description, calories, protein, carbs, fat, fiber, sugar, sodium, prep_time, cook_time, servings, difficulty, ingredients, instructions, tips, nutrition_score, cost_estimate, image_url, tags, allergens) VALUES
('Protein Overnight Oats', 'Creamy overnight oats with protein powder and fresh berries', 350, 25, 45, 8, 8, 12, 150, 5, 0, 1, 'easy',
 '[{"name": "Rolled oats", "amount": 0.5, "unit": "cup", "calories_per_unit": 150, "cost_per_unit": 0.25, "category": "grain"}, {"name": "Protein powder", "amount": 1, "unit": "scoop", "calories_per_unit": 120, "cost_per_unit": 1.50, "category": "protein"}, {"name": "Almond milk", "amount": 1, "unit": "cup", "calories_per_unit": 40, "cost_per_unit": 0.30, "category": "dairy"}, {"name": "Mixed berries", "amount": 0.5, "unit": "cup", "calories_per_unit": 40, "cost_per_unit": 1.00, "category": "fruit"}]',
 ARRAY['Mix oats, protein powder, and almond milk in a jar', 'Stir well to combine all ingredients', 'Refrigerate overnight or at least 4 hours', 'Top with berries before serving'],
 ARRAY['Add chia seeds for extra fiber and omega-3s', 'Prepare multiple jars for the week', 'Try different protein powder flavors for variety'],
 9, 3.05, '/placeholder.svg?height=200&width=300&text=Overnight+Oats', ARRAY['high-protein', 'make-ahead', 'vegetarian'], ARRAY['may contain nuts']),

('Mediterranean Quinoa Power Bowl', 'Nutrient-dense bowl with quinoa, chickpeas, and fresh vegetables', 520, 22, 65, 18, 12, 8, 680, 15, 20, 1, 'medium',
 '[{"name": "Quinoa", "amount": 0.75, "unit": "cup cooked", "calories_per_unit": 220, "cost_per_unit": 0.75, "category": "grain"}, {"name": "Chickpeas", "amount": 0.5, "unit": "cup", "calories_per_unit": 120, "cost_per_unit": 0.50, "category": "protein"}, {"name": "Cucumber", "amount": 0.5, "unit": "cup diced", "calories_per_unit": 8, "cost_per_unit": 0.25, "category": "vegetable"}, {"name": "Cherry tomatoes", "amount": 0.5, "unit": "cup", "calories_per_unit": 15, "cost_per_unit": 0.75, "category": "vegetable"}, {"name": "Feta cheese", "amount": 2, "unit": "oz", "calories_per_unit": 75, "cost_per_unit": 1.25, "category": "dairy"}, {"name": "Olive oil", "amount": 2, "unit": "tbsp", "calories_per_unit": 120, "cost_per_unit": 0.25, "category": "fat"}]',
 ARRAY['Cook quinoa according to package directions', 'Drain and rinse chickpeas', 'Dice cucumber and halve cherry tomatoes', 'Combine all ingredients in a bowl', 'Drizzle with olive oil and season to taste'],
 ARRAY['Cook quinoa in vegetable broth for extra flavor', 'Add lemon juice for brightness', 'Meal prep by keeping components separate'],
 9, 3.75, '/placeholder.svg?height=200&width=300&text=Quinoa+Bowl', ARRAY['vegetarian', 'gluten-free', 'high-fiber'], ARRAY['dairy']);
