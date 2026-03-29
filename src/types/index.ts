export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  goal: string;
}

export interface BodyAnalysis {
  id: string;
  date: string;
  weight: number;
  bodyFatPercentage?: number;
  muscleMass?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  notes?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'cardio' | 'flexibility';
  description: string;
  imageUrl?: string;
}

export interface WorkoutExercise extends Exercise {
  sets: number;
  reps: string;
  completed?: boolean;
}

export interface WorkoutSession {
  id: string;
  dayName: string;
  exercises: WorkoutExercise[];
  /** شماره هفته از شروع برنامه (۱-based) */
  weekNumber?: number;
  /** شماره جلسه داخل همان هفته (۱-based) */
  sessionIndexInWeek?: number;
}

export interface WorkoutPlan {
  id: string;
  durationMonths: 1 | 2 | 3;
  daysPerWeek: number;
  /** تعداد هفته‌های برنامه (معمولاً ۴ برابر تعداد ماه) */
  totalWeeks?: number;
  sessions: WorkoutSession[];
  startDate: string;
}

export interface AppState {
  profile: UserProfile | null;
  bodyAnalyses: BodyAnalysis[];
  workoutPlan: WorkoutPlan | null;
}
