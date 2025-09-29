import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface UserProfile {
  id: string
  user_id: string
  email: string
  full_name: string
  age?: number
  height?: number
  weight?: number
  goal: 'lose-weight' | 'gain-muscle' | 'stay-fit' | 'improve-endurance'
  workout_preference: 'home' | 'gym' | 'outdoor'
  focus_areas: string[]
  experience_level: 'beginner' | 'intermediate' | 'advanced'
  available_time: number // minutes per session
  sessions_per_week: number
  injuries?: string[]
  created_at: string
  updated_at: string
}

export interface WorkoutSession {
  id: string
  user_id: string
  workout_plan_id?: string
  date: string
  duration: number // minutes
  calories_burned: number
  exercises_completed: number
  notes?: string
  created_at: string
}

export interface Exercise {
  id: string
  name: string
  description: string
  category: string
  muscle_groups: string[]
  equipment_needed: string[]
  difficulty_level: 'beginner' | 'intermediate' | 'advanced'
  duration?: number // for time-based exercises
  sets?: number
  reps?: number
  rest_time?: number
  instructions: string[]
  video_url?: string
  image_url?: string
  created_at: string
}

export interface NutritionPlan {
  id: string
  user_id: string
  name: string
  description: string
  daily_calories: number
  daily_protein: number
  daily_carbs: number
  daily_fat: number
  meals: {
    breakfast: string[]
    lunch: string[]
    dinner: string[]
    snacks: string[]
  }
  created_at: string
  updated_at: string
}
